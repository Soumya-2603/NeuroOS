import React from 'react';
import { useState } from 'react';

function TodoAppUI() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [editingTask, setEditingTask] = useState(null);

  const handleAddTask = () => {
    if (newTaskTitle) {
      setTasks([...tasks, { title: newTaskTitle, completed: false }]);
      setNewTaskTitle('');
    }
  };

  const handleEditTask = (taskIndex) => {
    setEditingTask(tasks[taskIndex]);
  };

  const handleSaveEditedTask = () => {
    setEditingTask(null);
  };

  const handleDeleteTask = (taskIndex) => {
    setTasks(tasks.filter((_, i) => i !== taskIndex));
  };

  return (
    <div className="todo-app">
      <h1>Todo App</h1>
      <form onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="Add a new task"
        />
        <button onClick={handleAddTask}>Add Task</button>
      </form>

      {tasks.map((task, index) => (
        <div key={index} className="task">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() =>
              setTasks(
                tasks.map((t, i) => (i === index ? { ...t, completed: !t.completed } : t))
              )
            }
          />
          <span>
            {editingTask && editingTask.index === index
              ? (
                  <input
                    type="text"
                    value={editingTask.title}
                    onChange={(e) =>
                      setEditingTask({ ...editingTask, title: e.target.value })
                    }
                    placeholder="Edit task"
                  />
                )
              : task.title}
          </span>
          {editingTask && editingTask.index === index ? (
            <button onClick={handleSaveEditedTask}>Save</button>
          ) : (
            <button onClick={() => handleEditTask(index)}>Edit</button>
          )}
          <button onClick={() => handleDeleteTask(index)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default TodoAppUI;