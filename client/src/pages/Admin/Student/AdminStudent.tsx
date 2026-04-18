import { useContext, useEffect, useState, type SubmitEvent } from "react";
import Program from "../../../types/Program";
import axios, { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import numberPosition from "../../../utils/NumberPosition";
import {
    StudentListContext,
    type StudentListContextType,
} from "../../../contexts/StudentListContext";
import {
    StudentContext,
    type StudentContextType,
} from "../../../contexts/StudentContext";
import { DefaultStudent } from "../../../types/Student";
import {
    ResultContext,
    type ResultContextType,
} from "../../../contexts/ResultContext";
import type { ResponseError } from "../../../types/ResponseError";

export default function AdminStudent() {
    const navigate = useNavigate();

    const [program, setProgram] = useState<Program | "">("");
    const [batch, setBatch] = useState<number | "">("");

    const { students, setStudents } =
        useContext<StudentListContextType>(StudentListContext);

    const { setStudent } = useContext<StudentContextType>(StudentContext);
    const { setResults } = useContext<ResultContextType>(ResultContext);

    useEffect(() => {
        setStudent?.(DefaultStudent);
        setResults?.([]);
    }, []);

    const handleSearch = (e: SubmitEvent) => {
        e.preventDefault();
        axios
            .get(`http://localhost:5000/student/${program}/${batch}`)
            .then((res) => {
                setStudents(res.data);
            })
            .catch((err: AxiosError) => {
                const data = err.response?.data as any;
                alert(data.message);
            });
    };

    return (
        <>
            <div className="flex flex-col w-full h-full px-8 py-4 gap-4 overflow-auto">
                <h1 className="text-4xl font-bold flex pb-4 items-center gap-4">
                    <span>Student Table</span>
                </h1>
                <div className="flex justify-between w-full">
                    <form
                        className="flex gap-4"
                        onSubmit={(e) => handleSearch(e)}
                    >
                        <select
                            className="border p-3 cursor-pointer rounded-md"
                            onChange={(e) =>
                                setProgram(e.target.value as Program)
                            }
                        >
                            <option value="">Program</option>
                            {Object.values(Program).map((item, index) => (
                                <option key={index} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                        <select
                            className="border p-3 cursor-pointer rounded-md"
                            onChange={(e) =>
                                setBatch(
                                    e.target.value === ""
                                        ? ""
                                        : Number(e.target.value),
                                )
                            }
                        >
                            <option value="">Batch</option>
                            <option value="2025">2025</option>
                            <option value="2024">2024</option>
                            <option value="2023">2023</option>
                            <option value="2022">2022</option>
                            <option value="2021">2021</option>
                            <option value="2020">2020</option>
                        </select>
                        <button className="bg-black text-white p-3 rounded-md flex items-center gap-2 cursor-pointer hover:opacity-75">
                            <div className="mask-[url('/src/assets/search.svg')] mask-contain mask-no-repeat bg-white w-6 h-6"></div>
                            SEARCH
                        </button>
                    </form>
                    <button className="flex items-center gap-2 bg-black text-white p-3 rounded-md cursor-pointer hover:opacity-75">
                        <div className="mask-[url('/src/assets/promote.svg')] bg-white mask-contain mask-no-repeat w-5 h-5"></div>
                        PROMOTE
                    </button>
                </div>
                {!students || students.length === 0 ? (
                    ""
                ) : (
                    <div className="overflow-auto rounded-md border">
                        <table className="w-full">
                            <thead>
                                <tr className="text-white bg-black">
                                    <th>Symbol No.</th>
                                    <th>Student Name</th>
                                    <th>Semester</th>
                                    <th>Program</th>
                                    <th>Batch</th>
                                    <th>Date of Birth</th>
                                    <th>TU Regd. ID</th>
                                    <th>Email Address</th>
                                    <th>Father's Name</th>
                                    <th>Mother's Name</th>
                                    <th>Mobile Number</th>
                                    <th>Address</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map((student) => (
                                    <>
                                        <tr>
                                            <td>{student.symbolNo}</td>
                                            <td>{student.name}</td>
                                            <td>
                                                {student.semester}
                                                <sup>
                                                    {numberPosition(
                                                        student.semester === ""
                                                            ? 0
                                                            : student.semester,
                                                    )}
                                                </sup>
                                            </td>
                                            <td>{student.program}</td>
                                            <td>{student.batch}</td>
                                            <td>{student.dob.toString()}</td>
                                            <td>{student.tuid}</td>
                                            <td>{student.email}</td>
                                            <td>{student.fatherName}</td>
                                            <td>{student.motherName}</td>
                                            <td>{student.mobileNumber}</td>
                                            <td>{student.address}</td>
                                            <td className="flex gap-2 border-0">
                                                <button
                                                    className="box-border p-2 bg-black rounded-md cursor-pointer hover:opacity-75"
                                                    onClick={() => {
                                                        setStudent?.(student);
                                                        axios
                                                            .get(
                                                                `http://localhost:5000/result?sym=${student.symbolNo}`,
                                                            )
                                                            .then((res) => {
                                                                setResults(
                                                                    res.data,
                                                                );
                                                            })
                                                            .catch(
                                                                (
                                                                    err: AxiosError,
                                                                ) => {
                                                                    const data =
                                                                        err
                                                                            .response
                                                                            ?.data as ResponseError;
                                                                    alert(
                                                                        data.message,
                                                                    );
                                                                },
                                                            );
                                                        navigate(
                                                            "/admin/students/result",
                                                        );
                                                    }}
                                                >
                                                    <div className="mask-[url('/src/assets/result.svg')] mask-contain mask-no-repeat bg-white w-5 h-5"></div>
                                                </button>
                                                <button
                                                    className="box-border p-2 bg-black rounded-md cursor-pointer hover:opacity-75"
                                                    onClick={() => {
                                                        setStudent?.(student);
                                                        navigate(
                                                            "/admin/students/update",
                                                        );
                                                    }}
                                                >
                                                    <div className="mask-[url('/src/assets/edit.svg')] mask-contain mask-no-repeat bg-white w-5 h-5"></div>
                                                </button>
                                                <button className="box-border p-2 bg-black rounded-md cursor-pointer hover:opacity-75">
                                                    <div className="mask-[url('/src/assets/delete.svg')] mask-contain mask-no-repeat bg-white w-5 h-5"></div>
                                                </button>
                                            </td>
                                        </tr>
                                    </>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </>
    );
}
