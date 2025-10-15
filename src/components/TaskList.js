import React from 'react';
import TaskItem from './TaskItem';

/**
 * TaskList component that displays a list of tasks
 * Handles empty state and renders individual task items
 * @param {Array} tasks - Array of task objects
 * @param {Function} onToggleTask - Function to call when task completion is toggled
 * @param {Function} onDeleteTask - Function to call when task is deleted
 * @param {Function} onEditTask - Function to call when task is edited
 */
const TaskList = ({ tasks, onToggleTask, onDeleteTask, onEditTask }) => {
  /**
   * Renders the empty state when no tasks are present
   * @returns {JSX.Element} Empty state component
   */
  const renderEmptyState = () => (
    <div className="text-center py-5">
      <div className="mb-4">
        <i className="fas fa-tasks text-dark" style={{ fontSize: '4rem' }}></i>
      </div>
      <h4 className="text-dark mb-2">No tasks found</h4>
      <p className="text-dark">
        {tasks.length === 0 
          ? "Start by adding your first task above!" 
          : "Try adjusting your filter to see more tasks."
        }
      </p>
    </div>
  );

  /**
   * Renders the task statistics
   * @returns {JSX.Element} Statistics component
   */
  const renderTaskStats = () => {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const pendingTasks = totalTasks - completedTasks;

    return (
      <div className="row mb-3">
        <div className="col-md-4">
          <div className="card bg-primary text-white">
            <div className="card-body text-center">
              <h5 className="card-title">{totalTasks}</h5>
              <p className="card-text">Total Tasks</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-success text-white">
            <div className="card-body text-center">
              <h5 className="card-title">{completedTasks}</h5>
              <p className="card-text">Completed</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-warning text-white">
            <div className="card-body text-center">
              <h5 className="card-title">{pendingTasks}</h5>
              <p className="card-text">Pending</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="task-list">
      {/* Task Statistics */}
      {tasks.length > 0 && renderTaskStats()}

      {/* Task Items */}
      {tasks.length > 0 ? (
        <div className="row">
          {tasks.map(task => (
            <div key={task.id} className="col-12 mb-3">
              <TaskItem
                task={task}
                onToggle={onToggleTask}
                onDelete={onDeleteTask}
                onEdit={onEditTask}
              />
            </div>
          ))}
        </div>
      ) : (
        renderEmptyState()
      )}
    </div>
  );
};

export default TaskList;

