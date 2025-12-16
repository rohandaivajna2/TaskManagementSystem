
// Import the filesystem module for reading/writing data
const fs = require("fs");

// Task class represents a single task with its properties
class Task {
    constructor(id, title, description, priority, dueDate = null) {
        this.id = id; // Unique task ID
        this.title = title; // Task title
        this.description = description; // Task description
        this.priority = priority; // Task priority (low/medium/high)
        this.dueDate = dueDate; // Optional due date
        this.completed = false; // Completion status
        this.createdAt = new Date().toISOString(); // Creation timestamp
    }
}

// User class represents a user and their list of tasks
class User {
    constructor(username) {
        this.username = username; // Username
        this.tasks = []; // Array of Task objects
    }
}


// TaskManager class handles all task and user operations
class TaskManager {
    constructor(filename = "data.json") {
        this.filename = filename; // Data file for persistence
        this.users = this.loadFromFile(); // Load users and tasks from file
    }

    // Load users and tasks from the data file
    loadFromFile() {
        if (!fs.existsSync(this.filename)) return {};
        return JSON.parse(fs.readFileSync(this.filename));
    }

    // Save current users and tasks to the data file
    saveToFile() {
        fs.writeFileSync(this.filename, JSON.stringify(this.users, null, 2));
    }

    // Get a user by username, create if not exists
    getUser(username) {
        if (!this.users[username]) {
            this.users[username] = new User(username);
        }
        return this.users[username];
    }


    // Add a new task for a user
    addTask(username, title, description, priority, dueDate) {
        const user = this.getUser(username);
        const id = user.tasks.length + 1; // Simple incremental ID
        user.tasks.push(new Task(id, title, description, priority, dueDate));
        this.saveToFile();
    }

    // List tasks for a user, optionally filtered by status
    listTasks(username, filter = "all") {
        let tasks = this.getUser(username).tasks;

        if (filter === "completed")
            tasks = tasks.filter(t => t.completed);
        if (filter === "pending")
            tasks = tasks.filter(t => !t.completed);

        // Display tasks in a table format
        console.table(tasks);
    }

    // Update a task's properties by ID
    updateTask(username, id, updates) {
        const task = this.getUser(username).tasks.find(t => t.id === id);
        if (!task) return console.log("Task not found");

        Object.assign(task, updates); // Apply updates
        this.saveToFile();
    }

    // Delete a task by ID
    deleteTask(username, id) {
        const user = this.getUser(username);
        user.tasks = user.tasks.filter(t => t.id !== id);
        this.saveToFile();
    }

    // Mark a task as completed or not completed
    markCompleted(username, id, status = true) {
        this.updateTask(username, id, { completed: status });
    }

    // Sort tasks by priority, creation date, or completion status
    sortTasks(username, criteria) {
        const user = this.getUser(username);

        const priorityOrder = { low: 1, medium: 2, high: 3 };

        if (criteria === "priority") {
            user.tasks.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
        } else if (criteria === "date") {
            user.tasks.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        } else if (criteria === "status") {
            user.tasks.sort((a, b) => a.completed - b.completed);
        }

        // Display sorted tasks
        console.table(user.tasks);
    }
}


// Export the TaskManager class for use in other files
module.exports = TaskManager;
