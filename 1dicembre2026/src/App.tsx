// Importa lo stile globale specifico del componente App.
import { useState } from 'react';
import './App.css'
// Importa i componenti personalizzati utilizzati nella pagina.
import { Counter } from './components/Counter'
import { Titolo } from './components/Titolo'
import { UserList } from './components/UserList';

// Componente principale dell'applicazione React.
function App() {
  const[show,setShow] = useState(false);

  // Restituisce la struttura visualizzata nel browser.
  return <div>
    {/* Titolo fisso con una classe CSS personalizzata. */}
    <h1 className='ciccio'> sono nev</h1>
    {/* Visualizza il componente Titolo. */}
    <Titolo />
    {show && <Counter/>}
    <button onClick={() => setShow(!show)}>pippone</button>
    {/* Visualizza il componente Counter con il contatore animato. */}
    <Counter />
    <UserList />
  </div>
}

// Esporta App per poterlo utilizzare come componente principale in main.tsx.
export default App

const url = 'https://jsonplaceholder.typecode.com/users';