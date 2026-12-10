import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="app">
      <h1>My Tasks</h1>
      <p className="subtitle">React Redux hooks</p>
      <AddTodo />
      <TodoList />
      <Footer />
    </main>
  );
}
