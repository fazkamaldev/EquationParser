import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice.ts';
import equationReducer from '../features/equation/equationSlice.ts';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    equation: equationReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
