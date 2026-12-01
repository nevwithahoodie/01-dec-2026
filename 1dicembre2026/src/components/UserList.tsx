import { useEffect, useState } from "react";
import type { UserModel } from "../models/User.model";

const baseUrl = "https://jsonplaceholder.typicode.com/users";

export const UserList = () => {
    const [users, setUsers] = useState<Array<UserModel>>([]);

    useEffect(() => {
        fetch(baseUrl)
            .then((res) => res.json())
            .then((data: UserModel[]) => setUsers(data))
            .catch((error) => console.error("Errore nel recupero degli utenti:", error));
    }, []);

    return (
        <ul>
            {users.map((u) => (
                <li key={u.id}>{u.username}</li>
            ))}
        </ul>
    );
};