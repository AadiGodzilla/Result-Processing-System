import type { Result } from "../types/Result";

export default function ResultChecker(results: Result[]) {
    let status: "PASS" | "FAIL" = "PASS";

    results.forEach((result) => {
        if (result.marks < 40) {
            status = "FAIL";
        }
    });

    return status;
}
