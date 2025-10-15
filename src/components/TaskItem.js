import React, { useState } from 'react';

/**
 * TaskItem component that displays individual task information
 * Handles task completion, editing, and deletion
 * @param {Object} task - The task object to display
 * @param {Function} onToggle - Function to call when task completion is toggled
 * @param {Function} onDelete - Function to call when task is deleted
 * @param {Function} onEdit - Function to call when task is edited
 */
const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  /**
   * Handles task completion toggle
   */
  const handleToggle = () => {
    onToggle(task.id);
  };

  /**
   * Handles task edit action
   */
  const handleEdit = () => {
    onEdit(task);
  };

  /**
   * Handles task deletion confirmation
   */
  const handleDelete = () => {
    setShowDeleteConfirm(true);
  };

  /**
   * Confirms task deletion
   */
  const confirmDelete = () => {
    onDelete(task.id);
    setShowDeleteConfirm(false);
  };

  /**
   * Cancels task deletion
   */
  const cancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  /**
   * Gets the priority badge class based on priority level
   * @param {string} priority - The priority level
   * @returns {string} Bootstrap class for the badge
   */
  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-danger';
      case 'medium':
        return 'bg-warning';
      case 'low':
        return 'bg-info';
      default:
        return 'bg-secondary';
    }
  };

  /**
   * Gets the priority icon based on priority level
   * @param {string} priority - The priority level
   * @returns {string} Font Awesome icon class
   */
  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return 'fas fa-exclamation-triangle';
      case 'medium':
        return 'fas fa-minus';
      case 'low':
        return 'fas fa-arrow-down';
      default:
        return 'fas fa-circle';
    }
  };

  /**
   * Formats the creation date for display
   * @param {string} dateString - The date string to format
   * @returns {string} Formatted date string
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`card task-item ${task.completed ? 'completed' : ''} shadow-sm`}>
      <div className="card-body">
        <div className="row align-items-center">
          {/* Completion Checkbox */}
          <div className="col-auto">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                checked={task.completed}
                onChange={handleToggle}
                id={`task-${task.id}`}
              />
              <label className="form-check-label" htmlFor={`task-${task.id}`}>
                <span className="visually-hidden">Toggle task completion</span>
              </label>
            </div>
          </div>

          {/* Task Content */}
          <div className="col">
            <div className="d-flex align-items-start justify-content-between">
              <div className="flex-grow-1">
                <h5 className={`card-title mb-1 ${task.completed ? 'text-decoration-line-through text-muted' : ''}`}>
                  {task.title}
                </h5>
                
                {task.description && (
                  <p className={`card-text mb-2 ${task.completed ? 'text-muted' : ''}`}>
                    {task.description}
                  </p>
                )}

                <div className="d-flex align-items-center gap-3">
                  {/* Priority Badge */}
                  <span className={`badge ${getPriorityBadgeClass(task.priority)} d-flex align-items-center`}>
                    <i className={`${getPriorityIcon(task.priority)} me-1`}></i>
                    {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
                  </span>

                  {/* Creation Date */}
                  <small className="text-muted">
                    <i className="fas fa-calendar-alt me-1"></i>
                    Created: {formatDate(task.createdAt)}
                  </small>

                  {/* Completion Date */}
                  {task.completed && task.completedAt && (
                    <small className="text-success">
                      <i className="fas fa-check-circle me-1"></i>
                      Completed: {formatDate(task.completedAt)}
                    </small>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="d-flex gap-2">
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={handleEdit}
                  title="Edit task"
                >
                  <i className="fas fa-edit"></i>
                </button>
                
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={handleDelete}
                  title="Delete task"
                >
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">
                    <i className="fas fa-exclamation-triangle text-warning me-2"></i>
                    Confirm Deletion
                  </h5>
                </div>
                <div className="modal-body">
                  <p>Are you sure you want to delete this task?</p>
                  <div className="alert alert-warning">
                    <strong>Task:</strong> {task.title}
                  </div>
                  <p className="text-muted">This action cannot be undone.</p>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={cancelDelete}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={confirmDelete}
                  >
                    <i className="fas fa-trash me-1"></i>
                    Delete Task
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskItem;

