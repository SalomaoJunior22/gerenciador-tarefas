
function Lista({ tarefas }) {
    if (tarefas.length === 0) {
        return <p className="lista-vazia">Nenhuma tarefa por enquanto.</p>
    }

    return (
        <ul className="lista">
            {tarefas.map((tarefa) => (
                <li className="item" key={tarefa.id}>{tarefa.texto}</li>
            ))}
        </ul>
    )
}

export default Lista
