import type { Request, Response } from "express";
import Result from "../models/Result.js";
import { literal, Op, UniqueConstraintError } from "sequelize";
import Subject from "../models/Subject.js";

const ResultController = {
    async createResult(req: Request<{}, {}, Result[]>, res: Response) {
        try {
            const results = req.body;
            await Result.bulkCreate(results);
            res.status(200).json({ message: "Results Uploaded Successfully" });
        } catch (error) {
            console.error(error);
            const e = error as Error;
            if (e instanceof UniqueConstraintError)
                res.status(500).json({ message: "A Result already exists" });
            res.status(500).json({ message: e.message });
        }
    },

    async getAllResult(req: Request, res: Response) {
        try {
        } catch (error) {
            console.error(error);
            const e = error as Error;
            res.status(500).json({ message: e.message });
        }
    },

    async getResultsBySymbolNo(
        req: Request<{}, {}, {}, { sym: string }>,
        res: Response,
    ) {
        try {
            const sym = Number(req.query.sym);
            if (!sym || sym === 0 || Number.isNaN(sym))
                res.status(400).json({ message: "Symbol No. not provided" });
            const results = await Result.findAll({
                where: { symbolNo: req.query.sym },
                attributes: [
                    "subjectCode",
                    [literal("`subject`.`subjectName`"), "subjectName"],
                    [literal("`subject`.`creditHour`"), "creditHour"],
                    [literal("`subject`.`semester`"), "semester"],
                    "marks",
                ],
                include: [
                    {
                        model: Subject,
                        as: "subject",
                        attributes: [],
                        on: {
                            subjectCode: {
                                [Op.col]: "Result.subjectCode",
                            },
                        },
                    },
                ],
            });
            const grouped = Object.groupBy(
                results,
                (result: Result) => result.semester,
            );
            res.status(200).json(grouped);
        } catch (error) {
            console.error(error);
            const e = error as Error;
            res.status(500).json({ message: e.message });
        }
    },

    async getResultCount(req: Request, res: Response) {
        try {
            const count = await Result.count();
            res.status(200).send(count);
        } catch (error) {
            const e = error as Error;
            console.error(error);
            res.status(500).json({ message: e.message });
        }
    },
};

export default ResultController;
