import {
    createContext,
    useState,
    type Dispatch,
    type ReactNode,
    type SetStateAction,
} from "react";
import type { Student } from "../types/Student";

export type StudentListContextType = {
    students: Student[];
    setStudents: Dispatch<SetStateAction<Student[]>>;
};

export const StudentListContext = createContext<StudentListContextType>({
    students: [],
    setStudents: () => {},
});

export function StudentListProvider(props: { children: ReactNode }) {
    const [students, setStudents] = useState<Student[]>([]);

    return (
        <StudentListContext.Provider value={{ students, setStudents }}>
            {props.children}
        </StudentListContext.Provider>
    );
}
