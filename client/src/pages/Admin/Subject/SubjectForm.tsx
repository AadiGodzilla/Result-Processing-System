import { useState, type SubmitEvent } from "react";
import Program from "../../../types/Program";
import type { Subject } from "../../../types/Subject";
import numberPosition from "../../../utils/NumberPosition";
import axios from "axios";

export default function SubjectForm() {
    const [subject, setSubject] = useState<Subject>({
        subjectCode: "",
        subjectName: "",
        creditHour: "",
        program: Program.BCA,
        semester: 1,
    });

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        axios
            .post("http://localhost:5000/subject", subject)
            .then((res) => {
                alert(res.data.message);
            })
            .catch((err) => {
                alert(err.response?.data.message);
            });
    };

    return (
        <>
            <form
                className="w-full h-full overflow-y-auto whitespace-nowrap flex flex-col gap-4 px-8 py-4"
                onSubmit={(e) => handleSubmit(e)}
            >
                <h2 className="text-4xl font-bold pb-4">Subject Form</h2>
                <div className="grid grid-cols-[130px_1fr] gap-x-8 gap-y-4 items-center">
                    <label className="font-semibold text-right">
                        Subject Code:
                    </label>
                    <input
                        type="text"
                        min={1}
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700"
                        onChange={(e) =>
                            setSubject((prev) => ({
                                ...prev,
                                subjectCode: e.target.value,
                            }))
                        }
                    />
                    <label className="font-semibold text-right">
                        Subject Name:
                    </label>
                    <input
                        type="text"
                        min={1}
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700"
                        onChange={(e) =>
                            setSubject((prev) => ({
                                ...prev,
                                subjectName: e.target.value,
                            }))
                        }
                    />
                    <label className="font-semibold text-right">
                        Credit Hour:
                    </label>
                    <input
                        type="number"
                        min={1}
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700"
                        onChange={(e) =>
                            setSubject((prev) => ({
                                ...prev,
                                creditHour:
                                    e.target.value === ""
                                        ? ""
                                        : Number(e.target.value),
                            }))
                        }
                    />
                    <label className="font-semibold text-right">Program:</label>
                    <select
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700  cursor-pointer"
                        onChange={(e) =>
                            setSubject((prev) => ({
                                ...prev,
                                program:
                                    e.target.value === ""
                                        ? ""
                                        : (e.target.value as Program),
                            }))
                        }
                    >
                        {Object.values(Program).map((item) => (
                            <option value={item}>{item}</option>
                        ))}
                    </select>
                    <label className="font-semibold text-right">
                        Semester:
                    </label>
                    <select
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700 cursor-pointer"
                        onChange={(e) =>
                            setSubject((prev) => ({
                                ...prev,
                                semester:
                                    e.target.value === ""
                                        ? ""
                                        : Number(e.target.value),
                            }))
                        }
                    >
                        {Array.from({ length: 8 }, (_, i) => (
                            <option value={i + 1}>
                                {i + 1}
                                {numberPosition(i + 1)}
                            </option>
                        ))}
                    </select>
                    <label></label>
                    <button
                        type="submit"
                        className="px-4 py-2 bg-black text-white w-fit rounded-md cursor-pointer hover:opacity-75"
                    >
                        Add Subject
                    </button>
                </div>
            </form>
        </>
    );
}
