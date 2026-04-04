const express = require('express');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(express.json());

connectDB(); //connectDB();

app.use('/tasks', taskRoutes);

module.exports = app;