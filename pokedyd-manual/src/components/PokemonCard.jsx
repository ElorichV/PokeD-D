import React from 'react';

const PokemonCard = ({ pokemon, onInspect }) => {
  return (
    <div className="pokemon-card">
      <div className="card-inner">
        <div className="card-front">
          <div style={{ fontSize: '3.5em' }}>{pokemon.emoji}</div>
          <h3>{pokemon.name}</h3>
          <h2>{pokemon.race}</h2>
          <div>
            <span className={`type-badge type-${pokemon.type}`}>
              {pokemon.typeLabel || pokemon.type}
            </span>
          </div>
          <p style={{ marginTop: '16px', fontStyle: 'italic' }}>"{pokemon.quote}"</p>
        </div>
        <div className="card-back">
          <h3>Habilidades</h3>
          <ul style={{ textAlign: 'left', lineHeight: '1.7', marginBottom: '12px' }}>
            {pokemon.skills?.map((skill, index) => (
              <li key={index}>
                <strong>{skill.name}:</strong> {skill.desc}
              </li>
            ))}
          </ul>
          {onInspect && pokemon.speciesKey && (
            <button
              type="button"
              className="card-back-btn"
              onClick={() => onInspect(pokemon.speciesKey)}
            >
              🔍 Ver Builds en Buscador
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
