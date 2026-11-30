
import { useState, useEffect } from "react";

function Tarefas() {
  const [tarefa, setTarefa] = useState("");
  const [tarefas, setTarefas] = useState([]);

  function adicionarTarefa() {
    if (tarefa.trim() === "") {
      return;
    }

    setTarefas([...tarefas, {
      id: Date.now(),
      nome: tarefa
    }]);

    setTarefa("");
  }

  function excluirTarefa(id) {
    setTarefas(tarefas.filter((item) => item.id !== id));
  }

  useEffect(() => {
    console.log("Lista de tarefas alterada:", tarefas);
  }, [tarefas]);

  return (
    <div>
      <h2>Lista de Tarefas</h2>

      <input
        type="text"
        placeholder="Digite uma tarefa"
        value={tarefa}
        onChange={(e) => setTarefa(e.target.value)}
      />

      <button onClick={adicionarTarefa}>
        Adicionar
      </button>

      <h3>Quantidade de tarefas: {tarefas.length}</h3>

      {tarefas.map((item) => (
        <div key={item.id}>
          <span>{item.nome}</span>

          <button onClick={() => excluirTarefa(item.id)}>
            Excluir
          </button>
        </div>
      ))}
    </div>
  );
}

export default Tarefas;
