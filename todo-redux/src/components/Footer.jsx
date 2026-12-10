import { useDispatch, useSelector } from 'react-redux';
import { clearCompleted } from '../todosSlice';

// Reading (useSelector) and writing (useDispatch) combined.
export default function Footer() {
  const dispatch = useDispatch();
  const remaining = useSelector((s) => s.todos.items.filter((t) => !t.done).length);
  const completed = useSelector((s) => s.todos.items.filter((t) => t.done).length);

  return (
    <footer>
      <span>{remaining} left</span>
      <button onClick={() => dispatch(clearCompleted())} disabled={completed === 0}>
        Clear completed ({completed})
      </button>
    </footer>
  );
}
