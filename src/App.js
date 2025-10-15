import React, { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import { TaskService } from './services/TaskService';
import './assets/styles/App.css';

/**
 * Main App component that manages the task tracker application
 * Handles task state management and coordinates between components
 */
function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'completed', 'pending'
  const [editingTask, setEditingTask] = useState(null);

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = TaskService.getTasks();
    setTasks(savedTasks);
  }, []);

  /**
   * Adds a new task to the list
   * @param {Object} taskData - The task data to add
   */
  const handleAddTask = (taskData) => {
    const newTaskData = {
      ...taskData,
      completed: false
    };
    const newTask = TaskService.addTask(newTaskData);
    setTasks(prevTasks => [...prevTasks, newTask]);
  };

  /**
   * Updates an existing task
   * @param {string} taskId - The ID of the task to update
   * @param {Object} taskData - The updated task data
   */
  const handleUpdateTask = (taskId, taskData) => {
    const updatedTask = TaskService.updateTask(taskId, taskData);
    setTasks(prevTasks => 
      prevTasks.map(task => task.id === taskId ? updatedTask : task)
    );
    setEditingTask(null);
  };

  /**
   * Handles editing a task and scrolls to the form
   * @param {Object} task - The task to edit
   */
  const handleEditTask = (task) => {
    setEditingTask(task);
    // Scroll to the form smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /**
   * Deletes a task from the list
   * @param {string} taskId - The ID of the task to delete
   */
  const handleDeleteTask = (taskId) => {
    TaskService.deleteTask(taskId);
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  };

  /**
   * Toggles the completion status of a task
   * @param {string} taskId - The ID of the task to toggle
   */
  const handleToggleTask = (taskId) => {
    const updatedTask = TaskService.toggleTask(taskId);
    setTasks(prevTasks => 
      prevTasks.map(task => task.id === taskId ? updatedTask : task)
    );
  };

  /**
   * Filters tasks based on the selected filter
   * @param {Array} taskList - The list of tasks to filter
   * @param {string} filterType - The type of filter to apply
   * @returns {Array} Filtered list of tasks
   */
  const getFilteredTasks = (taskList, filterType) => {
    switch (filterType) {
      case 'completed':
        return taskList.filter(task => task.completed);
      case 'pending':
        return taskList.filter(task => !task.completed);
      default:
        return taskList;
    }
  };

  // Get filtered tasks based on current filter
  const filteredTasks = getFilteredTasks(tasks, filter);

  return (
    <div className="App">
      <div className="container-fluid">
        <header className="text-center py-4">
          <h1 className="display-4 text-primary mb-3">
            <i className="fas fa-tasks me-2"></i>
            Task Tracker
          </h1>
          <p className="lead text-muted">Manage your tasks efficiently</p>
        </header>

        <main className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-8">
            {/* Task Form */}
            <TaskForm 
              onSubmit={editingTask ? 
                (taskData) => handleUpdateTask(editingTask.id, taskData) : 
                handleAddTask
              }
              editingTask={editingTask}
              onCancelEdit={() => setEditingTask(null)}
            />

            {/* Filter Buttons */}
            <div className="d-flex justify-content-center mb-4">
              <div className="btn-group" role="group">
                <button 
                  type="button" 
                  className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setFilter('all')}
                >
                  All Tasks
                </button>
                <button 
                  type="button" 
                  className={`btn ${filter === 'pending' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setFilter('pending')}
                >
                  Pending
                </button>
                <button 
                  type="button" 
                  className={`btn ${filter === 'completed' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setFilter('completed')}
                >
                  Completed
                </button>
              </div>
            </div>

            {/* Task List */}
            <TaskList 
              tasks={filteredTasks}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
              onEditTask={handleEditTask}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;

