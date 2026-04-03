const tasks = require('../models/taskModel');

// GET all tasks
const getAllTasks = (req, res) => {
  res.json(tasks); // ✅ FIXED
};

// GET task by ID
const getTaskById = (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }
  res.json(task);
};

// CREATE task
const createTask = (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    description: req.body.description,
    completed: false
  };

  tasks.push(newTask); // ✅ VERY IMPORTANT

  res.status(201).json(newTask);
};

// UPDATE task
const updateTask = (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  task.title = req.body.title || task.title;
  task.description = req.body.description || task.description;
  task.completed = req.body.completed ?? task.completed;

  res.json(task);
};

// DELETE task
const deleteTask = (req, res) => {
  const index = tasks.findIndex(t => t.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Task not found' });
  }

  tasks.splice(index, 1); // ✅ DO NOT use filter

  res.json({ message: 'Task deleted' });
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};