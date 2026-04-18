import { literal, Op, UniqueConstraintError } from "sequelize";
import Student from "../models/Student.js";
import { type Request, type Response } from "express";
import type Program from "../utils/Program.js";
import Result from "../models/Result.js";
import Subject from "../models/Subject.js";

const StudentController = {
    async createStudent(req: Request<{}, {}, Student>, res: Response) {
        try {
            const student = req.body;
            await Student.create(student);

            res.status(201).json({ message: "Student Created Successfully" });
        } catch (error) {
            const e = error as Error;
            console.error(error);
            if (e instanceof UniqueConstraintError) {
                res.status(403).json({ message: "Student already exists" });
            }
            res.status(500).json({ message: e.message });
        }
    },

    async getStudentBySym(
        req: Request<{}, {}, {}, { sym: string }>,
        res: Response,
    ) {
        try {
            const sym = Number(req.query.sym);
            if (sym) {
                const students = await Student.findByPk(sym, {
                    include: [
                        {
                            model: Result,
                            as: "results",
                            attributes: [
                                "subjectCode",
                                [
                                    literal("`results->subject`.`subjectName`"),
                                    "subjectName",
                                ],
                                [
                                    literal("`results->subject`.`creditHour`"),
                                    "creditHour",
                                ],
                                "marks",
                            ],
                            include: [
                                {
                                    model: Subject,
                                    as: "subject",
                                    attributes: [],
                                },
                            ],
                        },
                    ],
                });
                res.status(200).json({ message: students });
            } else {
                const students = await Student.findAll({
                    include: [
                        {
                            model: Result,
                            as: "results",
                            attributes: [
                                "subjectCode",
                                [
                                    literal("`results->subject`.`subjectName`"),
                                    "subjectName",
                                ],
                                [
                                    literal("`results->subject`.`creditHour`"),
                                    "creditHour",
                                ],
                                "marks",
                            ],
                            include: [
                                {
                                    model: Subject,
                                    as: "subject",
                                    attributes: [],
                                },
                            ],
                        },
                    ],
                });
                res.status(200).json({ message: students });
            }
        } catch (error) {
            const e = error as Error;
            console.error(error);
            res.status(500).json({ message: e.message });
        }
    },

    async getStudentByProgramAndBatch(
        req: Request<{ program: string; batch: string }, {}, {}>,
        res: Response,
    ) {
        try {
            const program = req.params.program as Program;
            const batch = Number(req.params.batch);

            if (!program || !batch)
                res.status(500).json({ message: "Student not Provided" });

            const students = await Student.findAll({
                where: { program: program, batch: batch },
            });
            res.status(200).json(students);
        } catch (error) {
            const e = error as Error;
            console.error(error);
            res.status(500).json({ message: e.message });
        }
    },

    async getStudentCount(req: Request, res: Response) {
        try {
            const count = await Student.count();
            res.status(200).send(count);
        } catch (error) {
            const e = error as Error;
            console.error(error);
            res.status(500).json({ message: e.message });
        }
    },

    async updateStundent(
        req: Request<{}, {}, Student, { sym: string }>,
        res: Response,
    ) {
        try {
            const student = req.body;
            const sym = Number(req.query.sym);

            if (!sym)
                res.status(500).json({ message: "Symbol No. is required" });

            await Student.update(student, { where: { symbolNo: sym } });
            res.status(201).json({ message: "Student Updated Successfully" });
        } catch (error) {
            const e = error as Error;
            console.error(error);
            res.status(500).json({ message: e.message });
        }
    },
};

export default StudentController;
