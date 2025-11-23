
const {getDB} = require("../config/db");

async function createTables() {
    const db = getDB()

    await db.query(`
        CREATE TABLE IF NOT EXISTS organisations (id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL
        )
        `);

    await db.query(`
        CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        
        name VARCHAR(255),
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255)  NOT NULL,
        organisation_id INT NOT NULL,
        FOREIGN KEY (organisation_id) REFERENCES organisations(id) ON DELETE CASCADE
        )
        `);

    await db.query(`
        CREATE TABLE IF NOT EXISTS employees (
        id INT AUTO_INCREMENT PRIMARY KEY,
        organisation_id INT NOT NULL,
        first_name VARCHAR(255),
        last_name VARCHAR(255),
        email VARCHAR(255),
        phone VARCHAR(50),
        FOREIGN KEY (organisation_id) REFERENCES organisations(id) ON DELETE CASCADE
          )
        `);

    await db.query(`
        CREATE TABLE IF NOT EXISTS teams (
        id INT AUTO_INCREMENT PRIMARY KEY,
        organisation_id INT NOT NULL,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        FOREIGN KEY (organisation_id) REFERENCES organisations(id) ON DELETE CASCADE
        )
        `);

    await db.query(`
        CREATE TABLE IF NOT EXISTS employee_teams (
        id INT AUTO_INCREMENT PRIMARY KEY,
        employee_id INT NOT NULL,
        team_id INT NOT NULL,
        assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
        FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE
        )
        `);
    await db.query(`
        CREATE TABLE IF NOT EXISTS logs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        organisation_id INT,
        user_id INT,
        action VARCHAR(255),
        meta JSON,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        `);

    console.log("All tables created successfully");

}

module.exports = createTables;