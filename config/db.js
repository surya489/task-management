import mongoose from "mongoose";

export const ConnectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_URI);
        console.log(`MongoDB connected successfully`);
    } catch (error) {
        console.error(`Failed to connect db, ${error}`);
        process.exit(1);
    }
};