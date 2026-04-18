import {
    createContext,
    useState,
    type Dispatch,
    type ReactNode,
    type SetStateAction,
} from "react";
import { DefaultStudent, type Student } from "../types/Student";

export type StudentContextType = {
    student: Student;
    setStudent: Dispatch<SetStateAction<Student>>;
};

export const StudentContext = createContext<StudentContextType>({
    student: DefaultStudent,
    setStudent: () => {},
});

export function StudentProvider(props: { children: ReactNode }) {
    const [student, setStudent] = useState<Student>(DefaultStudent);

    return (
        <>
            <StudentContext.Provider value={{ student, setStudent }}>
                {props.children}
            </StudentContext.Provider>
        </>
    );
}
