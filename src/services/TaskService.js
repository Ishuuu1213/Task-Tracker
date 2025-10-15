/**
 * TaskService handles all task-related operations with localStorage
 * Provides CRUD operations for task management
 */
class TaskService {
  static STORAGE_KEY = 'taskTracker_tasks';

  /**
   * Generates a unique ID for new tasks
   * @returns {string} Unique task ID
   */
  static generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  /**
   * Retrieves all tasks from localStorage
   * @returns {Array} Array of task objects
   */
  static getTasks() {
    try {
      const tasksJson = localStorage.getItem(this.STORAGE_KEY);
      return tasksJson ? JSON.parse(tasksJson) : [];
    } catch (error) {
      console.error('Error loading tasks from localStorage:', error);
      return [];
    }
  }

  /**
   * Saves tasks array to localStorage
   * @param {Array} tasks - Array of task objects to save
   */
  static saveTasks(tasks) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks to localStorage:', error);
    }
  }

  /**
   * Adds a new task to the storage
   * @param {Object} taskData - The task data to add
   * @returns {Object} The created task object with ID and timestamps
   */
  static addTask(taskData) {
    const tasks = this.getTasks();
    const newTask = {
      id: this.generateId(),
      title: taskData.title,
      description: taskData.description || '',
      priority: taskData.priority || 'medium',
      completed: false,
      createdAt: new Date().toISOString(),
      completedAt: null
    };

    tasks.push(newTask);
    this.saveTasks(tasks);
    return newTask;
  }

  /**
   * Updates an existing task
   * @param {string} taskId - The ID of the task to update
   * @param {Object} taskData - The updated task data
   * @returns {Object|null} The updated task object or null if not found
   */
  static updateTask(taskId, taskData) {
    const tasks = this.getTasks();
    const taskIndex = tasks.findIndex(task => task.id === taskId);

    if (taskIndex === -1) {
      console.error('Task not found:', taskId);
      return null;
    }

    // Update task with new data, preserving existing fields
    tasks[taskIndex] = {
      ...tasks[taskIndex],
      title: taskData.title,
      description: taskData.description || '',
      priority: taskData.priority || 'medium',
      updatedAt: new Date().toISOString()
    };

    this.saveTasks(tasks);
    return tasks[taskIndex];
  }

  /**
   * Deletes a task from storage
   * @param {string} taskId - The ID of the task to delete
   * @returns {boolean} True if task was deleted, false if not found
   */
  static deleteTask(taskId) {
    const tasks = this.getTasks();
    const initialLength = tasks.length;
    const filteredTasks = tasks.filter(task => task.id !== taskId);

    if (filteredTasks.length === initialLength) {
      console.error('Task not found for deletion:', taskId);
      return false;
    }

    this.saveTasks(filteredTasks);
    return true;
  }

  /**
   * Toggles the completion status of a task
   * @param {string} taskId - The ID of the task to toggle
   * @returns {Object|null} The updated task object or null if not found
   */
  static toggleTask(taskId) {
    const tasks = this.getTasks();
    const taskIndex = tasks.findIndex(task => task.id === taskId);

    if (taskIndex === -1) {
      console.error('Task not found:', taskId);
      return null;
    }

    const task = tasks[taskIndex];
    task.completed = !task.completed;
    
    // Set completion timestamp
    if (task.completed) {
      task.completedAt = new Date().toISOString();
    } else {
      task.completedAt = null;
    }

    task.updatedAt = new Date().toISOString();
    this.saveTasks(tasks);
    return task;
  }

  /**
   * Retrieves a specific task by ID
   * @param {string} taskId - The ID of the task to retrieve
   * @returns {Object|null} The task object or null if not found
   */
  static getTask(taskId) {
    const tasks = this.getTasks();
    return tasks.find(task => task.id === taskId) || null;
  }

  /**
   * Clears all tasks from storage
   * @returns {boolean} True if tasks were cleared successfully
   */
  static clearAllTasks() {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing tasks from localStorage:', error);
      return false;
    }
  }

  /**
   * Gets task statistics
   * @returns {Object} Object containing task statistics
   */
  static getTaskStats() {
    const tasks = this.getTasks();
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    return {
      total,
      completed,
      pending,
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  }

  /**
   * Filters tasks by completion status
   * @param {string} status - 'all', 'completed', or 'pending'
   * @returns {Array} Filtered array of tasks
   */
  static filterTasksByStatus(status) {
    const tasks = this.getTasks();
    
    switch (status) {
      case 'completed':
        return tasks.filter(task => task.completed);
      case 'pending':
        return tasks.filter(task => !task.completed);
      default:
        return tasks;
    }
  }

  /**
   * Filters tasks by priority
   * @param {string} priority - 'high', 'medium', or 'low'
   * @returns {Array} Filtered array of tasks
   */
  static filterTasksByPriority(priority) {
    const tasks = this.getTasks();
    return tasks.filter(task => task.priority === priority);
  }

  /**
   * Searches tasks by title or description
   * @param {string} searchTerm - The term to search for
   * @returns {Array} Array of matching tasks
   */
  static searchTasks(searchTerm) {
    const tasks = this.getTasks();
    const term = searchTerm.toLowerCase();
    
    return tasks.filter(task => 
      task.title.toLowerCase().includes(term) ||
      task.description.toLowerCase().includes(term)
    );
  }
}

export { TaskService };

