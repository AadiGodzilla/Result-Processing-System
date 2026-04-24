import axios from "axios";
import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

export default function MainLayout() {
    const navigate = useNavigate();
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
            <main>
                <header className="w-full flex bg-white shadow-md shadow-gray-400 justify-between items-center p-4">
                    <div className="flex items-center gap-4 w-full">
                        <div className="mask-[url('src/assets/college.svg')] bg-black mask-no-repeat mask-contain w-12 h-12"></div>
                        <h4 className="text-xl text-black font-bold">
                            RESULT PROCESSING SYSTEM
                        </h4>
                    </div>
                    <nav className="w-full justify-end items-center flex gap-8">
                        <button
                            className="font-semibold transition-200 cursor-pointer hover:text-gray-500"
                            onClick={() => navigate("/")}
                        >
                            HOME
                        </button>
                        <button
                            className="font-semibold transition-200 cursor-pointer hover:text-gray-500"
                            onClick={() => navigate("/result")}
                        >
                            CHECK RESULT
                        </button>
                        <button
                            className="font-semibold transition-200 cursor-pointer hover:text-gray-500"
                            onClick={() => navigate("#contact")}
                        >
                            CONTACT US
                        </button>
                        <button
                            className="font-semibold transition-200 cursor-pointer hover:text-gray-500"
                            onClick={() => navigate("/admin")}
                        >
                            ADMIN
                        </button>
                    </nav>
                </header>
                <Outlet />
            </main>
        </>
    );
}
