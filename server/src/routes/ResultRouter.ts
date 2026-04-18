import { Router } from "express";
import ResultController from "../apis/ResultController.js";
import verifyToken from "../middleware/JwtVerify.js";

const resultRouter = Router();

resultRouter.post("/result", verifyToken, ResultController.createResult);
resultRouter.get("/result", verifyToken, ResultController.getResultsBySymbolNo);
resultRouter.get("/result/count", verifyToken, ResultController.getResultCount);

export default resultRouter;
