import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/styles.css';
import './index.css';

// Базовый редюсер для темы
const initialState = { theme: 'light' };
const themeReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    default:
      return state;
  }
};

const store = configureStore({
  reducer: {
    theme: themeReducer,
  },
});

const root = createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);