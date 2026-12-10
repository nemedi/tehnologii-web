import React, { useReducer, useState } from 'react';

function todosReducer(todos, action) {
    switch (action.type) {
        case 'add':
            return [...todos, action.todo];
        case 'remove':
            return todos.filter((_, index) => index !== action.index);
        default:
            throw new Error(`Unknown action: ${action.type}`);
    }
}

function TodoList({values}) {

    const [todos, dispatch] = useReducer(todosReducer, values);
    const [todo, setTodo] = useState('');

    function handleChange(e) {
        setTodo(e.target.value);
    };

    function handleAdd(e) {
        e.preventDefault();
        dispatch({ type: 'add', todo });
        setTodo('');
    };

    function handleRemove(index) {
        dispatch({ type: 'remove', index });
    };

    return (
        <div>
        <h1>Todo List</h1>
        <form>
            <input type='text' value={todo} onChange={handleChange}/>
            <button onClick={handleAdd}>Add</button>
        </form>
        <ul>
            {todos.map((todo, index) => (
                <li key={todo}>{todo}
                    <button onClick={() => handleRemove(index)}>Remove</button>
                </li>
            ))}
        </ul>
        </div>
    )
}

export default TodoList;
