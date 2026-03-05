import React from 'react';

const PokemonCard = ({ pokemon }) => {
  return (
    <div className="pokemon-card">
      <div className="card-inner">
        <div className="card-front">
          <div style={{ fontSize: '4em' }}>{pokemon.emoji}</div>
          <h3>{pokemon.name}</h3>
          <h2>{pokemon.race}</h2>
          <div>
            <span className={`type-badge type-${pokemon.type}`}>
              {pokemon.type}
            </span>
          </div>
          <p style={{ marginTop: '20px', fontStyle: 'italic' }}>"{pokemon.quote}"</p>
        </div>
        <div className="card-back">
          <h3>Habilidades</h3>
          <ul style={{ textAlign: 'left', lineHeight: '1.8' }}>
            {pokemon.skills?.map((skill, index) => (
              <li key={index}>
                <strong>{skill.name}:</strong> {skill.desc}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;