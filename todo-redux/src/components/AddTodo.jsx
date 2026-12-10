import { useState } from 'react';
import { useDispatch, useStore } from 'react-redux';
import { addTodo } from '../todosSlice';

// useDispatch -> returns store.dispatch, used to WRITE to the store.
// useStore    -> returns the store itself. Here we call store.getState() inside
//                the submit handler to read the CURRENT state on demand (to reject
//                duplicates) without subscribing this component to state changes,
//                so typing/adding does not cause extra re-renders of this form.
export default function AddTodo() {
  const dispatch = useDispatch();
  const store = useStore();
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    const exists = store
      .getState()
      .todos.items.some((t) => t.text.toLowerCase() === trimmed.toLowerCase());
    if (exists) {
      setError('That task already exists.');
      return;
    }

    dispatch(addTodo(trimmed));
    setText('');
    setError('');
  };

  return (
    <form onSubmit={submit} className="add">
      <div className="add-row">
        <input
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setError('');
          }}
          placeholder="What needs to be done?"
          aria-label="New task"
        />
        <button type="submit" className="primary">Add</button>
      </div>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
