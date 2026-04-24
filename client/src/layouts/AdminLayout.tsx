import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Accordian from "../components/Accordian";
import axios from "axios";

export default function AdminLayout() {
    const navigate = useNavigate();

    const [accountIcon, setAccountIcon] = useState<string>(
        "/src/assets/admin.svg",
    );

    const [token, setToken] = useState<string>(
        localStorage.getItem("token") ?? "",
    );

    useEffect(() => {
        if (token === "") navigate("/login");
        axios
            .get("http://localhost:5000/profile", {
                headers: {
                    Authorization: token,
                },
            })
            .then(() => {})
            .catch(() => {
                localStorage.removeItem("token");
                navigate("/login");
            });
    }, []);

    return (
        <>
            <div className="w-full h-full absolute grid grid-rows-[1fr_10fr] grid-cols-[240px_1fr]">
                <header className="border col-span-2 flex items-center justify-between p-4">
                    <h4 className="text-2xl font-bold">ADMIN PANEL</h4>
                    <div className="flex text-2xl font-bold gap-2 cursor-pointer ">
                        <img
                            src={accountIcon}
                            width={48}
                            height={"100%"}
                            className="p-2 rounded-full border"
                            onError={() =>
                                setAccountIcon("/src/assets/admin.svg")
                            }
                        />
                        <div className="flex items-center">
                            <h4 className="text-xl font-bold">NAME</h4>
                        </div>
                    </div>
                </header>
                <nav className="border-t-0 border flex flex-col overflow-auto">
                    <button
                        className="flex items-center gap-3 p-3 select-none text-left font-semibold cursor-pointer  hover:bg-gray-300"
                        onClick={() => navigate("/admin")}
                    >
                        <img
                            src="/src/assets/dashboard.svg"
                            alt=""
                            className="w-8 h-8"
                        />
                        DASHBOARD
                    </button>
                    <Accordian
                        title="STUDENTS"
                        logo="/src/assets/student.svg"
                        className="text font-semibold p-3 text-left cursor-pointer hover:bg-gray-300"
                    >
                        <button
                            className="p-3 pl-8 select-none text-left bg-gray-100 cursor-pointer hover:bg-gray-200"
                            onClick={() => navigate("/admin/students")}
                        >
                            View Students
                        </button>
                        <button
                            className="p-3 pl-8 select-none text-left bg-gray-100 cursor-pointer hover:bg-gray-200"
                            onClick={() => navigate("/admin/students/add")}
                        >
                            Create Student
                        </button>
                    </Accordian>
                    <Accordian
                        title="SUBJECTS"
                        logo="/src/assets/book.svg"
                        className="text font-semibold p-3 text-left cursor-pointer hover:bg-gray-300"
                    >
                        <button
                            className="p-3 pl-8 select-none text-left bg-gray-100 cursor-pointer hover:bg-gray-200"
                            onClick={() => navigate("/admin/subjects")}
                        >
                            View Subjects
                        </button>
                        <button
                            className="p-3 pl-8 select-none text-left bg-gray-100 cursor-pointer hover:bg-gray-200"
                            onClick={() => navigate("/admin/subjects/add")}
                        >
                            Add Subject
                        </button>
                    </Accordian>
                    <Accordian
                        title="RESULTS"
                        logo="/src/assets/result.svg"
                        className="text font-semibold p-3 text-left cursor-pointer hover:bg-gray-300"
                    >
                        <button
                            className="p-3 pl-8 select-none text-left bg-gray-100 cursor-pointer hover:bg-gray-200"
                            onClick={() => navigate("/admin/result")}
                        >
                            Add Result
                        </button>
                    </Accordian>
                    <Accordian
                        title="ADMINS"
                        logo="/src/assets/admin.svg"
                        className="text font-semibold p-3 text-left hover:bg-gray-300"
                    >
                        <button className="p-3 pl-8 select-none text-left bg-gray-100 cursor-pointer hover:bg-gray-200">
                            View Admins
                        </button>
                        <button className="p-3 pl-8 select-none text-left bg-gray-100 cursor-pointer hover:bg-gray-200">
                            Add Admin
                        </button>
                    </Accordian>
                </nav>
                <Outlet />
            </div>
        </>
    );
}
