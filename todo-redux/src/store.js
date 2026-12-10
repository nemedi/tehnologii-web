import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './todosSlice';

// The single source of truth. <Provider store={store}> in main.jsx exposes it
// to every component via the react-redux hooks.
export const store = configureStore({
  reducer: { todos: todosReducer },
});
