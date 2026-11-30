
import { useState, useEffect } from "react";

function Jogos() {
  const [jogos, setJogos] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  const [carregando, setCarregando] = useState(true);

  const listaJogos = [
    { id: 1, nome: "Aventura Mágica", categoria: "Aventura" },
    { id: 2, nome: "Corrida Radical", categoria: "Corrida" },
    { id: 3, nome: "Reino Perdido", categoria: "RPG" },
    { id: 4, nome: "Batalha Espacial", categoria: "Ação" },
    { id: 5, nome: "Fazenda Feliz", categoria: "Simulação" }
  ];

  useEffect(() => {
    const tempo = setTimeout(() => {
      setJogos(listaJogos);
      setCarregando(false);
    }, 3000);

    return () => clearTimeout(tempo);
  }, []);

  const jogosFiltrados = jogos.filter((jogo) =>
    jogo.nome.toLowerCase().includes(pesquisa.toLowerCase())
  );

  return (
    <div>
      <h2>Catálogo de Jogos</h2>

      <input
        type="text"
        placeholder="Pesquisar jogo..."
        value={pesquisa}
        onChange={(e) => setPesquisa(e.target.value)}
      />

      {carregando ? (
        <p>Carregando jogos...</p>
      ) : jogosFiltrados.length > 0 ? (
        jogosFiltrados.map((jogo) => (
          <div key={jogo.id}>
            <h3>{jogo.nome}</h3>
            <p>Categoria: {jogo.categoria}</p>
          </div>
        ))
      ) : (
        <p>Nenhum jogo encontrado.</p>
      )}
    </div>
  );
}

export default Jogos;
