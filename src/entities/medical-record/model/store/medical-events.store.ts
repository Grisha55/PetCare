import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { MedicalRecordEvent } from "../domain/medical-record"

type MedicalEventsState = {
  events: MedicalRecordEvent[];
  cursor: number;
}

const initialState: MedicalEventsState = {
  events: [],
  cursor: -1,
};

export const medicalEventsSlice = createSlice({
  name: 'medical/events',
  initialState,
  selectors: {
    appliedEvents: (state) => state.events.slice(0, state.cursor + 1),

    allEvents: (state) => state.events,

    cursor: (state) => state.cursor,

    canUndo: (state) => state.cursor >= 0,

    canRedo: (state) => state.cursor < state.events.length - 1,

    hasUnsavedChanges: (state) => state.events.length > 0,
  },
  reducers: {
    recordEvent: (state, action: PayloadAction<MedicalRecordEvent>) => {
      state.events = [...state.events.slice(0, state.cursor + 1), action.payload];
      state.cursor = state.events.length - 1;
    },

    undo: (state) => {
      if (state.cursor >= 0) state.cursor -= 1;
    },

    redo: (state) => {
      if (state.cursor < state.events.length - 1) state.cursor += 1;
    },

    reset: (state) => {
      state.events = [];
      state.cursor = -1;
    },
  }
})
