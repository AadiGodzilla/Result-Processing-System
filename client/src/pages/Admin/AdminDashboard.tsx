import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
    const navigate = useNavigate();

    const [studentCount, setStudentCount] = useState<number>(0);
    const [resultCount, setResultCount] = useState<number>(0);
    const [subjectCount, setSubjectCount] = useState<number>(0);

    useEffect(() => {
        axios.get("http://localhost:5000/student/count").then((res) => {
            setStudentCount(res.data);
        });
        axios.get("http://localhost:5000/result/count").then((res) => {
            setResultCount(res.data);
        });
        axios.get("http://localhost:5000/subject/count").then((res) => {
            setSubjectCount(res.data);
        });
    }, []);

    return (
        <>
            <div className="flex flex-wrap gap-4 p-8 w-full ">
                <div
                    className="flex w-fit gap-12 rounded-xl bg-black h-fit p-8 items-center cursor-pointer transition-[200ms] hover:transform-[translateY(-10px)]"
                    onClick={() => navigate("/admin/students")}
                >
                    <div className="flex flex-col gap-8">
                        <h2 className="text-4xl text-white">Student</h2>
                        <h1 className="text-5xl text-white">{studentCount}</h1>
                    </div>
                    <div className="mask-[url('/src/assets/student.svg')] mask-contain mask-no-repeat bg-white w-32 h-32"></div>
                </div>
                <div
                    className="flex w-fit gap-12 rounded-xl bg-black h-fit p-8 items-center cursor-pointer transition-[200ms] hover:transform-[translateY(-10px)]"
                    onClick={() => navigate("/admin/subjects")}
                >
                    <div className="flex flex-col gap-8">
                        <h2 className="text-4xl text-white">Subjects</h2>
                        <h1 className="text-5xl text-white">{subjectCount}</h1>
                    </div>
                    <div className="mask-[url('/src/assets/book.svg')] mask-contain mask-no-repeat bg-white w-32 h-32"></div>
                </div>
                <div
                    className="flex w-fit gap-12 rounded-xl bg-black h-fit p-8 items-center cursor-pointer transition-[200ms] hover:transform-[translateY(-10px)]"
                    onClick={() => navigate("/admin/students")}
                >
                    <div className="flex flex-col gap-8">
                        <h2 className="text-4xl text-white">Results</h2>
                        <h1 className="text-5xl text-white">{resultCount}</h1>
                    </div>
                    <div className="mask-[url('/src/assets/result.svg')] mask-contain mask-no-repeat bg-white w-32 h-32"></div>
                </div>
                <div
                    className="flex w-fit gap-12 rounded-xl bg-black h-fit p-8 items-center cursor-pointer transition-[200ms] hover:transform-[translateY(-10px)]"
                    onClick={() => navigate("/admin/students")}
                >
                    <div className="flex flex-col gap-8">
                        <h2 className="text-4xl text-white">Admins</h2>
                        <h1 className="text-5xl text-white">0</h1>
                    </div>
                    <div className="mask-[url('/src/assets/admin.svg')] mask-contain mask-no-repeat bg-white w-32 h-32"></div>
                </div>
            </div>
        </>
    );
}
