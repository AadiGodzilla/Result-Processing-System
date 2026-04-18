export enum UserStatus {
    SUPER = "SUPER",
    ADMIN = "ADMIN",
    STUDENT = "STUDENT",
}

export type User = {
    id?: number;
    email: string;
    fullname: string;
    passwordHash?: string;
    type: UserStatus;
};
