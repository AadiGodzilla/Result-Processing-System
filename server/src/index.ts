import "./config/Dotenv.js";
import express, { type Express } from "express";
import bodyParser from "body-parser";
import { connectDB } from "./config/Database.js";
import studentRouter from "./routes/StudentRouter.js";
import cors from "cors";
import subjectRouter from "./routes/SubjectRouter.js";
import Result from "./models/Result.js";
import Student from "./models/Student.js";
import Subject from "./models/Subject.js";
import resultRouter from "./routes/ResultRouter.js";
import "./models/User.js";
import userRouter from "./routes/UserRouter.js";
import User, { UserStatus } from "./models/User.js";

const app: Express = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

Student.hasMany(Result, {
    foreignKey: "symbolNo",
    as: "results",
});

Result.belongsTo(Student, {
    foreignKey: "symbolNo",
    as: "student",
});

Result.belongsTo(Subject, {
    foreignKey: "subjectCode",
    as: "subject",
});

Subject.hasMany(Result, {
    foreignKey: "subjectCode",
    as: "results",
});

connectDB();

if (
    (await User.count()) === 0 ||
    !(await User.findOne({ where: { type: UserStatus.SUPER } }))
) {
    await User.create({
        fullname: "Admin",
        email: "admin@admin.com",
        passwordPlain: "admin@123",
        type: UserStatus.SUPER,
    });
}

app.use(studentRouter);
app.use(subjectRouter);
app.use(resultRouter);
app.use(userRouter);

app.listen(process.env.PORT, () => {
    console.log(`Server Started on http://localhost:${process.env.PORT}`);
});
