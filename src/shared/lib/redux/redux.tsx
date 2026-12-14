import {
  combineSlices,
  configureStore,
  createListenerMiddleware,
} from "@reduxjs/toolkit";
import { medicalEventsSlice } from "../../../entities/medical-record/model/store/medical-events.store";
import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux";

export const rootSlice = combineSlices(medicalEventsSlice);

export const listenerMiddleware = createListenerMiddleware();

export const store = configureStore({
  reducer: rootSlice,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
