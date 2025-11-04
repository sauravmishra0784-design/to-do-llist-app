Task Management Board
This is my task app project. It uses React for the frontend and Node.js for the backend.

It's a "Kanban" board with three columns: To Do, In Progress, and Done. You can add new tasks and move them between the columns.

Tech Used:

React

Node.js

Express

MySQL

How to Run It
You need two terminals open at the same time.

1. Database Setup (Do this once)
Make sure MySQL is running (XAMPP or Workbench).

Create a new database called task_manager_db.

Run the database_setup.sql file to make the tasks table.

2. Run the Backend (Terminal 1)
Go into the backend folder. cd backend

Install the packages (only once). npm install

Make sure your .env file is in the backend folder and has your password.

Start the server. node server.js

It should say Connected to MySQL database!. Keep this running.

3. Run the Frontend (Terminal 2)
Open a new terminal and go into the frontend folder. cd frontend

Install the packages (only once). npm install

Start the React app. npm start

This will open the app in your browser.