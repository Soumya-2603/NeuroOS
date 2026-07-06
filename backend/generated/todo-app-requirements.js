const TodoAppRequirements = {
  // Application Title
  title: 'My Todo App',
  
  // List of Todo Categories (initially hardcoded)
  categories: [
    { id: 1, name: 'Work' },
    { id: 2, name: 'Personal' },
    { id: 3, name: ' Errands' }
  ],
  
  // Initial Todo Items
  todos: [
    {
      id: 1,
      title: 'Buy milk',
      description: '',
      category: 1,
      completed: false
    },
    {
      id: 2,
      title: 'Finish project report',
      description: '',
      category: 1,
      completed: false
    }
  ],
  
  // User Preferences (initially set to default values)
  preferences: {
    theme: 'light', // light or dark
    language: 'en' // en, es, fr, etc.
  },
  
  // API Endpoints (for future integrations)
  apiEndpoints: {
    GET_TODOS: '/api/todos',
    POST_TODO: '/api/todos',
    PUT_TODO: '/api/todos/:id',
    DELETE_TODO: '/api/todos/:id'
  }
};

export default TodoAppRequirements;