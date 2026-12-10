import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';

// useSelector subscribes to a slice of state and re-renders when it changes.
// (It is the idiomatic way to READ; useStore is shown in StoreInspector.)
export default function TodoList() {
  const items = useSelector((state) => state.todos.items);

  if (items.length === 0) return <p className="empty">Nothing to do. 🎉</p>;

  return (
    <ul className="list">
      {items.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
