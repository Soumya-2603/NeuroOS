const express = require('express');
const app = express();
const bodyParser = require('body-parser');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database setup (using MongoDB)
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost/tododb', { useNewUrlParser: true, useUnifiedTopology: true });

// Define Todo schema
const todoSchema = new mongoose.Schema({
  title: String,
  description: String,
  completed: Boolean
});
const Todo = mongoose.model('Todo', todoSchema);

// Routes
app.get('/api/todos', async (req, res) => {
  try {
    const todos = await Todo.find().exec();
    res.json(todos);
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: 'Error fetching todos' });
  }
});

app.get('/api/todos/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const todo = await Todo.findById(id).exec();
    if (!todo) {
      res.status(404).send({ message: `Todo with ID ${id} not found` });
    } else {
      res.json(todo);
    }
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: 'Error fetching todo' });
  }
});

app.post('/api/todos', async (req, res) => {
  try {
    const { title, description, completed } = req.body;
    const newTodo = new Todo({ title, description, completed });
    await newTodo.save();
    res.json(newTodo);
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: 'Error creating todo' });
  }
});

app.put('/api/todos/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const { title, description, completed } = req.body;
    await Todo.findByIdAndUpdate(id, { title, description, completed }, { new: true });
    res.json(await Todo.findById(id).exec());
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: 'Error updating todo' });
  }
});

app.delete('/api/todos/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await Todo.findByIdAndRemove(id);
    res.send({ message: `Todo with ID ${id} deleted` });
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: 'Error deleting todo' });
  }
});

app.listen(3000, () => {
  console.log('Server started on port 3000');
});