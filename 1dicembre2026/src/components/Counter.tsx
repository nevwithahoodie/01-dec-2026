import {useState,useEffect} from "react"

export const Counter = () => {
    const [count, setCount] = useState(0);

    const startCount = () => {
        setInterval(() => {
            setCount(c=> c+1);
        }, 1000);
    }

    useEffect(() =>{
        startCount();
    },[]);

    return (
        <>
            <h1>{count}</h1>    
        </>
    )
}
