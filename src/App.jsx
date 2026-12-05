
import { useState, useEffect } from 'react'
import Formulario from './components/Formulario'
import Lista from './components/Lista'
import './App.css'

function App() {
  const [tarefas, setTarefas] = useState([])
  const [segundos, setSegundos] = useState(0)
  useEffect(() => {
    const palavra = tarefas.length === 1 ? 'tarefa pendente' : 'tarefas pendentes'
    document.title = `${tarefas.length} ${palavra}`
  }, [tarefas])

  useEffect(() => {
    const idDoTimer = setInterval(() => {
      setSegundos((segundosAtuais) => segundosAtuais + 1)
    }, 1000)

    return () => clearInterval(idDoTimer)
  }, [])

  function adicionarTarefa(texto) {
    const novaTarefa = { id: Date.now(), texto: texto }
    setTarefas([...tarefas, novaTarefa])
  }

  return (
    <div className="pagina">
      <div className="cartao">
        <h1 className="titulo">Gerenciador de Tarefas</h1>
        <Formulario aoAdicionar={adicionarTarefa} />
        <Lista tarefas={tarefas} />
        <div className="rodape">
          <p className="indicador">Total de tarefas: <strong>{tarefas.length}</strong></p>
          <p className="indicador">Tempo na página: <strong>{segundos}s</strong></p>
        </div>
      </div>
    </div>
  )
}

export default App
