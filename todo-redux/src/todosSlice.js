import { createSlice, nanoid } from '@reduxjs/toolkit';

// A slice bundles the reducer and the action creators for one feature.
const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [{ id: 'seed-1', text: 'Learn useDispatch', done: false }],
  },
  reducers: {
    addTodo: {
      // "prepare" lets us generate the id before the action reaches the reducer
      prepare: (text) => ({ payload: { id: nanoid(), text, done: false } }),
      reducer: (state, action) => {
        state.items.push(action.payload); // Immer makes this "mutation" safe
      },
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find((t) => t.id === action.payload);
      if (todo) todo.done = !todo.done;
    },
    removeTodo: (state, action) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    clearCompleted: (state) => {
      state.items = state.items.filter((t) => !t.done);
    },
  },
});

export const { addTodo, toggleTodo, removeTodo, clearCompleted } = todosSlice.actions;
export default todosSlice.reducer;
