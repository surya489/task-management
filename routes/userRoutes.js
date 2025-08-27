import express from "express";
import User from "../models/user.js";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const users = await User.find().select("-password");
  res.status(200).json({ message: "Users retrieved Successfully", data: users })
});

router.get("/:id", async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  res.status(200).json({ message: "Users retrieved Successfully for the id", data: users })
});

router.delete("/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

export default router;
