import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import User from "../models/user.js";

// Register New User

export const register = async (req, res) => {
    const { name, email, role, password } = req.body;

    try {

        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "User alreafy exists" });

        const hanshedPass = await bcrypt.hash(password, 10);

        user = new User({ name, email, role, password: hanshedPass })
        await user.save();

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: '1hr'
        });

        res.status(200).json({ token, userId: user._id, userName: user.name, userEmail: user.email, userRole: user.role, message: "User registered successfully"  })

    } catch (error) {
        res.status(500).json({ message: `Internal Server Error, ${error}` });
    };

};

// User login

export const login = async (req, res) => {
    const {email, password} = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid Credentials" });

        const isValidUser = await bcrypt.compare(password, user.password);
        if (!isValidUser) return res.status(400).json({ message: "Invalid Credentials" })

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: '1hr'
        });

        res.status(200).json({ token, userId: user._id, userName: user.name, userEmail: user.email, userRole: user.role, message: "User loggedin successfuly" });

    } catch (error) {
        res.status(500).json({ message: `Internal Server Error, ${error}` });
    };

};