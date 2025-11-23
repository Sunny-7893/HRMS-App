
require('dotenv').config();
const express = require('express');
const cors = require("cors")
const { connectDB } = require('./config/db'); // already exists
const app = express();

app.use(cors())
app.use(express.json());


// connect DB first
(async () => {
  try {
    await connectDB(); // initialize pool
    // mount routes
    app.use('/api/auth', require('./routes/authRoutes'));
    app.use('/api/employees', require('./routes/employeeRoutes'));
    app.use('/api/teams', require('./routes/teamRoutes'));
    app.use('/api/assignments', require('./routes/assignmentRoutes'));
    app.use('/api/logs', require('./routes/logRoutes'));
    app.use("/api/test", require("./routes/testRoutes"));

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
})();