import { useContext, useState, type SubmitEvent } from "react";
import Program from "../../../types/Program";
import numberPosition from "../../../utils/NumberPosition";
import axios from "axios";
import {
    SubjectListContext,
    type SubjectListContextType,
} from "../../../contexts/SubjectListContext";
import type { Subject } from "../../../types/Subject";

export default function AdminSubject() {
    const [program, setProgram] = useState<Program | "">("");
    const [semester, setSemester] = useState<number | "">("");

    const { subjects, setSubjects } =
        useContext<SubjectListContextType>(SubjectListContext);

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        axios
            .get(`http://localhost:5000/subject/${program}/${semester}`, {
                headers: {
                    Authorization: localStorage.getItem("token"),
                },
            })
            .then((res) => {
                setSubjects(res.data);
            })
            .catch((err) => {
                alert(err.response?.data.message);
            });
    };

    return (
        <>
            <div className="flex flex-col w-full h-full px-8 py-4 gap-4 overflow-auto">
                <h1 className="text-4xl font-bold pb-2">Subjects</h1>
                <form className="flex gap-4" onSubmit={(e) => handleSubmit(e)}>
                    <select
                        className="p-3 border rounded-md cursor-pointer"
                        value={program}
                        onChange={(e) => setProgram(e.target.value as Program)}
                    >
                        <option value="">Program</option>
                        {Object.values(Program).map((item) => (
                            <option value={item}>{item}</option>
                        ))}
                    </select>
                    <select
                        className="p-3 border rounded-md cursor-pointer"
                        value={semester}
                        onChange={(e) =>
                            setSemester(
                                e.target.value === ""
                                    ? ""
                                    : Number(e.target.value),
                            )
                        }
                    >
                        <option value="">Semester</option>
                        {Array.from({ length: 8 }, (_, i) => (
                            <option value={i + 1}>
                                {i + 1}
                                {numberPosition(i + 1)}
                            </option>
                        ))}
                    </select>
                    <button
                        type="submit"
                        className="bg-black text-white p-3 rounded-md flex gap-2 cursor-pointer hover:opacity-75"
                    >
                        <div className="mask-[url('/src/assets/search.svg')] bg-white mask-contain mask-no-repeat w-6 h-6"></div>
                        SEARCH
                    </button>
                </form>
                {!subjects || subjects.length === 0 ? (
                    ""
                ) : (
                    <div className="overflow-auto border rounded-md">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-black text-white">
                                    <th>Subject Code</th>
                                    <th>Subject Name</th>
                                    <th>Credit Hrs</th>
                                    <th>Program</th>
                                    <th>Semester</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {subjects.map((subject: Subject) => (
                                    <tr className="text-center">
                                        <td>{subject.subjectCode}</td>
                                        <td>{subject.subjectName}</td>
                                        <td>{subject.creditHour}</td>
                                        <td>{subject.program}</td>
                                        <td>
                                            {subject.semester}
                                            <sup>
                                                {subject.semester === ""
                                                    ? ""
                                                    : numberPosition(
                                                          subject.semester,
                                                      )}
                                            </sup>
                                        </td>
                                        <td>
                                            <button className="p-2 bg-black rounded-md cursor-pointer hover:opacity-75">
                                                <div className="mask-[url('/src/assets/delete.svg')] mask-contain mask-no-repeat w-5 h-5 bg-white"></div>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </>
    );
}
