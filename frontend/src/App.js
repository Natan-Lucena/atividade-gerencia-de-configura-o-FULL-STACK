import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:3001";

function App() {
  const [comidas, setComidas] = useState([]);
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");

  useEffect(() => {
    carregarComidas();
  }, []);

  const carregarComidas = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/comidas`);
      setComidas(response.data);
    } catch (error) {
      console.error("Erro ao carregar comidas:", error);
    }
  };

  const criarComida = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/comidas`, {
        nome,
        descricao,
        preco: parseFloat(preco),
      });
      setNome("");
      setDescricao("");
      setPreco("");
      carregarComidas();
    } catch (error) {
      console.error("Erro ao criar comida:", error);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1>App de Comidas</h1>

        <div className="form-container">
          <h2>Adicionar Nova Comida</h2>
          <form onSubmit={criarComida}>
            <div className="form-group">
              <label>Nome:</label>
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Descrição:</label>
              <textarea
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Preço:</label>
              <input
                type="number"
                step="0.01"
                value={preco}
                onChange={(e) => setPreco(e.target.value)}
                required
              />
            </div>
            <button type="submit">Adicionar Comida</button>
          </form>
        </div>

        <div className="list-container">
          <h2>Lista de Comidas</h2>
          {comidas.length === 0 ? (
            <p>Nenhuma comida cadastrada ainda.</p>
          ) : (
            <div className="comidas-grid">
              {comidas.map((comida) => (
                <div key={comida.id} className="comida-card">
                  <h3>{comida.nome}</h3>
                  <p>{comida.descricao}</p>
                  <p className="preco">
                    R$ {parseFloat(comida.preco).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
