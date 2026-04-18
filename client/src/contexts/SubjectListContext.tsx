import {
    createContext,
    useState,
    type Dispatch,
    type ReactNode,
    type SetStateAction,
} from "react";
import type { Subject } from "../types/Subject";

export type SubjectListContextType = {
    subjects: Subject[];
    setSubjects: Dispatch<SetStateAction<Subject[]>>;
};

export const SubjectListContext = createContext<SubjectListContextType>({
    subjects: [],
    setSubjects: () => {},
});

export function SubjectListProvider(props: { children: ReactNode }) {
    const [subjects, setSubjects] = useState<Subject[]>([]);

    return (
        <>
            <SubjectListContext.Provider value={{ subjects, setSubjects }}>
                {props.children}
            </SubjectListContext.Provider>
        </>
    );
}
