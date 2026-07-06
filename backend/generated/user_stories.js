// Defining the requirements as an object with key-value pairs to hold each requirement's description, priority (low/medium/high), and status (open/closed)
const projectRequirements = {
    "Project Name": [
        { 
            id: 'req1', 
            description: "System should support multiple user accounts.", 
            priority: 'high', 
            status: 'open' 
        }, 
        // More requirements...
    ],
};

// Defining User Stories as an array of objects, with each object containing id (same for requirement ID), title, description and acceptance criteria
const userStores = [
    { 
        "id": 'usr1', 
        "title": "[Accepted] As a user, I want to log in so that I can access my personal account.", 
        "description": "...", // Full detailed story here...
        "acceptanceCriteria": ["User is able to successfully enter correct username and password"],
        "priority" : 'high',  
    },
    // More user stories related to projectRequirements…
];