import { type Request, type Response } from "express";
import Subject from "../models/Subject.js";
import { UniqueConstraintError } from "sequelize";
import type Program from "../utils/Program.js";
import { request } from "node:http";
import Student from "../models/Student.js";
import Result from "../models/Result.js";
import type User from "../models/User.js";

const SubjectController = {
    async createSubject(req: Request<{}, {}, Subject>, res: Response) {
        try {
            await Subject.create(req.body);
            res.status(201).json({ message: "Subject Created Successfully" });
        } catch (error) {
            const e = error as Error;
            console.error(error);

            if (error instanceof UniqueConstraintError)
                res.status(405).json({
                    message: "Subject Code or Subject Name Already Exist",
                });
            res.status(500).json({ message: e.message });
        }
    },

    async getAllSubjects(req: Request, res: Response) {
        try {
            const subjects = await Subject.findAll({});
            res.status(200).json(subjects);
        } catch (error) {
            const e = error as Error;
            console.error(error);
            res.status(500).json({ message: e.message });
        }
    },

    async getSubjectsByProgramAndSemester(
        req: Request<{ program: string; semester: string }>,
        res: Response,
    ) {
        try {
            const program = req.params.program as Program;
            const semester = Number(req.params.semester);

            const subjects = await Subject.findAll({
                where: {
                    program: program,
                    semester: semester,
                },
            });
            res.status(200).json(subjects);
        } catch (error) {
            const e = error as Error;
            console.error(error);
            res.status(500).json({ message: e.message });
        }
    },

    async getSubjectCount(req: Request, res: Response) {
        try {
            const count = await Subject.count();
            res.status(200).send(count);
        } catch (error) {
            const e = error as Error;
            console.error(error);
            res.status(500).json({ message: e.message });
        }
    },
};

export default SubjectController;
