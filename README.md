# Full-Stack Product Management System

This is a complete full-stack application built for a technical assignment. It includes a Node.js backend with a relational database and an Angular frontend for the user interface.

## Features

* *User Authentication:* Full user registration and login system using JWT (JSON Web Tokens).
* *Category CRUD:* Full Create, Read, Update, and Delete functionality for product categories.
* *Product CRUD:* Full Create, Read, Update, and Delete functionality for products, including image uploads.
* *Advanced List API:* Server-side pagination, searching (by product/category name), and sorting (by price) for the product list.
* *Bulk Upload:* Asynchronous CSV file upload for mass product creation, designed to prevent server timeouts.
* *Report Generation:* Asynchronous CSV report download of all products, also designed to prevent server timeouts.

##  Tech Stack

* *Frontend:* Angular (v19, Standalone Components, Reactive Forms)
* *Backend:* Node.js, Express.js
* *Database:* Sequelize ORM with MySQL or PostgreSQL
* *Authentication:* JWT (jsonwebtoken), bcrypt.js
* *File Handling:* Multer (for uploads), Fast-CSV (for processing)

---

##  Prerequisites

Before you begin, ensure you have the following installed on your system:
* [Node.js](https://nodejs.org/) (v18 or v20+)
* [npm](https://www.npmjs.com/) (comes with Node.js)
* [Angular CLI](https://angular.dev/cli): npm install -g @angular/cli
* A running instance of *MySQL* or *PostgreSQL*

---

## Installation & Setup

Follow these steps to set up the project locally.

### 1. Database Setup

1.  Start your MySQL or PostgreSQL database server.
2.  Create a new, empty database. For example: product_db.
3.  Navigate to the backend/ directory in your terminal.
4.  Rename the .env.example file to .env.
5.  Open the new .env file and fill in your database credentials:

    .env
    # Server
    PORT=8080

    # Database (Update these!)
    DB_HOST=localhost
    DB_USER=your_db_user     # e.g., root (MySQL) or postgres (PostgreSQL)
    DB_PASSWORD=your_db_password
    DB_NAME=product_db       # The database you created
    DB_DIALECT=mysql         # or 'postgres'

    # JWT Secret Key
    JWT_SECRET=a-very-strong-and-secret-key-for-your-app
    

### 2. Backend Setup

1.  Open a terminal and navigate to the backend/ directory:
    bash
    cd backend
    
2.  Install all required npm packages:
    bash
    npm install
    
3.  The database tables will be created automatically when the server starts (based on the Sequelize sync() command in index.js).

### 3. Frontend Setup

1.  Open a *separate* terminal and navigate to the frontend/ directory:
    bash
    cd frontend
    
2.  Install all required npm packages:
    bash
    npm install
    

---

##  Running the Application

You must have *two* terminals running simultaneously.

### 1. Run the Backend Server

* In your *backend* terminal:
    bash
    npm run dev
    
* The server will start on http://localhost:8080.
* You will see a "Database synced successfully" message if the .env file is correct.

### 2. Run the Frontend Application

* In your *frontend* terminal:
    bash
    ng serve
    
* The application will be available at http://localhost:4200.
* The app will automatically open in your default browser.

---

##  API Testing (Postman)

A Postman collection (API.postman_collection.json) is included in the backend/docs/ folder for easy API testing.

*Important:*
1.  You must *register a user* first (POST /api/auth/register).
2.  You must *log in* (POST /api/auth/login) to get an accessToken.
3.  For all protected routes (Products, Categories, Uploads, Reports), you must add this token to the request headers:
    * *Key:* x-access-token
    * *Value:* Bearer ey...[your_long_token]...abc