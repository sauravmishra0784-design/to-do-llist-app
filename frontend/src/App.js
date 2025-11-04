import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:3000/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  // Load tasks from server when the app first loads
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = () => {
    fetch(API_URL)
      .then(response => response.json())
      .then(data => {
        setTasks(data);
      })
      .catch(err => console.error("Error loading tasks:", err));
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTaskTitle })
    })
      .then(response => response.json())
      .then(newTask => {
        setNewTaskTitle("");
        setTasks([...tasks, newTask]);
      })
      .catch(err => console.error("Error adding task:", err));
  };

  const deleteTask = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })
      .then(response => {
        if (response.ok) {
          const updatedTasks = tasks.filter(task => task.id !== id);
          setTasks(updatedTasks);
        }
      })
      .catch(err => console.error("Error deleting task:", err));
  };

  const updateTaskStatus = (id, newStatus) => {
    fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    })
      .then(response => {
        if (response.ok) {
          const updatedTasks = tasks.map(task => 
            task.id === id ? { ...task, status: newStatus } : task
          );
          setTasks(updatedTasks);
        }
      })
      .catch(err => console.error("Error updating task:", err));
  };

  // Helper function to filter our list for each column
  const filterTasksByStatus = (status) => {
    return tasks
      .filter(task => task.status === status)
      .map(task => (
        <TaskCard 
          key={task.id} 
          task={task} 
          onDelete={deleteTask} 
          onUpdateStatus={updateTaskStatus} 
        />
      ));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Task Management</h1>
        <form className="task-form" onSubmit={addTask}>
          <input 
            type="text" 
            placeholder="What needs to be done?" 
            value={newTaskTitle}
            onChange={e => setNewTaskTitle(e.target.value)}
          />
          <button type="submit">Add Task</button>
        </form>
      </header>

      <main className="task-board">
        <TaskColumn title="To Do" tasks={filterTasksByStatus('To Do')} />
        <TaskColumn title="In Progress" tasks={filterTasksByStatus('In Progress')} />
        <TaskColumn title="Done" tasks={filterTasksByStatus('Done')} />
      </main>
    </div>
  );
}

// -- Child Components --

function TaskColumn({ title, tasks }) {
  return (
    <div className="task-column">
      <h2>{title} <span>{tasks.length}</span></h2>
      <div className="task-list">
        {tasks.length > 0 ? tasks : <p className="empty-message">No tasks here.</p>}
      </div>
    </div>
  );
}

function TaskCard({ task, onDelete, onUpdateStatus }) {
  return (
    <div className="task-card">
      <p>{task.title}</p>
      <div className="task-actions">
        
        {/* We've removed the text, leaving only the icon buttons */}
        {task.status === 'To Do' && (
          <button 
            className="action-btn start" 
            onClick={() => onUpdateStatus(task.id, 'In Progress')}
            title="Start Task"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M10.804 8 5 4.633v6.734L10.804 8zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8z"/>
            </svg>
          </button>
        )}

        {task.status === 'In Progress' && (
          <button 
            className="action-btn complete" 
            onClick={() => onUpdateStatus(task.id, 'Done')}
            title="Complete Task"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
            </svg>
          </button>
        )}

        <button 
          className="action-btn delete" 
          onClick={() => onDelete(task.id)} 
          title="Delete Task"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
            <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
            <path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

export default App;