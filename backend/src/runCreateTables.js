
// src/runCreateTables.js
const { connectDB } = require('./config/db'); // your MySQL pool connection
const createTables = require('./database/createTables');

(async () => {
  try {
    await connectDB(); // initialize DB connection
    await createTables(); // run your table creation
    process.exit(0); // exit successfully
  } catch (err) {
    console.error('❌ Error creating tables:', err);
    process.exit(1); // exit with failure
  }
})();