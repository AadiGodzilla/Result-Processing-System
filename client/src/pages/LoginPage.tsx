import axios, { AxiosError } from "axios";
import { useContext, useEffect, useState, type SubmitEvent } from "react";
import type { ResponseError } from "../types/ResponseError";
import { useNavigate } from "react-router-dom";
import { UserContext, type UserContextType } from "../contexts/UserContext";

export default function LoginPage() {
    const navigate = useNavigate();

    const [visible, setVisible] = useState<boolean>(false);

    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const { user, setUser } = useContext<UserContextType>(UserContext);

    const [token, setToken] = useState<string>(
        localStorage.getItem("token") ?? "",
    );

    useEffect(() => {
        if (token !== "") navigate("/");
        axios
            .get("http://localhost:5000/profile", {
                headers: {
                    Authorization: token,
                },
            })
            .then(() => navigate("/"));
    }, []);

    const handleSubmit = (e: SubmitEvent) => {
        e.preventDefault();

        if (email === "" || password === "") {
            alert("All fields are required");
            return;
        }

        axios
            .post("http://localhost:5000/login", {
                email: email,
                password: password,
            })
            .then((res) => {
                localStorage.setItem("token", res.data.token);
                axios
                    .get("http://localhost:5000/user/profile", {
                        headers: {
                            Authorization: localStorage.getItem("token"),
                        },
                    })
                    .then((res) => {
                        setUser(res.data);
                    });
                alert("Login Successful");
                navigate("/");
            })
            .catch((err: AxiosError) => {
                const data = err.response?.data as ResponseError;
                alert(data.message);
            });
    };

    return (
        <>
            <main className="w-full h-full absolute flex justify-center items-center">
                <form
                    className="w-fit shadow-md shadow-gray-500 bg-white rounded-xl p-8 flex flex-col items-center gap-4"
                    onSubmit={(e) => handleSubmit(e)}
                >
                    <h1 className="text-4xl text-center font-semibold">
                        Sign In
                    </h1>
                    <div className="flex flex-col">
                        <label className="py-2">E-mail Address</label>
                        <input
                            type="email"
                            className="w-[320px] px-2 border py-1 rounded-md"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="py-2">Password</label>
                        <div className="relative w-[320px]">
                            <input
                                type={visible ? "text" : "password"}
                                className="w-[320px] px-2 py-1 border rounded-md"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <div
                                onClick={() => setVisible(!visible)}
                                className="absolute right-2 top-[50%] transform-[translateY(-50%)] cursor-pointer mask-[url('/src/assets/eye.svg')] bg-gray-500 mask-contain mask-no-repeat w-6 h-6"
                            ></div>
                        </div>
                    </div>
                    <button className="w-full bg-green-500 p-2 font-semibold text-white cursor-pointer transition-200 hover:bg-green-500/75">
                        LOGIN
                    </button>
                </form>
            </main>
        </>
    );
}
