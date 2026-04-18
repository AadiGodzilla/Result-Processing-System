import { createHash } from "node:crypto";

export function PasswordHasher(password: string) {
    const hash = createHash("sha256").update(password).digest("hex");
    return hash;
}

export function PasswordValidate(password: string, hash: string) {
    const newHash = createHash("sha256").update(password).digest("hex");
    return newHash === hash;
}
