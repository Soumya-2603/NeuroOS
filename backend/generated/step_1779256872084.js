const express = require('express');
const session = require('express-session');
const passport = require('passport');
require('dotenv').config();
const Mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const app = express();
app.use(express.json());

// Session configuration for authentication state management
app.set('trust proxy', true); // Needed if behind a reverse proxy like nginx or load balancer
app.use(session({
    secret: process.env.SESSION_SECRET, 
    resave: false,
    saveUninitialized: false
}));

// Passport configuration for authentication service integration using JWT (JSON Web Tokens) and MongoDB-backed Mongoose schemas as identity store with bcrypt password hashing capability.
app.use(passport.initialize());
const UserModel = require('./models/User'); // Assume we have a user model that uses mongoose for ORM
require('dotenv').config(); 

// Load environment variables from .env file, typically placed at the root of your project directory and containing sensitive keys like JWT secret. You can use tools like dotenv-flow to generate such files based on different scenarios (development/staging).
const jwtSecret = process.env.JWT_SECRET; 
passport.use(new Strategy({ usernameField: 'email' }, async (email, password) => { // The strategy for authentication using email as unique identifier and bcrypt to hash the passwords before storing them in MongoDB database with Mongoose schemas. Passwords are never stored directly but instead their securely hashed representation is saved which must be verified by comparison during login attempts. 
    try{   const user = await UserModel.findOne({ email }); // Querying for a single record based on the unique identifier (email in this case) from MongoDB database using Mongoose ORM and retrieving its bcrypt-hashed password representation to compare with given plaintext password, or hash of received during login attempt
    if (!user){ return null; } 
        const isMatch = await bcrypt.compare(password, user.password); // Comparing the provided plain text (or hash) against our record'in-database securely stored representation using async/await syntax to handle Promises for asynchronous database calls in JavaScript ES6+ standard with Node and Express framework environment
        if (!isMatch){ return null; } 
            const token = jwt.sign({ _id: user._id }, jwtSecret, { expiresIn: '1h' }); // Generating a new signed JWT (JSON Web Token) using the `jsonwebtoken` library with our authenticated user details and secret to be used for subsequent API requests made by this particular session
            return token; 
    } catch(error){ console.log("Error retrieving or signing authentication tokens:", error); throw new Error('Authentication service integration failed');} 
}));
app.post('/login', async (req, res) => { // Endpoint for user login with email and password parameters to authenticate the session using Passport local strategy defined earlier in your services file/module structure setup where passport is configured as a middleware globally before defining this specific endpoint route handler logic
    const credentials = req.body; 
        try{   if (await passport.authenticate('local')(req, res)) { // Passport's local strategy authentication call that takes care of session management and JWT token generation for authenticated requests automatically once the email-password credential pair successfully matches a user record in MongoDB database using bcrypt password comparison
            return; 
        } else{res.sendStatus(401).json({ error: 'Authentication service integration failed' }); // In case of authentication failure, sending unauthorized HTTP status code (401) with an appropriate JSON response message to indicate the specific point/reason for rejection and guide user towards possible resolutions in subsequent login attempts.
    } 
});