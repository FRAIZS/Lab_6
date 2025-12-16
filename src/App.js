// src/App.js
import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Добавление задачи
  const addTask = () => {
    if (inputValue.trim() !== '') {
      setTasks([
        ...tasks,
        {
          id: Date.now(), // простой уникальный ID
          text: inputValue.trim(),
        },
      ]);
      setInputValue(''); // очищаем поле ввода
    }
  };

  // Удаление задачи
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Обработка нажатия Enter
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="App">
      <div className="todo-container">
        <h1>My TODO List</h1>
        
        {/* Поле ввода */}
        <div className="input-group">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Введите новую задачу..."
            className="task-input"
          />
          <button onClick={addTask} className="add-btn">+</button>
        </div>

        {/* Список задач */}
        <ul className="task-list">
          {tasks.length === 0 ? (
            <li className="empty">Список задач пуст</li>
          ) : (
            tasks.map((task) => (
              <li key={task.id} className="task-item">
                <span>{task.text}</span>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="delete-btn"
                >
                  Удалить
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;