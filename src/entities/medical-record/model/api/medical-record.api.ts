import { queryOptions } from '@tanstack/react-query';
import type {
  DefaultMedicalRecord,
  MedicalRecordEvent,
} from '../domain/medical-record';
import { supabase } from '../../../../shared/api/supabase';

/* -------------------------------------------------------------------------- */
/*  Типы ответов                                                              */
/* -------------------------------------------------------------------------- */

export type StoredEvent = {
  seq: number;
  pet_id: string;
  event: MedicalRecordEvent;
};

export type SnapshotRow = {
  pet_id: string;
  state: DefaultMedicalRecord;
  last_seq: number;
};

/* -------------------------------------------------------------------------- */
/*  1. appendEvents — append-only insert в лог                                 */
/* -------------------------------------------------------------------------- */

export async function appendEvents(
  events: MedicalRecordEvent[],
): Promise<number> {
  if (events.length === 0) return 0;

  const rows = events.map((event) => ({
    pet_id: event.petId,
    event,
  }));

  const { data, error } = await supabase
    .from('medical_events')
    .insert(rows)
    .select('seq')
    .order('seq', { ascending: false })
    .limit(1)
    .single();

  if (error) throw new Error(`appendEvents failed: ${error.message}`);

  return data.seq as number;
}

/* -------------------------------------------------------------------------- */
/*  2. getSnapshot — материализованное состояние                              */
/* -------------------------------------------------------------------------- */

export async function getSnapshot(
  petId: string,
): Promise<DefaultMedicalRecord | null> {
  const { data, error } = await supabase
    .from('medical_records_snapshot')
    .select('state')
    .eq('pet_id', petId)
    .maybeSingle();

  if (error) throw new Error(`getSnapshot failed: ${error.message}`);

  return (data?.state as DefaultMedicalRecord | undefined) ?? null;
}

/* -------------------------------------------------------------------------- */
/*  3. saveSnapshot — upsert материализованного состояния                     */
/* -------------------------------------------------------------------------- */

export async function saveSnapshot(
  petId: string,
  state: DefaultMedicalRecord,
  lastSeq: number,
): Promise<void> {
  const { error } = await supabase
    .from('medical_records_snapshot')
    .upsert(
      {
        pet_id: petId,
        state,
        last_seq: lastSeq,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'pet_id' },
    );

  if (error) throw new Error(`saveSnapshot failed: ${error.message}`);
}

/* -------------------------------------------------------------------------- */
/*  4. getEventsSince — догрузка событий после snapshot                       */
/* -------------------------------------------------------------------------- */

export async function getEventsSince(
  petId: string,
  sinceSeq: number,
): Promise<StoredEvent[]> {
  const { data, error } = await supabase
    .from('medical_events')
    .select('seq, pet_id, event')
    .eq('pet_id', petId)
    .gt('seq', sinceSeq)
    .order('seq', { ascending: true });

  if (error) throw new Error(`getEventsSince failed: ${error.message}`);

  return (data ?? []) as StoredEvent[];
}

/* -------------------------------------------------------------------------- */
/*  5. Полная загрузка: snapshot + события после него                         */
/* -------------------------------------------------------------------------- */

/**
 * Возвращает «базу» (snapshot) и список событий, которые нужно применить
 * поверх неё, чтобы получить актуальное состояние.
 *
 * Используется в queryFn для useQuery — при загрузке страницы.
 */
export async function loadMedicalRecord(
  petId: string,
): Promise<{
  base: DefaultMedicalRecord;
  events: MedicalRecordEvent[];
  lastSeq: number;
}> {
  const snapshotRow = await supabase
    .from('medical_records_snapshot')
    .select('state, last_seq')
    .eq('pet_id', petId)
    .maybeSingle();

  if (snapshotRow.error) {
    throw new Error(`loadMedicalRecord snapshot: ${snapshotRow.error.message}`);
  }

  const base: DefaultMedicalRecord =
    (snapshotRow.data?.state as DefaultMedicalRecord | undefined) ?? {
      records: [],
    };
  const lastSeq = snapshotRow.data?.last_seq ?? 0;

  const stored = await getEventsSince(petId, lastSeq);
  const events = stored.map((r) => r.event);

  return {
    base,
    events,
    lastSeq: stored.length > 0 ? stored[stored.length - 1].seq : lastSeq,
  };
}

/* -------------------------------------------------------------------------- */
/*  TanStack Query options                                                    */
/* -------------------------------------------------------------------------- */

export const getMedicalRecordQueryOptions = (petId: string) =>
  queryOptions({
    queryKey: ['medical-record', petId],
    queryFn: () => loadMedicalRecord(petId),
    staleTime: 30_000,
  });
