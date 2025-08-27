import mongoose from "mongoose";

const UserSchema = new mongoose.Schema ({
    name: {
        type: String,
        trim: true,
        required: true
    },
    email: {
        type: String,
        unique: true,
        lowecase: true,
        trim: true,
        required: true,
    },
    role:{
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },
    password: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

export default mongoose.model("User", UserSchema);
