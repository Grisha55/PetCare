import { medicalEventsSlice } from '../store/medical-events.store';
import { medicalRecordSelector } from '../selectors/medical-record.selector';
import {
  appendEvents,
  saveSnapshot,
  getSnapshot,
  getMedicalRecordQueryOptions,
} from '../api/medical-record.api';
import { defaultMedicalRecord } from '../domain/medical-record.producer';
import type { DefaultMedicalRecord } from '../domain/medical-record';
import type { AppDispatch, RootState } from '../../../../shared/lib/redux/redux';
import { queryClient } from '../../../../shared/api/query-client';

export const saveMedicalRecordThunk =
  (petId: string) => async (dispatch: AppDispatch, getState: () => RootState) => {
    const events = medicalEventsSlice.selectors.allEvents(getState());
    if (events.length === 0) return;

    const lastSeq = await appendEvents(events);

    const base: DefaultMedicalRecord =
      (await getSnapshot(petId)) ?? defaultMedicalRecord;
    const state = medicalRecordSelector(getState(), base);

    await saveSnapshot(petId, state, lastSeq);

    dispatch(medicalEventsSlice.actions.reset());

    await queryClient.invalidateQueries({
      queryKey: getMedicalRecordQueryOptions(petId).queryKey,
    });
  };
