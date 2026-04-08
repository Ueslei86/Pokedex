import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [pesquisa, setPesquisa] = useState('pikachu');
  const [pokemon, setPokemon] = useState(null);
  const [erro, setErro] = useState(false);

  // Função para buscar os dados
  const buscaPokemon = async () => {
    try {
      setErro(false);
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pesquisa.toLowerCase()}`);
      if (!response.ok) throw new Error();
      const data = await response.json();
      setPokemon(data);
    } catch (err) {
      setErro(true);
      setPokemon(null);
    }
  };

  // useEffect para carregar um pokemon inicial
  useEffect(() => {
    buscaPokemon();
  }, []);

  return (
    <div className="container">
      <h1>PokéSearch</h1>
      
      <div className="search-box">
        <input 
          type="text" 
          placeholder="Digite o nome do Pokémon" 
          onChange={(e) => setPesquisa(e.target.value)}
        />
        <button onClick={buscaPokemon}>Buscar</button>
      </div>

      {erro && <p className="error">Pokémon não encontrado. Tente novamente!</p>}

      {pokemon && (
        <div className="pokemon-card">
          <div className="images">
            <img src={pokemon.sprites.front_default} alt="Frente" />
            <img src={pokemon.sprites.back_default} alt="Costas" />
          </div>
          
          <h2 className="name">{pokemon.name.toUpperCase()}</h2>
          
          <div className="info-section">
            <h3>Tipos:</h3>
            <div className="tags">
              {pokemon.types.map(t => (
                <span key={t.type.name} className="tag type">{t.type.name}</span>
              ))}
            </div>
          </div>

          <div className="info-section">
            <h3>Habilidades:</h3>
            <div className="tags">
              {pokemon.abilities.map(a => (
                <span key={a.ability.name} className="tag ability">{a.ability.name}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;