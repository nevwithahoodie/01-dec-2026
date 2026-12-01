// Importa lo stile globale specifico del componente App.
import './App.css'
// Importa i componenti personalizzati utilizzati nella pagina.
import { Counter } from './components/Counter'
import { Titolo } from './components/Titolo'

// Componente principale dell'applicazione React.
function App() {

  // Restituisce la struttura visualizzata nel browser.
  return <div>
    {/* Titolo fisso con una classe CSS personalizzata. */}
    <h1 className='ciccio'> sono nev</h1>
    {/* Visualizza il componente Titolo. */}
    <Titolo />
    {/* Visualizza il componente Counter con il contatore animato. */}
    <Counter />
  </div>
}

// Esporta App per poterlo utilizzare come componente principale in main.tsx.
export default App
