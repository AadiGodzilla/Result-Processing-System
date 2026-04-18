import { useNavigate } from "react-router-dom";

export default function HomePage() {
    const navigate = useNavigate();
    return (
        <>
            <div className="w-full h-full flex flex-col items-center justify-center gap-12">
                <h1 className="text-center text-5xl pt-32 font-semibold ">
                    Welcome to Result Processing System
                </h1>
                <p className="w-[50%] text-xl text-center text-gray-500">
                    To view your result go to the results page by clicking the
                    button below.
                </p>
                <button
                    className="text-xl px-8 py-4 rounded-full bg-black text-white flex gap-4 cursor-pointer transition-opacity hover:opacity-75"
                    onClick={() => navigate("/result")}
                >
                    <div className="mask-[url('/src/assets/search.svg')] bg-white mask-contain w-8 h-8"></div>
                    Check Result
                </button>
            </div>
        </>
    );
}
