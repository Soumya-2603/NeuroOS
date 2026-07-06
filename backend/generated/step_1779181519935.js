// TodoItemModel.js - Data Model representing a TODO item using Mongoose ODM with schema validation
const mongoose = require('mongoose');
const { Schema } = mongoose;

// Connect to MongoDB (or change the connection string accordingly)
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTrialRegularExpressions: true });

// Define schema with validation for 'title' and optional priority field using a regex pattern provided by user in settings (priorityPattern) from environment variables or defaults if not set
const todoSchema = new Schema({
  title: { type: String, required: true, validate: [validator.isLength({ min: 5 }, { message: 'Title must be at least five characters long.' })] },
  description: { type: String, trim: true }, // Optional field not mandatory but recommended for user context of the task
  completed: Boolean, // Default to false indicating item is incomplete/unfinished. Can change based on settings or further refinements needed in future implementation (e.g., add an enum)
}, { timestamps: true });

// Priority field pattern defined by user regex for priority validation if provided; defaults to optional with no specific regex requirement otherwise
todoSchema.path('priority').validate((value, schema) => {
  const isValid = typeof process.env.PRIORITY_PATTERN === 'string' && new RegExp(process.env.PRIORITY_PATTERN).test(value);
  if (!isValid && value !== undefined) return Promise.reject(`Invalid priority field: ${schema.$ROOT.priority}`);
}, { message: "Not a valid Priority" }); // Optional; remove or set defaults as required based on settings/requirements for application context and user interaction patterns (e.g., toggle UI component visibility, etc.)

// Create TodoItem Model using defined schema with Mongoose connection already established above
const TogoModel = mongoose.model('Todo', todoSchema);

module.exports = { TogoModel };