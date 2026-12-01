// Importa gli stili definiti nel modulo CSS associato a questo componente.
import style from './Titolo.module.css';

// Componente che mostra un semplice titolo.
export const Titolo = () => {
    return (
        <h1 className={style.ciccio} > ciao </h1>
    )
}