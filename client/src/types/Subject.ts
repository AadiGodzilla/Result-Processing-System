import type Program from "./Program";

export type Subject = {
    subjectCode: string;
    subjectName: string;
    creditHour: number | "";
    program: Program | "";
    semester: number | "";
};
