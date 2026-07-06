// Requirements for Todo App
const todoAppFeatures = {
  // Task Management
  addTask: true,
  editTask: true,
  deleteTask: true,

  // Prioritization
  priorityLevels: ['Low', 'Medium', 'High'],
  assignPriority: true,

  // Due Dates
  dueDatesEnabled: true,
  dueDateFormat: 'YYYY-MM-DD',
  remindBeforeDueDate: true,

  // Task Filtering and Sorting
  filterByStatus: true,
  sortTasksBy: ['Priority', 'Due Date', 'Task Name'],
};

// Wireframes for Todo App UI
const todoAppWireframes = [
  {
    // Home Screen
    id: 'home',
    elements: [
      { type: 'heading', text: 'Todo List' },
      { type: 'button', text: 'Add Task', action: 'addTask' },
      { type: 'list', items: [] },
    ],
  },
  {
    // Task Details Screen
    id: 'taskDetails',
    elements: [
      { type: 'heading', text: '' },
      { type: 'label', text: '' },
      { type: 'text input', placeholder: 'Task Name' },
      { type: 'select', options: todoAppFeatures.priorityLevels, label: 'Priority' },
      { type: 'date picker', format: todoAppFeatures.dueDateFormat, label: 'Due Date' },
      { type: 'button', text: 'Save Task', action: 'saveTask' },
    ],
  },
];

// Export the requirements and wireframes
export { todoAppFeatures, todoAppWireframes };