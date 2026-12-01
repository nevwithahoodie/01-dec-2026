// Importiamo gli Hook di React necessari per gestire lo stato e gli effetti.
import { useState, useEffect } from "react"

// Componente che visualizza un contatore aggiornato automaticamente.
export const Counter = () => {
    // count contiene il valore corrente; setCount permette di modificarlo.
    // useState(0) imposta il valore iniziale del contatore a zero.
    const [count, setCount] = useState(0);

    // useEffect esegue il codice all'avvio del componente.
    // Le parentesi quadrate vuote indicano che l'effetto dipende da nessuna variabile
    // e viene quindi avviato una sola volta.
    useEffect(() => {
        // setInterval richiama la funzione ogni 1000 millisecondi (1 secondo).
        const id = setInterval(() => {
            // Aggiorniamo il valore usando il valore precedente, c, per evitare
            // di perdere aggiornamenti tra una ripetizione e l'altra.
            setCount(c => c + 1);
        }, 1000);

        function culo(){
            console.log('giancarloculo');
            clearInterval(id);
        }

        return culo;
    }, []);

    
    

    return (
        <>
            {/* Mostra il valore attuale del contatore dentro un titolo. */}
            <h1>{count}</h1>    
        </>
    )
}
