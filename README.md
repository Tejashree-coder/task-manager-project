# task-manager-project
Task Manager Web Application
Overview

This is a Full Stack Task Manager web application.
It allows to manage tasks. You can add, update, delete, and filter tasks by status (Pending / Completed).

Frontend: HTML, CSS, JavaScript

Backend: Node.js with Express

Database: MySQL

Features

Add Task: Add a new task with Title, Description, and Status

Update Task: Edit an existing task

Delete Task: Remove a task

Filter Tasks: Filter tasks by status (All / Pending / Completed)

Database Setup
CREATE DATABASE task_manager;

USE task_manager;

CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'Pending',
  user_id INT,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

Backend Setup

Navigate to backend folder:

cd backend

Configure db.js with your MySQL credentials:

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',       
  database: 'task_manager'
});


Start backend server:

node server.js


Server should show:

Server running at http://localhost:3000
MySQL Connected!

Frontend Setup

Open frontend/index.html in your browser.

Use the form to add, update, delete tasks, and filter tasks by status.

API Endpoints

Tasks

GET /tasks → Get all tasks 

POST /tasks → Add a task 

PUT /tasks/:id → Update a task

DELETE /tasks/:id → Delete a task
