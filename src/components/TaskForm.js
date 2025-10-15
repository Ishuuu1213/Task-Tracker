import React, { useState, useEffect } from 'react';

/**
 * TaskForm component for adding and editing tasks
 * Handles form validation and submission
 * @param {Function} onSubmit - Function to call when form is submitted
 * @param {Object} editingTask - Task being edited (null for new tasks)
 * @param {Function} onCancelEdit - Function to call when edit is cancelled
 */
const TaskForm = ({ onSubmit, editingTask, onCancelEdit }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium'
  });
  const [errors, setErrors] = useState({});

  // Update form data when editing a task
  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || '',
        description: editingTask.description || '',
        priority: editingTask.priority || 'medium'
      });
    } else {
      setFormData({
        title: '',
        description: '',
        priority: 'medium'
      });
    }
    setErrors({});
  }, [editingTask]);

  /**
   * Handles input changes and updates form data
   * @param {Event} e - The input change event
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  /**
   * Validates the form data
   * @returns {boolean} True if form is valid, false otherwise
   */
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required';
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Task title must be at least 3 characters long';
    }

    if (formData.description && formData.description.trim().length > 500) {
      newErrors.description = 'Description must be less than 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handles form submission
   * @param {Event} e - The form submit event
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const taskData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        priority: formData.priority
      };

      onSubmit(taskData);
      
      // Reset form only if not editing
      if (!editingTask) {
        setFormData({
          title: '',
          description: '',
          priority: 'medium'
        });
      }
    }
  };

  return (
    <div className="card mb-4 shadow-sm">
      <div className="card-header bg-primary text-white">
        <h5 className="card-title mb-0">
          <i className={`fas ${editingTask ? 'fa-edit' : 'fa-plus'} me-2`}></i>
          {editingTask ? 'Edit Task' : 'Add New Task'}
        </h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-8 mb-3">
              <label htmlFor="title" className="form-label">
                Task Title <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Enter task title..."
                maxLength="100"
              />
              {errors.title && (
                <div className="invalid-feedback">{errors.title}</div>
              )}
            </div>
            
            <div className="col-md-4 mb-3">
              <label htmlFor="priority" className="form-label">Priority</label>
              <select
                className="form-select"
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleInputChange}
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea
              className={`form-control ${errors.description ? 'is-invalid' : ''}`}
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter task description (optional)..."
              rows="3"
              maxLength="500"
            />
            {errors.description && (
              <div className="invalid-feedback">{errors.description}</div>
            )}
            <div className="form-text">
              {formData.description.length}/500 characters
            </div>
          </div>

          <div className="d-flex gap-2 justify-content-end">
            {editingTask && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onCancelEdit}
              >
                <i className="fas fa-times me-1"></i>
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="btn btn-primary"
            >
              <i className={`fas ${editingTask ? 'fa-save' : 'fa-plus'} me-1`}></i>
              {editingTask ? 'Update Task' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;

