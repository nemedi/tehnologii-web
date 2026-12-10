import { memo } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTodo, removeTodo } from '../todosSlice';

// The same `dispatch` function is returned on every render, so it is safe
// to use in dependency arrays and does not break React.memo.
function TodoItem({ todo }) {
  const dispatch = useDispatch();

  return (
    <li className={todo.done ? 'done' : ''}>
      <label>
        <input type="checkbox" checked={todo.done} onChange={() => dispatch(toggleTodo(todo.id))} />
        <span>{todo.text}</span>
      </label>
      <button className="remove" onClick={() => dispatch(removeTodo(todo.id))} aria-label="Remove">
        ✕
      </button>
    </li>
  );
}

export default memo(TodoItem);
