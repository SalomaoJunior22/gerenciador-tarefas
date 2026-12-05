
import { useState } from 'react'

function Formulario({ aoAdicionar }) {
    const [texto, setTexto] = useState('')

    function aoEnviar(evento) {
        evento.preventDefault()
        if (texto.trim() === '') return
        aoAdicionar(texto)
        setTexto('')
    }

    return (
        <form className="formulario" onSubmit={aoEnviar}>
            <input
                className="campo"
                type="text"
                placeholder="Digite uma tarefa"
                value={texto}
                onChange={(evento) => setTexto(evento.target.value)}
            />
            <button type="submit">Adicionar</button>
        </form>
    )
}

export default Formulario
