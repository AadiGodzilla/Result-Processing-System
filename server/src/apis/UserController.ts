import type { Request, Response } from "express";
import User from "../models/User.js";
import {
    Op,
    ValidationError,
    type BaseError,
    type SequelizeScopeError,
} from "sequelize";
import { AsyncResource } from "node:async_hooks";
import { PasswordValidate } from "../utils/Encrypt.js";
import jwt from "jsonwebtoken";
import type { CustomRequest } from "../types/Request.js";

type LoginPayload = {
    email: string;
    password: string;
};

const UserController = {
    async createAdmin(req: Request<{}, {}, User>, res: Response) {
        try {
            await User.create(req.body);
            res.status(200).json({ message: "User Created Successfully" });
        } catch (error) {
            console.error(error);
            const e = error as Error;
            if (e instanceof ValidationError)
                res.status(500).json({ message: e.errors[0]?.message });
            res.status(500).json({ message: e.message });
        }
    },

    async getAllAdmins(
        req: Request<{}, {}, {}, { email: string }>,
        res: Response,
    ) {
        try {
            let users;

            const email = req.query.email;

            if (!email || email === "")
                users = await User.findAll({
                    where: {
                        type: {
                            [Op.or]: ["ADMIN", "SUPER"],
                        },
                    },
                });
            else
                users = await User.findAll({
                    where: {
                        email: email,
                        type: {
                            [Op.or]: ["ADMIN", "SUPER"],
                        },
                    },
                });

            res.status(200).json(users);
        } catch (error) {
            console.error(error);
            const e = error as ValidationError;
            res.status(500).json({ message: e.errors[0]?.message });
        }
    },

    async getLoggedInUser(req: CustomRequest, res: Response) {
        if (!req.user)
            return res.status(403).json({ message: "User not logged in" });
        return res.status(200).json(req.user);
    },

    async userLogin(req: Request<{}, {}, LoginPayload>, res: Response) {
        try {
            const payload = req.body;

            const user = await User.findOne({
                where: { email: payload.email },
            });

            if (!user)
                return res.status(404).json({ message: "User does not exist" });

            if (!PasswordValidate(payload.password, user.passwordHash!))
                return res.status(403).json({ message: "Incorrect Password" });

            const token = jwt.sign(
                JSON.stringify(user),
                process.env.JWT_SECRET_KEY,
            );
            res.status(200).json({ token: token });
        } catch (error) {
            console.error(error);
            const e = error as Error;
            if (e instanceof ValidationError)
                res.status(500).json({ message: e.errors[0]?.message });
            else res.status(500).json({ message: e.message });
        }
    },
};

export default UserController;
