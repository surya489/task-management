import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
    const token = req.header.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token, unauthorized" });
    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ message: "", error: error.message })
    }
};

export const adminMiddleware = (req, res, next) => {
    if (req.user.role !== "admin") return res.status(401).json({ message: "Access Denied" });
    next();
};