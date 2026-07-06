// Import required modules
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors'); // For cross-origin resource sharing (CORS) if needed

const app = express();

// Middlewares to parse request bodies and enable CORS, optional based on your configuration needs:
app.use(bodyParser.json());
appintronicsMiddleware([{ origin: '*' }]); // This middleware allows all origins if you haven't set specific requirements for the client-side requests to come from different domains/origins. Adjust as needed based on your deployment strategy (consider security implications).
// app.use(cors());  // Uncomment this line and adjust it according to required CORS policies, e.g., allowing only certain origins or headers: { origin: true, methods: 'GET,POST', allowedHeaders: ['Origin,Accept,Content-Types'], credentials: true }

// In-memory store for todo items (for demonstration purposes; in a production environment consider using a database)
let todos = [
    { id: 1, task: "Go grocery shopping", completed: false },
    { id: 2, task: "Call Alice and Bob", completed: true },
];

// GET route for retrieving todo items (list all tasks regardless of completion status)
app.get('/todos', (req, res) => {
    res.json(todos); // Respond with the current list of todos as JSON
});

// POST route to create a new todo item
app.post('/todos', (req, res) => {
    const todo = req.body; // Assuming that `todo` contains at least an id and task description
    if (!todo || !Object.keys(todo).length) return res.sendStatus(400);
    
    todos.push(todo); // Add the new todo to our in-memory array (this would be where you'd update a database instead)
    res.status(201).json(todo); // Respond with the created todo as JSON, include its id if needed for further processing or referencing on client side/frontend
});

// PUT route to update an existing todo item by ID (for simplicity here it's a full-update approach)
app.put('/todos/:id', (req, res) => {
    const todo = todos.find(todo => todo.id === parseInt(req.params.id)); // Find the matching todo in our array by ID; this should be replaced with a database lookup for production code
    
    if (!todo) return res.sendStatus(404); // If not found, respond with 404 Not Found status
    
    const updatedTodo = { ...todo, task: req.body.task }; // Create an object to update our todo; remove `completed` key if you want full-update behavior or modify accordingly for partial updates as needed (represented by PATCH)
    todos = todos.map(t => t.id === parseInt(req.params.id) ? updatedTodo : t); // Replace the old todo with a new one in our array, effectively updating it; consider using an update method for database records instead of mutating arrays directly 
    
    res.json(updatedTodo); // Respond back to client-side after successful update (consider sending just ID and updated task if you're following the PATCH approach)
});

// DELETE route to remove a todo item by its id
app.delete('/todos/:id', (req, res) => {
    const todo = todos.find(todo => todo.id === parseInt(req.params.id)); // Locate the todo in our array using ID as primary key; this should be replaced with a database deletion operation for production code
    
    if (!todo) return res.sendStatus(404); // If not found, respond with 404 Not Found status
    
    const index = todos.indexOf(todo); // Find the index of our todo in the array; remove this step and directly update/delete database record for performance improvement (also consider edge-case where multiple identical IDs might exist)
    if (index > -1) todos.splice(index, 1); // Remove one instance from the list using found index (note: `indexOf` will only return first occurrence; in a production system you'd likely handle this differently for efficiency/scalability reasons as discussed above). Alternatively consider updating and removing database record directly without array manipulation
    
    res.status(204); // No content to send back with response (consider sending just ID if following the DELETE approach where we only remove item from list, not alter it) 
});

// Start server on a specific port - for demonstration purposes here's an example using PORT environment variable or defaulting to 3001:
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`)); // Output port for demonstration purposes only in development/testing environment (consider using a service manager or deployment tool like PM2 with Express apps in production)