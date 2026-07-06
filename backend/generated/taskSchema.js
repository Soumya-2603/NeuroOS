const mongoose = require('mongoose');

// Define the Task schema using Mongoose
const taskSchema = new mongoose.Schema({
  // Each task has a unique ID, a title, a description, and a due date
  _id: String,
  title: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  dueDate: {
    type: Date
  },
  // Each task is assigned to a user, who has their own ID and name
  assignedTo: {
    _id: String,
    name: String
  }
});

// Compile the Task schema into a model
const Task = mongoose.model('Task', taskSchema);

// Define the User schema using Mongoose
const userSchema = new mongoose.Schema({
  // Each user has a unique ID and a name
  _id: String,
  name: {
    type: String,
    required: true
  }
});

// Compile the User schema into a model
const User = mongoose.model('User', userSchema);

// Connect to the MongoDB database using Mongoose
mongoose.connect('mongodb://localhost/task-manager', { useNewUrlParser: true, useUnifiedTopology: true });

module.exports = { Task, User };