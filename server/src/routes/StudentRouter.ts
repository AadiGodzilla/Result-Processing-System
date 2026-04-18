import { Router } from "express";
import StudentController from "../apis/StudentController.js";
import verifyToken from "../middleware/JwtVerify.js";

const studentRouter = Router();

studentRouter.get("/student", verifyToken, StudentController.getStudentBySym);
studentRouter.post("/student", verifyToken, StudentController.createStudent);
studentRouter.get(
    "/student/:program/:batch",
    verifyToken,
    StudentController.getStudentByProgramAndBatch,
);
studentRouter.put("/student", verifyToken, StudentController.updateStundent);
studentRouter.get(
    "/student/count",
    verifyToken,
    StudentController.getStudentCount,
);

export default studentRouter;
