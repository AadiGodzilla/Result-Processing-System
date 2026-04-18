import {
    createContext,
    useState,
    type Dispatch,
    type ReactNode,
    type SetStateAction,
} from "react";
import { UserStatus, type User } from "../types/User";

export type UserContextType = {
    user: User;
    setUser: Dispatch<SetStateAction<User>>;
};

export const UserContext = createContext<UserContextType>({
    user: {
        email: "",
        fullname: "",
        type: UserStatus.SUPER,
    },
    setUser: () => {},
});

export function UserProvider(props: { children: ReactNode }) {
    const [user, setUser] = useState<User>({
        email: "",
        fullname: "",
        type: UserStatus.SUPER,
    });

    return (
        <>
            <UserContext.Provider value={{ user, setUser }}>
                {props.children}
            </UserContext.Provider>
        </>
    );
}
