import express from "express";
import { ConnectDB } from "./config/db.js";
import cors from "cors";
import dotenv from "dotenv";

// Routes
import authroutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config();
await ConnectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello with ES Modules");
});

app.use('/auth', authroutes);
app.use("/tasks", taskRoutes);
app.use("/users", userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
