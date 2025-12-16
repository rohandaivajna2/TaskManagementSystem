
// Import the readline module for command-line interaction
const readline = require("readline");
// Import the TaskManager class to handle task operations
const TaskManager = require("./TaskManager");


// Create readline interface for user input/output
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


// Instantiate the TaskManager
const manager = new TaskManager();

// Prompt for username and start the main menu loop
rl.question("Enter username: ", username => {
    console.log(`Welcome ${username}`);

    // Main menu function to display options and handle user choices
    const menu = () => {
        console.log(`
            1. Add Task
            2. View Tasks
            3. Edit Task
            4. Delete Task
            5. Mark Complete
            6. Sort Tasks
            7. Exit
        `);

        rl.question("Choose option: ", choice => {
            switch (choice) {
                case "1":
                    // Add a new task with user-provided details
                    rl.question("Title: ", title => {
                        rl.question("Description: ", desc => {
                            rl.question("Priority (low/medium/high): ", priority => {
                                rl.question("Due Date (YYYY-MM-DD): ", due => {
                                    manager.addTask(username, title, desc, priority, due);
                                    menu();
                                });
                            });
                        });
                    });
                    break;

                case "2":

                    // List all tasks for the current user
                    manager.listTasks(username);
                    menu();
                    break;


                case "3":
                    // Edit the title of a task by ID
                    rl.question("Task ID: ", id => {
                        rl.question("New Title: ", title => {
                            manager.updateTask(username, Number(id), { title });
                            menu();
                        });
                    });
                    break;


                case "4":
                    // Delete a task by ID
                    rl.question("Task ID to delete: ", id => {
                        manager.deleteTask(username, Number(id));
                        menu();
                    });
                    break;


                case "5":
                    // Mark a task as completed by ID
                    rl.question("Task ID: ", id => {
                        manager.markCompleted(username, Number(id));
                        menu();
                    });
                    break;


                case "6":
                    // Sort tasks by the chosen field
                    rl.question("Sort by (priority/date/status): ", sort => {
                        manager.sortTasks(username, sort);
                        menu();
                    });
                    break;


                case "7":
                    // Exit the application
                    console.log("Goodbye!");
                    rl.close();
                    break;


                default:
                    // Handle invalid menu choices by showing the menu again
                    menu();
            }
        });
    };

    // Start the menu loop
    menu();
});
