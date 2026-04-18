import { useEffect, useState, type SubmitEvent } from "react";
import type { Student } from "../types/Student";
import numberPosition from "../utils/NumberPosition";
import axios, { toFormData, type AxiosResponse } from "axios";
import type { GroupedResult, Result } from "../types/Result";
import ResultChecker from "../utils/ResultChecker";

function ResultView(props: { student: Student }) {
    const [results, setResults] = useState<GroupedResult>({});
    const [totals, setTotals] = useState<number[]>([]);

    useEffect(() => {
        axios
            .get(`http://localhost:5000/result?sym=${props.student.symbolNo}`)
            .then((res) => setResults(res.data));

        Object.entries(results).forEach(([sem, res]: [string, Result[]]) => {
            let total = 0;
            res.forEach((item) => (total += item.marks));
            total = (total / (res.length * 100)) * 4;
            setTotals((prev) => [...prev, total]);
        });
    }, [props.student]);

    return (
        <>
            <div className="flex flex-col gap-8 items-center">
                <img src="" className="w-48 h-48 border border-black" />
                <div className="flex flex-col gap-2 items-center">
                    <p>
                        <span className="font-semibold">Symbol No: </span>
                        {props.student.symbolNo}
                    </p>
                    <p>
                        <span className="font-semibold">Name: </span>
                        {props.student.name}
                    </p>
                    <p>
                        <span className="font-semibold">Semester: </span>
                        {props.student.semester}
                        <sup>
                            {props.student.semester === ""
                                ? ""
                                : numberPosition(props.student.semester)}
                        </sup>
                    </p>
                    <p>
                        <span className="font-semibold">Program: </span>
                        {props.student.program}
                    </p>
                    <p>
                        <span className="font-semibold">Batch: </span>
                        {props.student.batch}
                    </p>
                    <p>
                        <span className="font-semibold">Date of Birth: </span>
                        {props.student.dob.toString()}
                    </p>
                    <p>
                        <span className="font-semibold">
                            TU Registration ID:{" "}
                        </span>
                        {props.student.tuid}
                    </p>
                    <p>
                        <span className="font-semibold">Father's Name: </span>
                        {props.student.fatherName}
                    </p>
                    <p>
                        <span className="font-semibold">Mother's Name: </span>
                        {props.student.motherName}
                    </p>
                    <p>
                        <span className="font-semibold">Mobile Number: </span>
                        {props.student.mobileNumber}
                    </p>
                    <p>
                        <span className="font-semibold">Address: </span>
                        {props.student.address}
                    </p>
                </div>
                <div className="flex flex-col items-center gap-8">
                    <h3 className="text-3xl font-bold text-center w-full">
                        RESULT
                    </h3>
                    <div className="flex flex-col items-center gap-4 w-full">
                        {Object.entries(results).map(
                            (
                                [semester, resultList]: [string, Result[]],
                                index,
                            ) => (
                                <div className="flex flex-col gap-4 w-full">
                                    <h6 className="font-bold text-center">
                                        {semester}
                                        <sup>
                                            {numberPosition(Number(semester))}
                                        </sup>{" "}
                                        Semester
                                    </h6>
                                    <table className="border border-collapse w-full text-center">
                                        <thead>
                                            <tr className="bg-black text-white">
                                                <th className="px-8">
                                                    Subject Code
                                                </th>
                                                <th className="px-8">
                                                    Subject Name
                                                </th>
                                                <th className="px-8">
                                                    Credit Hrs
                                                </th>
                                                <th className="px-8">Marks</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {resultList.map((item: Result) => (
                                                <tr>
                                                    <td>{item.subjectCode}</td>
                                                    <td>{item.subjectName}</td>
                                                    <td>{item.creditHour}</td>
                                                    <td>{item.marks}</td>
                                                </tr>
                                            ))}
                                            <tr>
                                                <th colSpan={3}>Total</th>
                                                <th>{totals[index]}</th>
                                            </tr>
                                            <tr>
                                                <th colSpan={3}>Result</th>
                                                <th>
                                                    {ResultChecker(resultList)}
                                                </th>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            ),
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

export default function ResultPage() {
    const [sym, setSym] = useState<number>();
    const [student, setStudent] = useState<Student | null>();
    const [err, setError] = useState<string>("");

    const handleSubmit = (e: SubmitEvent) => {
        e.preventDefault();
        setError("");
        setStudent(null);
        try {
            axios
                .get(`http://localhost:5000/student?sym=${sym}`)
                .then((res: AxiosResponse) => {
                    if (res.data.message !== null) setStudent(res.data.message);
                    else setError("Student does not exist");
                });
        } catch (error) {
            console.error(error);
            alert(error);
        }
    };

    return (
        <>
            <main className="w-full flex flex-col items-center gap-8 p-16">
                <h1 className="text-5xl font-semibold">Search your Result</h1>
                <p className="text-gray-500"></p>
                <form
                    className="flex gap-4"
                    onSubmit={(e: SubmitEvent) => handleSubmit(e)}
                >
                    <input
                        type="text"
                        className="p-4 w-[320px] border rounded-xl"
                        placeholder="Enter Symbol No."
                        value={sym}
                        onChange={(e) => setSym(parseInt(e.target.value))}
                    />
                    <button className="bg-black p-4 rounded-xl cursor-pointer transition-opacity hover:opacity-75">
                        <div className="mask-[url('/src/assets/search.svg')] bg-white mask-contain mask-no-repeat w-8 h-8"></div>
                    </button>
                </form>
                <span className="text-center text-red-500">{err}</span>
                {student ? <ResultView student={student} /> : ""}
            </main>
        </>
    );
}
