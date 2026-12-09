import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import TodoList from './TodoList.jsx';

const todos = ['Eat', 'Pray',  'Love'];

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <TodoList values={todos} />
  </React.StrictMode>
);
