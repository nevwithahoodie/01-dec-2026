import { useEffect, useState } from "react";
import type { UserModel } from "../models/User.model";
import axios from "axios";

const baseUrl = "https://jsonplaceholder.typicode.com/users";

const wait = () => new Promise(r => {
    setTimeout(r,3000);
})

export const UserList = () => {
    const [users, setUsers] = useState<Array<UserModel>>([]);
    const[error,setError] = useState(false);

    useEffect(() => {
        /*fetch(baseUrl)
            .then((res) => res.json())
            .then((data: UserModel[]) => setUsers(data))
            .catch((error) => console.error("Errore nel recupero degli utenti:", error));
            */
           getUsers();
    }, []);

    async function getUsers(){
        try{
            await wait();
            const res = await axios.get<UserModel[]>(baseUrl);
            setUsers(res.data);
        }
        catch(e){
            setError(true);
        }
    }

    if(error){
        return<h1>ops.. c'è stato un errore</h1>
    }

    return (
        <ul>
            {users.map((u) => (
                <li key={u.id}>{u.username}</li>
            ))}
        </ul>
    );
};