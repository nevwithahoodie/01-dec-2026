// Importa StrictMode, che aiuta a individuare problemi durante lo sviluppo.
import { StrictMode } from 'react'
// Importa la funzione che collega React agli elementi HTML della pagina.
import { createRoot } from 'react-dom/client'
// Importa gli stili CSS applicati a tutta l'applicazione.
import './index.css'
// Importa il componente principale dell'applicazione.
import App from './App.tsx'

// Individua l'elemento HTML con id "root" e crea al suo interno la radice React.
// L'operazione "!" informa TypeScript che l'elemento esiste effettivamente.
createRoot(document.getElementById('root')!).render(
  // StrictMode attiva controlli e avvisi aggiuntivi in modalità di sviluppo.
  <StrictMode>
    {/* App contiene tutta la struttura dell'interfaccia. */}
    <App />
  </StrictMode>,
)
