import React, { useState } from 'react';
import { archetypesCompendium } from '../data/archetypesData';

const ArchetypesView = ({ onSelectSpeciesForSearch, onOpenSpeciesInSheet }) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');

  const visibleCategories =
    selectedCategoryId === 'all'
      ? archetypesCompendium
      : archetypesCompendium.filter((c) => c.id === selectedCategoryId);

  return (
    <section className="page-content">
      <div style={{ textAlign: 'center', marginBottom: '35px' }}>
        <span className="pill-gold">Compendio de Clases y Subclases</span>
        <h2 style={{ fontSize: '2.5em', marginTop: '10px' }}>
          Arquetipos de D&D y Adaptaciones Pokémon
        </h2>
        <div className="divider" style={{ margin: '20px auto', maxWidth: '500px' }}></div>
        <p style={{ maxWidth: '820px', margin: '0 auto', fontSize: '1.15em' }}>
          Descubre cómo cada clase y subclase de Dungeons & Dragons cobra vida a través de las especies
          Pokémon: desde un <strong>Lucario Monje del Aura</strong> o un{' '}
          <strong>Ceruledge Paladín Caído (Rompejuramentos)</strong>, hasta un{' '}
          <strong>Scizor Asesino</strong> o un <strong>Pikachu Mago Evocador</strong>.
        </p>
      </div>

      {/* FILTRO DE CLASES D&D */}
      <div className="tab-buttons" style={{ marginBottom: '40px' }}>
        <button
          type="button"
          className={`tab-btn ${selectedCategoryId === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedCategoryId('all')}
        >
          📚 Todas las Clases ({archetypesCompendium.length})
        </button>
        {archetypesCompendium.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`tab-btn ${selectedCategoryId === cat.id ? 'active' : ''}`}
            onClick={() => setSelectedCategoryId(cat.id)}
          >
            {cat.icon} {cat.className}
          </button>
        ))}
      </div>

      {/* LISTADO DE ARQUETIPOS Y EJEMPLOS POKÉMON */}
      <div className="archetypes-list">
        {visibleCategories.map((category) => (
          <div key={category.id} className="box archetype-category-block">
            <div className="archetype-category-header">
              <div>
                <span className="build-role-pill">{category.roleBadge}</span>
                <h3 style={{ fontSize: '2em', marginTop: '8px' }}>
                  {category.icon} {category.className}
                </h3>
              </div>
              <div className="archetype-meta-badges">
                <span className="stat-pill">🎲 Dado de Golpe: {category.hitDie}</span>
                <span className="stat-pill">⚡ Atributo Clave: {category.primaryStat}</span>
              </div>
            </div>

            <p style={{ fontSize: '1.1em', marginTop: '12px' }}>{category.description}</p>

            <div className="adaptation-rule-callout">
              <strong>📜 Regla de Adaptación PokeD&D:</strong> {category.pokemonAdaptationRule}
            </div>

            <div className="subclasses-chips">
              <strong>Subclases / Arquetipos destacados:</strong>
              {category.subclasses.map((sub) => (
                <span key={sub} className="subclass-chip">
                  {sub}
                </span>
              ))}
            </div>

            <h4 style={{ marginTop: '25px', marginBottom: '15px', fontSize: '1.3em' }}>
              🌟 Especies Pokémon Ideales para este Arquetipo:
            </h4>

            <div className="archetype-examples-grid">
              {category.examples.map((ex) => (
                <div key={`${category.id}-${ex.pokemonName}-${ex.buildTitle}`} className="archetype-pokemon-card">
                  <div className="archetype-card-top">
                    <img src={ex.spriteUrl} alt={ex.pokemonName} loading="lazy" />
                    <div>
                      <div className="type-badges-row">
                        {ex.types.map((t) => (
                          <span key={t} className={`type-badge type-${t}`}>
                            {t}
                          </span>
                        ))}
                      </div>
                      <h4>{ex.buildTitle}</h4>
                      <span className="subclass-label">{ex.subclassName}</span>
                    </div>
                  </div>

                  <p className="archetype-concept">{ex.concept}</p>

                  <div className="archetype-combo-box">
                    <strong>🔥 Combo / Mecánica Clave:</strong> {ex.keyCombo}
                  </div>

                  <div className="archetype-card-footer">
                    <span className="vibe-tag">🎭 Estilo: {ex.alignmentOrVibe}</span>
                    <div className="archetype-card-actions">
                      <button
                        type="button"
                        className="btn-outline-gold"
                        onClick={() => onSelectSpeciesForSearch(ex.speciesKey)}
                      >
                        🔍 Ver Builds de {ex.pokemonName}
                      </button>
                      <button
                        type="button"
                        className="btn-solid-gold-sm"
                        onClick={() => onOpenSpeciesInSheet(ex.speciesKey)}
                      >
                        📜 Cargar en Hoja
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ArchetypesView;
