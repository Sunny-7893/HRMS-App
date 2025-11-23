

A full-stack HRMS application built with Node.js, Express, MySQL, and React.
This system allows organizations to manage employees, teams, assignments, and logs with secure authentication.


---

📑 Table of Contents

1. Features


2. Tech Stack


3. Project Structure


4. Installation & Setup


5. Environment Variables


6. Running the Project


7. API Overview


8. Default Test Credentials


9. Screens & Workflows


10. Logs (Audit Trail)







---

🚀 1. Features

👤 User Authentication

Register

Login

JWT-based authentication

Organisation-wise isolation of data


👥 Employee Management

Add employees

View employees

Edit employee details

Delete employees


🧩 Team Management

Create teams

List teams

Update team info

Delete teams


🔗 Employee Assignment

Assign employees to teams

View team members

Remove employees from teams


📝 Activity Logs

Every action (create/update/delete/assign/unassign) is logged

Stored in logs table

Visible in the Logs page



---

🛠 2. Tech Stack

Backend

Node.js (Express)

MySQL

JWT Authentication

bcrypt.js (password hashing)


Frontend

React (Vite or Create React App)

Axios (API calls)

React Router

Custom hook: useFetch


Database

MySQL

Tables:

organisations
users
employees
teams
employee_teams
logs



---

📁 3. Project Structure

Backend

backend/
│── controllers/
│   ├── authController.js
│   ├── employeeController.js
│   ├── teamController.js
│   ├── assignmentController.js
│── routes/
│   ├── authRoutes.js
│   ├── employeeRoutes.js
│   ├── teamRoutes.js
│   ├── assignmentRoutes.js
│── middleware/
│   └── authMiddleware.js
│── config/
│   ├── db.js
│   ├── createTables.js
│── server.js
│── package.json

Frontend

frontend/
│── src/
│   ├── api/axios.js
│   ├── hooks/useFetch.js
│   ├── context/AuthContext.js
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── ProtectedRoute.js
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── EmployeesPage.jsx
│   │   ├── TeamsPage.jsx
│   │   ├── AssignPage.jsx
│   │   ├── LogsPage.jsx
│── package.json


---

⚙️ 4. Installation & Setup

Backend Setup

1️⃣ Navigate to backend folder

cd backend

2️⃣ Install dependencies

npm install

3️⃣ Start MySQL server

Make sure MySQL is running and a database is created:

CREATE DATABASE hrms_db;

4️⃣ Configure .env

Create backend .env file:

PORT=5000
JWT_SECRET=supersecretkey
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=hrms_db

5️⃣ Start backend server

npm start


---

Frontend Setup

1️⃣ Navigate to frontend

cd frontend

2️⃣ Install dependencies

npm install

3️⃣ Start frontend

npm start

Frontend runs on:
👉 http://localhost:3000
Backend runs on:
👉 http://localhost:5000


---

🔑 5. Environment Variables

Backend .env

PORT=5000
JWT_SECRET=supersecretkey
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=hrms_db


---

▶️ 6. Running the Project

Run Backend:

cd backend
npm start

Run Frontend:

cd frontend
npm start

✔️ Backend should auto-create all tables using createTables.js.


---

🔌 7. API Overview

Auth

POST /api/auth/register
POST /api/auth/login

Employees

GET    /api/employees
POST   /api/employees
PUT    /api/employees/:id
DELETE /api/employees/:id

Teams

GET    /api/teams
POST   /api/teams
PUT    /api/teams/:id
DELETE /api/teams/:id

Assignments

GET    /api/assignments/:teamId
POST   /api/assignments/:teamId/assign
POST   /api/assignments/:teamId/unassign

Logs

GET /api/logs


---

🔐 8. Default Test Credentials

Use these to log in after running backend & frontend:

Email	Password

sunny_test@example.com	test1234



---

🖼 9. Screens & Workflows

✔ Register

✔ Login

✔ Dashboard

✔ Manage Employees (CRUD)

✔ Manage Teams (CRUD)

✔ Assign employees to teams

✔ Remove employees from teams

✔ View logs of every action


---

📝 10. Logs (Audit Trail)

Every action is recorded in logs table:

Action	Example

create_employee	Added John Doe
update_employee	Edited phone number
delete_employee	Removed employee
create_team	New team created
assign_employee_to_team	Employee assigned
unassign_employee_from_team	Employee removed


Logs page displays all activities for the logged-in organisation.
