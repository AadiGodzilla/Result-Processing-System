import { Router } from "express";
import SubjectController from "../apis/SubjectController.js";
import verifyToken from "../middleware/JwtVerify.js";

const subjectRouter = Router();

subjectRouter.post("/subject", verifyToken, SubjectController.createSubject);
subjectRouter.get(
    "/subject/:program/:semester",
    verifyToken,
    SubjectController.getSubjectsByProgramAndSemester,
);
subjectRouter.get(
    "/subject/count",
    verifyToken,
    SubjectController.getSubjectCount,
);

export default subjectRouter;
