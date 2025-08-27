import mongoose from "mongoose";

const taskSchema = new mongoose.Schema (
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            trim: true,
        },
        status: {
            type: String,
            enum: ["pending", "in-progress", "done"],
            default: "pending",
            required: true,
        },
        dueDate: {
            type: Date,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        createdAt: {
            type: Date,
            default: Date.now,
        }
    }, {
        timestamps: true
    }
);

export default mongoose.model("Task", taskSchema);