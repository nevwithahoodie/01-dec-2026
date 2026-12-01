
import { useEffect, useState } from "react";
import type { UserModel } from "../models/User.model";
import axios from "axios";

const baseUrl = "https://jsonplaceholder.typicode.com/users";

// Simula un caricamento di 3 secondi
const wait = () => new Promise(r => {
    setTimeout(r, 3000);
});

export const UserList = () => {
    const [users, setUsers] = useState<Array<UserModel>>([]);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getUsers();
    }, []);

    async function getUsers() {
        try {
            await wait();

            const res = await axios.get<UserModel[]>(baseUrl);
            setUsers(res.data);
        }
        catch (e) {
            setError(true);
        }
        finally {
            setLoading(false);
        }
    }

    // Stato di caricamento
    if (loading) {
        return <p>Caricamento...</p>;
    }

    // Stato di errore
    if (error) {
        return <h1>Ops... c'è stato un errore</h1>;
    }

    // Visualizzazione utenti
    return (
        <ul>
            {users.map((u) => (
                <li key={u.id}>{u.username}</li>
            ))}
        </ul>
    );
};
