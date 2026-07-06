// Required Libraries
const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const session = require('express-session');
const passport = require('passport');
const User = require('./models/User.js'); // Assume we have a user model defined elsewhere using Mongoose schema and methods

// Initialize Express App
const app = express();
app.use(bodyParser.json()); 

// Session Middleware for Authentication
app.use(session({
    resave: false,
    saveUninitialized: true,
    secret: 'Your_Secret_Key' // Please use a unique and secure key here instead of hardcoding it in codebase; this is just an example! 
}));  
app.use(passport.initialize());
appsuit passport strategies for authentication (omitted from the request, assuming they are set up elsewhere).

// Set Up Image Model Schema using Mongoose or any other database schema library to handle image uploads and metadata storage with embedded comments as arrays within each post/image document in MongoDB. 
const mongoose = require('mongoose');
const path = require('path');
const multer = require('multer'); // Middleware for handling multipart/form-data, primarily used for uploading files to the server.
// Assume UserSchema with an embeddable comment array defined elsewhere in ./models directory under Comment.js model file as follows: 
mongoose.model('User', new mongoose.Schema({
    // ... Other user attributes like username, password (bcrypt), etc., and so on...  
	posts: [{ type: mongoose.Schema.ObjectId, ref: 'Post' }] ,     # Posts the User has created; assuming one-to-many relationship between Users & their posts/images here for demonstration 
}));
mongoose.model('Comment', new mongoose.Schema({
    content: String,           # Comment textual data as string (could be extended to include other attributes like date etc.)    
    post_id: { type: mongoose.Schema.ObjectId, ref: 'Post' }         # Reference back the comment belongs to a Post  
})); 
mongoose.model('Image', new mongoose.Schema({
	content: Buffer,           # Binary data for image content (use GridFS if handling larger files)    
    metadata: {                # Attributes like title, description etc., can go here as an object within Image document  
        tags: [String],         # List of tag strings representing keywords/labels associated with the Image 
	},
	comments:[{ type: mongoose.Schema.ObjectId, ref: 'Comment' }]    # Embedded comments for each image    
})); 
const upload = multer({ dest: "uploads/" });  
// Assume we have a function to handle likes and dislikes as well (functionality not implemented here) called like `app.post('/api/like', asyncHandler(async (req, res) => { ... }));` where 'express-async-handler' is used for handling errors within asynchronous request handlers