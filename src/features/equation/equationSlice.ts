import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface EquationState {
  input: string;
  result: string | null;
}

const initialState: EquationState = {
  input: '',
  result: null,
};

export const equationSlice = createSlice({
  name: 'equation',
  initialState,
  reducers: {
    setInput: (state, action: PayloadAction<string>) => {
      state.input = action.payload;
    },
    parse: (state) => {
      state.result = state.input.trim() || null;
    },
    clear: (state) => {
      state.input = '';
      state.result = null;
    },
  },
});

export const { setInput, parse, clear } = equationSlice.actions;
export default equationSlice.reducer;
