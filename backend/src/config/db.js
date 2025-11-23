
const mysql = require("mysql2/promise");

require("dotenv").config();

let pool;

async function connectDB() {
    try{
        pool = mysql.createPool({
            host : process.env.DB_HOST,
            user : process.env.DB_USER,
            password : process.env.DB_PASS,
            database  :process.env.DB_NAME,
            port : process.env.DB_PORT || 3306,
            waitForConnections : true,
            connectionLimit  :10,
            queueLimit : 0
        });

        const connection = await pool.getConnection();
        console.log("MySql is connected successfully")

        connection.release();

    }catch(error){
        console.log("Mysql connection failed",error);
        process.exit(1);
    }
}

function getDB(){
    if(!pool){
        throw new Error("Database not initialised. Call connectDB()");
    }
    return pool;
}

connectDB();

module.exports = {connectDB,getDB}