import Program from "./Program";

export type Student = {
    symbolNo: number | "";
    name: string;
    semester: number | "";
    program: Program | "";
    batch: number | "";
    dob: string;
    tuid: string;
    email: string;
    fatherName: string;
    motherName: string;
    mobileNumber: number | "";
    address: string;
};

export const DefaultStudent: Student = {
    symbolNo: "",
    name: "",
    semester: 1,
    program: Program.BCA,
    batch: 2025,
    dob: "",
    tuid: "",
    email: "",
    fatherName: "",
    motherName: "",
    mobileNumber: "",
    address: "",
};
