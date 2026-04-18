import type { Request } from "express";
import type User from "../models/User.js";

export type CustomRequest = Request & {
    user?: User;
};
