import { useContext, useEffect, useState, type SubmitEvent } from "react";
import Program from "../../../types/Program";
import {
    StudentContext,
    type StudentContextType,
} from "../../../contexts/StudentContext";
import numberPosition from "../../../utils/NumberPosition";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { DefaultStudent } from "../../../types/Student";

export default function StudentUpdateForm() {
    const navigate = useNavigate();

    const { student, setStudent } =
        useContext<StudentContextType>(StudentContext);

    const [preview, setPreview] = useState<string>("");
    const [sym, setSym] = useState<number | "">();

    useEffect(() => {
        if (
            student &&
            JSON.stringify(student) === JSON.stringify(DefaultStudent)
        )
            navigate("/admin/students");
        setSym(student?.symbolNo);
    }, []);

    useEffect(() => {});

    const handleSubmit = (e: SubmitEvent) => {
        e.preventDefault();
        console.log(sym);
        axios
            .put(`http://localhost:5000/student?sym=${sym}`, student)
            .then((res) => {
                alert(res.data.message);
                navigate("/admin/students");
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
                <h2 className="text-4xl font-bold pb-4">Update Student From</h2>
                <div className="grid grid-cols-[130px_1fr] gap-x-8 gap-y-4 items-center">
                    <label className="font-semibold text-right">
                        Symbol No:
                    </label>
                    <input
                        type="number"
                        min={1}
                        value={student?.symbolNo}
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700"
                        onChange={(e) => {
                            setStudent?.((prev) => ({
                                ...prev,
                                symbolNo:
                                    e.target.value === ""
                                        ? ""
                                        : Number(e.target.value),
                            }));
                        }}
                    />
                    <label className="font-semibold text-right">
                        Student's Name:
                    </label>
                    <input
                        type="text"
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700"
                        value={student?.name}
                        onChange={(e) =>
                            setStudent?.((prev) => ({
                                ...prev,
                                name: e.target.value,
                            }))
                        }
                    />
                    <label className="font-semibold text-right">
                        Semester:
                    </label>
                    <select
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700"
                        value={student?.semester}
                        onChange={(e) =>
                            setStudent?.((prev) => ({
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
                    <label className="font-semibold text-right">Program:</label>
                    <select
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700"
                        value={student?.program}
                        onChange={(e) =>
                            setStudent?.((prev) => ({
                                ...prev,
                                program: (e.target.value as Program) ?? "",
                            }))
                        }
                    >
                        {Object.values(Program).map((item) => (
                            <option value={item}>{item}</option>
                        ))}
                    </select>
                    <label className="font-semibold text-right">Batch:</label>
                    <select
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700"
                        value={student?.batch}
                        onChange={(e) =>
                            setStudent?.((prev) => ({
                                ...prev,
                                batch:
                                    e.target.value === ""
                                        ? ""
                                        : Number(e.target.value),
                            }))
                        }
                    >
                        {Array.from({ length: 6 }, (_, i) => (
                            <option value={2025 - i}>{2025 - i}</option>
                        ))}
                    </select>
                    <label className="font-semibold text-right">
                        Date of Birth:
                    </label>
                    <input
                        type="date"
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700"
                        value={student?.dob.toString()}
                        onChange={(e) =>
                            setStudent?.((prev) => ({
                                ...prev,
                                dob: e.target.value,
                            }))
                        }
                    />
                    <label className="font-semibold text-right">
                        TU Registration ID:
                    </label>
                    <input
                        type="text"
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700"
                        value={student?.tuid}
                        onChange={(e) =>
                            setStudent?.((prev) => ({
                                ...prev,
                                tuid: e.target.value,
                            }))
                        }
                    />
                    <label className="font-semibold text-right">
                        Email Address:
                    </label>
                    <input
                        type="email"
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700"
                        value={student?.email}
                        onChange={(e) =>
                            setStudent?.((prev) => ({
                                ...prev,
                                email: e.target.value,
                            }))
                        }
                    />
                    <label className="font-semibold text-right">
                        Father's Name:
                    </label>
                    <input
                        type="text"
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700"
                        value={student?.fatherName}
                        onChange={(e) =>
                            setStudent?.((prev) => ({
                                ...prev,
                                fatherName: e.target.value,
                            }))
                        }
                    />
                    <label className="font-semibold text-right">
                        Mother's Name:
                    </label>
                    <input
                        type="text"
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700"
                        value={student?.motherName}
                        onChange={(e) =>
                            setStudent?.((prev) => ({
                                ...prev,
                                motherName: e.target.value,
                            }))
                        }
                    />
                    <label className="font-semibold text-right">
                        Mobile Number:
                    </label>
                    <input
                        type="number"
                        min={1000000000}
                        max={9999999999}
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700"
                        value={student?.mobileNumber}
                        onChange={(e) =>
                            setStudent?.((prev) => ({
                                ...prev,
                                mobileNumber:
                                    e.target.value === ""
                                        ? ""
                                        : Number(e.target.value),
                            }))
                        }
                    />
                    <label className="font-semibold text-right">Address:</label>
                    <input
                        type="text"
                        className="border border-gray-500 px-2 py-1 w-full text-gray-700"
                        value={student?.address}
                        onChange={(e) =>
                            setStudent?.((prev) => ({
                                ...prev,
                                address: e.target.value,
                            }))
                        }
                    />
                    <label className="font-semibold text-right">Photo:</label>
                    <div className="flex flex-col gap-2">
                        <img
                            src={preview}
                            className="w-48 h-48 border border-gray-500"
                        ></img>
                        <input
                            type="file"
                            className="file:bg-black file:text-white file:px-4 file:py-2 border file:cursor-pointer"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                const url = URL.createObjectURL(file);
                                setPreview(url);
                            }}
                        />
                    </div>
                    <label></label>
                    <button
                        type="submit"
                        className="px-4 py-2 bg-black text-white w-fit rounded-md cursor-pointer hover:opacity-75"
                    >
                        Update Student
                    </button>
                </div>
            </form>
        </>
    );
}
