import express from "express";
import Task from "../models/task.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create Task
router.post("/", async (req, res) => {
  try {
    const { title, description, dueDate, assignedTo } = req.body;

    const task = new Task({
      title,
      description,
      dueDate,
      createdBy: req.user.id,
      assignedTo
    });

    const savedTask = await task.save();
    res.status(201).json(savedTask);
  } catch (error) {
    res.status(500).json({ message: "Error creating task", error: error.message });
  }
});

// Get all tasks for logged-in user
router.get("/", async (req, res) => {
  const tasks = await Task.find({
    $or: [{ createdBy: req.user.id }, { assignedTo: req.user.id }]
  });
  res.json(tasks);
});

// Get single task
router.get("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });

  if (task.createdBy.toString() !== req.user.id && task.assignedTo?.toString() !== req.user.id) {
    return res.status(403).json({ message: "Not authorized" });
  }

  res.json(task);
});

// Update task
router.put("/:id", async (req, res) => {
  const { title, status, description, dueDate } = req.body;
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { title, status, description, dueDate },
    { new: true }
  );
  res.json(task);
});

// Delete task
router.delete("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) return res.status(404).json({ message: "Task not found" });
  if (task.createdBy.toString() !== req.user.id && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not authorized" });
  }

  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});

export default router;
