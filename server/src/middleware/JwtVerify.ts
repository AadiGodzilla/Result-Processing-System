import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { CustomRequest } from "../types/Request.js";
import type User from "../models/User.js";

export default function verifyToken(
    req: CustomRequest,
    res: Response,
    next: NextFunction,
) {
    const token = req.headers.authorization ?? "";

    if (!token || token === "")
        return res.status(500).json({ message: "Token is missing" });

    jwt.verify(token, process.env.JWT_SECRET_KEY, (err, user) => {
        if (err)
            return res
                .status(500)
                .json({ message: "Invalid or expired token" });

        req.user = user as User;
        next();
    });
}
