
function ExemploContador({ contador, setContador }) {
    return (
        <div>
            <p>Contador dentro do filho: {contador}</p>
            <button onClick={() => setContador(contador + 1)}>Somar 1</button>
        </div>
    )
}

export default ExemploContador
