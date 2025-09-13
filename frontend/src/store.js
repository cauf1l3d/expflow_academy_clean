import { configureStore } from '@reduxjs/toolkit';

const initialState = { theme: 'light' };

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    default:
      return state;
  }
};

export const store = configureStore({
  reducer: {
    theme: reducer, // <-- оборачиваем в объект
  },
});
