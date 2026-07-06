// Import necessary libraries
import React from 'react';
import ReactDOM from 'react-dom';

// Define the TodoApp component
const TodoApp = () => {
  return (
    <div className="todo-app">
      <h1>Todo App</h1>
      <form onSubmit={handleFormSubmit}>
        <input type="text" placeholder="Enter a new todo item..." />
        <button type="submit">Add Todo Item</button>
      </form>
      <ul id="todos-list">
        {todos.map((todo, index) => (
          <li key={index} className="todo-item">
            {todo.text}
            <span
              onClick={() => handleDeleteTodo(index)}
              className="delete-btn"
            >
              &times;
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Define the state and handlers for the TodoApp component
const [todos, setTodos] = React.useState([]);
const handleFormSubmit = (event) => {
  event.preventDefault();
  const newTodoText = document.getElementById('todo-input').value;
  setTodos((prevTodos) => [...prevTodos, { text: newTodoText, completed: false }]);
};

const handleDeleteTodo = (index) => {
  setTodos((prevTodos) => prevTodos.filter((todo, todoIndex) => todoIndex !== index));
};

// Render the TodoApp component to the DOM
ReactDOM.render(<TodoApp />, document.getElementById('root'));