const express = require('express');
const app = express();

app.use(express.json());

const taskRoutes = require('./routes/taskRoutes');

// Home route
app.get('/', (req, res) => {
  res.send("Task API is running 🚀");
});

// Task routes
app.use('/tasks', taskRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});