import { createSelector } from '@reduxjs/toolkit';
import {
  defaultMedicalRecord,
  medicalRecordProducer,
} from '../domain/medical-record.producer';
import type { DefaultMedicalRecord } from '../domain/medical-record';
import { medicalEventsSlice } from '../store/medical-events.store';
import type { RootState } from '../../../../shared/lib/redux/redux';

export const medicalRecordSelector = createSelector(
  (_: RootState, base?: DefaultMedicalRecord) => base ?? defaultMedicalRecord,
  medicalEventsSlice.selectors.appliedEvents,
  (base, events) =>
    events.reduce(
      (state, event) => medicalRecordProducer(state)(event),
      base,
    ),
);

export const activeMedicalRecordsSelector = createSelector(
  medicalRecordSelector,
  (state) => state.records.filter((r) => !r.deleted),
);

export const recordsByPetSelector = createSelector(
  (state: RootState, _petId: string, base?: DefaultMedicalRecord) =>
    medicalRecordSelector(state, base),
  (_: RootState, petId: string) => petId,
  (state, petId) => state.records.filter((r) => r.petId === petId && !r.deleted),
);

export const recordsWithEventsSelector = createSelector(
  (_: RootState, base?: DefaultMedicalRecord) => base ?? defaultMedicalRecord,
  medicalEventsSlice.selectors.allEvents,
  (base, events) => {
    const result: {
      event: (typeof events)[number];
      lastState: DefaultMedicalRecord;
      newState: DefaultMedicalRecord;
    }[] = [];

    let state = base;
    for (const event of events) {
      const newState = medicalRecordProducer(state)(event);
      result.push({ event, lastState: state, newState });
      state = newState;
    }

    return result;
  },
);
