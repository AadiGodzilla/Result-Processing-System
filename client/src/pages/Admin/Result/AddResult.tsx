import { useEffect, useState, type SubmitEvent } from "react";
import type { Student } from "../../../types/Student";
import Program from "../../../types/Program";
import axios, { AxiosError } from "axios";
import type { ResponseError } from "../../../types/ResponseError";
import numberPosition from "../../../utils/NumberPosition";
import type { Subject } from "../../../types/Subject";

type TableResult = {
    symbolNo: number | "";
    studentName: string;
    program: Program | "";
    semester: number | "";
    subjectCode: string;
    subjectName: string;
    mark: number | "";
};

export default function AddResultForm() {
    const [program, setProgram] = useState<Program>(Program.BCA);
    const [batch, setBatch] = useState<number>(2025);
    const [symbolNo, setSymbolNo] = useState<number | "">("");

    const [students, setStudents] = useState<Student[]>([]);
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [semester, setSemester] = useState<number>(1);

    const [subjectCode, setSubjectCode] = useState<string>("");
    const [marks, setMarks] = useState<number | "">("");

    const [results, setResults] = useState<TableResult[]>([]);

    useEffect(() => {
        axios
            .get(`http://localhost:5000/student/${program}/${batch}`)
            .then((res) => {
                setStudents(res.data);
                if (res.data.length === 0) setSymbolNo("");
                else setSymbolNo(res.data[0].symbolNo);
            })
            .catch((err: AxiosError) => {
                const data = err.response?.data as ResponseError;
                alert(data.message);
            });

        axios
            .get(`http://localhost:5000/subject/${program}/${semester}`)
            .then((res) => {
                setSubjects(res.data);
                res.data.length !== 0
                    ? setSubjectCode(res.data[0].subjectCode)
                    : setSubjectCode("");
            })
            .catch((err: AxiosError) => {
                const data = err.response?.data as ResponseError;
                alert(data.message);
            });
    }, []);

    useEffect(() => {
        axios
            .get(`http://localhost:5000/student/${program}/${batch}`)
            .then((res) => {
                setStudents(res.data);
                if (res.data.length === 0) setSymbolNo("");
                else setSymbolNo(res.data[0].symbolNo);
            })
            .catch((err: AxiosError) => {
                const data = err.response?.data as ResponseError;
                alert(data.message);
            });
    }, [program, batch]);

    useEffect(() => {
        axios
            .get(`http://localhost:5000/subject/${program}/${semester}`)
            .then((res) => {
                setSubjects(res.data);
                res.data.length !== 0
                    ? setSubjectCode(res.data[0].subjectCode)
                    : setSubjectCode("");
            })
            .catch((err: AxiosError) => {
                const data = err.response?.data as ResponseError;
                alert(data.message);
            });
    }, [program, semester]);

    const handleSubmit = (e: SubmitEvent) => {
        e.preventDefault();
        if (symbolNo === "" || subjectCode === "" || marks === "") {
            alert("All fields must be filled");
            return;
        }

        if (Number(marks) < 0 || Number(marks) > 100) {
            alert("Marks must be within the range of 0 - 100");
            return;
        }
        const item: TableResult = {
            symbolNo: symbolNo,
            studentName: students.find(
                (student) => student.symbolNo === symbolNo,
            )!.name,
            program: program,
            semester: semester,
            subjectCode: subjectCode,
            subjectName: subjects.find(
                (subject) => subject.subjectCode === subjectCode,
            )!.subjectName,
            mark: marks,
        };
        setResults((prev) => [...prev, item]);
    };

    const handleSaveClick = () => {
        if (results.length === 0) {
            alert("Cannot save empty fields");
            return;
        }

        const payload = results.map(({ symbolNo, subjectCode, mark }) => ({
            symbolNo,
            subjectCode,
            marks: mark,
        }));
        axios
            .post("http://localhost:5000/result/", payload)
            .then(() => {
                alert("Result Saved Successfully");
            })
            .catch((err: AxiosError) => {
                const data = err.response?.data as ResponseError;
                alert(data.message);
            });
    };

    return (
        <>
            <div className="w-full h-full overflow-y-auto whitespace-nowrap flex flex-col gap-8 px-8 py-4">
                <div className="w-full flex justify-between items-center">
                    <h1 className="text-4xl font-semibold">Add Result</h1>
                    <button
                        className="bg-black text-white px-4 py-4 flex items-center gap-2 rounded-md cursor-pointer hover:opacity-75"
                        onClick={handleSaveClick}
                    >
                        <div className="mask-[url('/src/assets/promote.svg')] bg-white w-5 h-5 mask-contain"></div>
                        SAVE
                    </button>
                </div>
                <div className="w-full rounded-md border text-center whitespace-nowrap">
                    <table className="w-full">
                        <thead className="bg-black text-white">
                            <tr>
                                <th>Symbol No.</th>
                                <th>Student Name</th>
                                <th>Program</th>
                                <th>Semester</th>
                                <th>Subject Code</th>
                                <th>Subject Name</th>
                                <th>Mark</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {results.map(
                                (result: TableResult, index: number) => (
                                    <tr>
                                        <td>{result.symbolNo}</td>
                                        <td>{result.studentName}</td>
                                        <td>{result.program}</td>
                                        <td>
                                            {result.semester}
                                            <sup>
                                                {numberPosition(
                                                    Number(result.semester),
                                                )}
                                            </sup>
                                        </td>
                                        <td>{result.subjectCode}</td>
                                        <td>{result.subjectName}</td>
                                        <td>{result.mark}</td>
                                        <td>
                                            <button
                                                className="bg-black p-1.5 rounded-md hover:opacity-75 cursor-pointer"
                                                onClick={() =>
                                                    setResults(
                                                        results.filter(
                                                            (_, i) =>
                                                                i !== index,
                                                        ),
                                                    )
                                                }
                                            >
                                                <div className="mask-[url('/src/assets/delete.svg')] bg-white mask-contain mask-no-repeat w-5 h-5"></div>
                                            </button>
                                        </td>
                                    </tr>
                                ),
                            )}
                        </tbody>
                    </table>
                </div>
                <form
                    className="grid grid-cols-[130px_1fr] gap-x-8 gap-y-4 items-center"
                    onSubmit={(e) => handleSubmit(e)}
                >
                    <label className="font-semibold text-right">
                        Program:{" "}
                    </label>
                    <select
                        className="border px-2 py-1"
                        value={program}
                        onChange={(e) => {
                            setProgram(e.target.value as Program);
                        }}
                    >
                        {Object.values(Program).map((item) => (
                            <option value={item}>{item}</option>
                        ))}
                    </select>
                    <label className="font-semibold text-right">Batch: </label>
                    <select
                        className="border px-2 py-1"
                        onChange={(e) => {
                            setBatch(Number(e.target.value));
                        }}
                    >
                        {Array.from({ length: 5 }, (_, i) => (
                            <option value={2025 - i}>{2025 - i}</option>
                        ))}
                    </select>
                    <label className="font-semibold text-right">
                        Student's Name:
                    </label>
                    <select
                        className="border px-2 py-1 disabled:opacity-75 disabled:border-gray-500"
                        onChange={(e) => setSymbolNo(Number(e.target.value))}
                    >
                        {students.map((student: Student) => (
                            <option value={student.symbolNo}>
                                {student.name} ({student.symbolNo})
                            </option>
                        ))}
                    </select>
                    <label className="font-semibold text-right">
                        Semester:{" "}
                    </label>
                    <select
                        value={semester}
                        onChange={(e) => setSemester(Number(e.target.value))}
                        className="border px-2 py-1 disabled:opacity-75 disabled:border-gray-500"
                    >
                        {Array.from({ length: 8 }, (_, i) => (
                            <option value={i + 1}>
                                {i + 1}
                                <sup>{numberPosition(i + 1)}</sup>
                            </option>
                        ))}
                    </select>
                    <label className="font-semibold text-right">
                        Subject Code:{" "}
                    </label>
                    <select
                        className="border px-2 py-1 disabled:border-gray-500 disabled:opacity-75"
                        value={subjectCode}
                        onChange={(e) => setSubjectCode(e.target.value)}
                    >
                        {subjects.map((subject) => (
                            <option value={subject.subjectCode}>
                                {subject.subjectName} ({subject.subjectCode})
                            </option>
                        ))}
                    </select>
                    <label className="font-semibold text-right">Mark: </label>
                    <input
                        type="number"
                        className="border px-2 py-1 disabled:opacity-75 disabled:border-gray-500"
                        value={marks}
                        onChange={(e) => setMarks(Number(e.target.value) || "")}
                    />
                    <label className="font-semibold text-right"></label>
                    <button
                        type="submit"
                        className="bg-black text-white px-4 py-3 w-fit cursor-pointer hover:opacity-75 disabled:opacity-50 disabled:cursor-auto rounded-md"
                    >
                        ADD RESULT
                    </button>
                </form>
            </div>
        </>
    );
}
