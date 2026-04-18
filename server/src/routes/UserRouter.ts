import { Router } from "express";
import UserController from "../apis/UserController.js";
import verifyToken from "../middleware/JwtVerify.js";

const userRouter = Router();

userRouter.post("/admin", verifyToken, UserController.createAdmin);
userRouter.get("/admin", verifyToken, UserController.getAllAdmins);
userRouter.get("/profile", verifyToken, UserController.getLoggedInUser);
userRouter.post("/login", UserController.userLogin);

export default userRouter;
