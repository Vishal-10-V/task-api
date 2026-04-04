const Task = require('../models/taskModel');

// GET all tasks
const getAllTasks = async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
};

// GET task by ID
const getTaskById = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  res.json(task);
};

// CREATE task
const createTask = async (req, res) => {
  const newTask = new Task({
    title: req.body.title,
    description: req.body.description
  });

  const savedTask = await newTask.save();
  res.status(201).json(savedTask);
};

// UPDATE task
const updateTask = async (req, res) => {
  const updatedTask = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!updatedTask) {
    return res.status(404).json({ message: 'Task not found' });
  }

  res.json(updatedTask);
};

// DELETE task
const deleteTask = async (req, res) => {
  const deletedTask = await Task.findByIdAndDelete(req.params.id);

  if (!deletedTask) {
    return res.status(404).json({ message: 'Task not found' });
  }

  res.json({ message: 'Task deleted' });
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};