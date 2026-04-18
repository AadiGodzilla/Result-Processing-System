export type Result = {
    id: number;
    subjectCode: string;
    semester: number;
    subjectName: string;
    creditHour: number;
    marks: number;
};

export type PayloadResult = {
    subjectCode: string;
    marks: number | "";
    symbolNo: number | "";
};

export type GroupedResult = {
    [semester: number]: Result[];
};
