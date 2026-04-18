import clsx from "clsx";
import { useState, type JSX, type ReactNode } from "react";

export type AccordianProps = {
    title: string;
    children: ReactNode;
    className?: string;
    logo?: string;
};

export default function Accordian(props: AccordianProps) {
    const [isOpen, setOpen] = useState<boolean>(false);

    return (
        <>
            <div className={clsx("flex flex-col")}>
                <button
                    className={clsx(
                        "flex gap-3 items-center",
                        "relative cursor-pointer",
                        isOpen ? "bg-gray-200" : "",
                        props.className,
                    )}
                    onClick={() => setOpen(!isOpen)}
                >
                    {props.logo ? (
                        <img src={props.logo} className="w-8 h-8" />
                    ) : (
                        ""
                    )}
                    {props.title}
                    <img
                        src={
                            isOpen
                                ? "/src/assets/chevron_up.svg"
                                : "/src/assets/chevron_down.svg"
                        }
                        alt=""
                        className="absolute w-4 h-4 top-[50%] transform-[translateY(-50%)] right-3"
                    />
                </button>

                <div
                    className={clsx(
                        "flex-col cursor-pointer",
                        isOpen ? "flex" : "hidden",
                    )}
                >
                    {props.children}
                </div>
            </div>
        </>
    );
}
