import { useContext, useEffect, useState } from "react";
import {
    StudentContext,
    type StudentContextType,
} from "../../../contexts/StudentContext";
import { useNavigate } from "react-router-dom";
import { DefaultStudent } from "../../../types/Student";
import {
    ResultContext,
    type ResultContextType,
} from "../../../contexts/ResultContext";
import type { Result } from "../../../types/Result";
import numberPosition from "../../../utils/NumberPosition";
import ResultChecker from "../../../utils/ResultChecker";

export default function StudentResult() {
    const navigate = useNavigate();
    const { student } = useContext<StudentContextType>(StudentContext);
    const { results } = useContext<ResultContextType>(ResultContext);

    const [isDeleted, setDeleted] = useState<boolean>();

    const [totals, setTotals] = useState<number[]>([]);

    useEffect(() => {
        if (
            student &&
            JSON.stringify(student) === JSON.stringify(DefaultStudent)
        )
            navigate("/admin/students");

        Object.entries(results).forEach(([sem, res]: [string, Result[]]) => {
            let total = 0;
            res.forEach((item) => (total += item.marks));
            total = (total / (res.length * 100)) * 4;
            setTotals((prev) => [...prev, total]);
        });
    }, [results]);

    return (
        <>
            <div className="flex flex-col w-full h-full px-8 py-4 gap-4 overflow-auto">
                <h4 className="text-xl font-bold">
                    Symbol No.:{" "}
                    <span className="font-normal">{student.symbolNo}</span>{" "}
                </h4>
                <h4 className="text-xl font-bold">
                    Student Name:{" "}
                    <span className="font-normal">{student.name}</span>{" "}
                </h4>
                <h1 className="text-4xl font-bold pb-2">Result</h1>
                {Object.entries(results).map(([key, value], index) => (
                    <div className="flex flex-col w-full gap-4">
                        <h4 className="text-xl font-bold">
                            {key}
                            <sup>{numberPosition(Number(key))}</sup> Semester
                        </h4>
                        <div className="w-full overflow-auto rounded-md border text-center">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-black text-bold text-white">
                                        <th>Subject Code</th>
                                        <th>Subejct Name</th>
                                        <th>Credit Hrs</th>
                                        <th>Mark</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {value.map((item: Result) => (
                                        <tr>
                                            <td>{item.subjectCode}</td>
                                            <td>{item.subjectName}</td>
                                            <td>{item.creditHour}</td>
                                            <td>{item.marks}</td>
                                        </tr>
                                    ))}
                                    <tr>
                                        <th colSpan={3}>Total GPA</th>
                                        <th>{totals[index]}</th>
                                    </tr>
                                    <tr>
                                        <th colSpan={3}>Result</th>
                                        <th>{ResultChecker(value)}</th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
