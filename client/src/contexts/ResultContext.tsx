import { createContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { GroupedResult, Result } from "../types/Result";

export type ResultContextType = {
    results: GroupedResult;
    setResults: Dispatch<SetStateAction<GroupedResult>>;
};

export const ResultContext = createContext<ResultContextType>({
    results: {},
    setResults: () => {},
});

export function ResultProvider(props: { children: ReactNode }) {
    const [results, setResults] = useState<GroupedResult>({});

    return <ResultContext.Provider value={{ results, setResults }}>{props.children}</ResultContext.Provider>;
}
