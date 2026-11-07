import React, { useState, useEffect, useMemo } from 'react';
import { starterQuickIdeas } from '../data/archetypesData';
import { fetchFullPokedexCatalog, fetchPokemonDndProfile } from '../services/pokeDndClient';

function formatMod(score = 10) {
  const mod = Math.floor((score - 10) / 2);
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

const STAT_META = [
  { key: 'str', label: 'FUE', full: 'Fuerza (Ataque Físico)' },
  { key: 'dex', label: 'DES', full: 'Destreza (Velocidad/Precisión)' },
  { key: 'con', label: 'CON', full: 'Constitución (PS/Defensa)' },
  { key: 'int', label: 'INT', full: 'Inteligencia (Magia Estudiada)' },
  { key: 'wis', label: 'SAB', full: 'Sabiduría (Aura/Percepción)' },
  { key: 'cha', label: 'CAR', full: 'Carisma (Poder Innato/Juramento)' }
];

const PokemonSearchView = ({ initialPokemonKey, onOpenInSheet }) => {
  const [catalog, setCatalog] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyCurated, setOnlyCurated] = useState(false);
  const [visibleCount, setVisibleCount] = useState(24);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [activeBuildIndex, setActiveBuildIndex] = useState(0);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let mounted = true;
    fetchFullPokedexCatalog().then((items) => {
      if (mounted) setCatalog(items);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const defaultTarget = initialPokemonKey || 'scizor';
    handleSelectPokemon(defaultTarget);
  }, [initialPokemonKey]);

  const handleSelectPokemon = async (nameOrId) => {
    if (!nameOrId) return;
    setLoadingProfile(true);
    setErrorMsg('');
    try {
      const profile = await fetchPokemonDndProfile(nameOrId);
      setSelectedProfile(profile);
      setActiveBuildIndex(0);
    } catch (err) {
      setErrorMsg(err.message || 'No pudimos cargar ese Pokémon. Intenta con otro nombre o número.');
    } finally {
      setLoadingProfile(false);
    }
  };

  const filteredCatalog = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();
    return catalog.filter((item) => {
      if (onlyCurated && !item.hasCuratedBuilds) return false;
      if (!term) return true;
      return (
        item.name.includes(term) ||
        item.displayName.toLowerCase().includes(term) ||
        String(item.id) === term ||
        `#${item.id}` === term
      );
    });
  }, [catalog, searchQuery, onlyCurated]);

  const activeBuild =
    selectedProfile?.recommendedBuilds?.[activeBuildIndex] ||
    selectedProfile?.recommendedBuilds?.[0];

  const handleDirectSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (filteredCatalog.length > 0) {
      handleSelectPokemon(filteredCatalog[0].name);
    } else {
      handleSelectPokemon(searchQuery.trim());
    }
  };

  return (
    <section className="page-content">
      <div style={{ textAlign: 'center', marginBottom: '35px' }}>
        <span className="pill-gold">Pokédex D&D · 1,025 Especies Conectadas a PokéAPI</span>
        <h2 style={{ fontSize: '2.5em', marginTop: '10px' }}>
          ¿Cómo jugar a tu Pokémon favorito en D&D?
        </h2>
        <div className="divider" style={{ margin: '20px auto', maxWidth: '500px' }}></div>
        <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.15em' }}>
          ¿Eres nuevo y dices <em>"Me encanta este Pokémon pero no tengo idea de cómo armarlo"</em>?
          Elige una de las <strong>ideas clásicas</strong> de abajo o busca cualquiera de los{' '}
          <strong>1,025 Pokémon</strong> para descubrir sus mejores clases, ataques y estadísticas.
        </p>
      </div>

      {/* IDEAS RÁPIDAS PARA NUEVOS JUGADORES */}
      <div className="starter-ideas-panel">
        <div className="starter-ideas-header">
          <h3>💡 Ideas Clásicas para tu Primera Partida (Haz clic en cualquiera)</h3>
          <p>
            Ejemplos listos para entender al instante cómo un Pokémon se adapta a distintos estilos de D&D:
          </p>
        </div>
        <div className="starter-ideas-grid">
          {starterQuickIdeas.map((idea) => {
            const isSelected = selectedProfile?.name === idea.speciesKey;
            return (
              <button
                key={idea.speciesKey}
                type="button"
                className={`starter-idea-card ${isSelected ? 'selected' : ''}`}
                onClick={() => handleSelectPokemon(idea.speciesKey)}
              >
                <div className="starter-idea-top">
                  <img src={idea.spriteUrl} alt={idea.name} loading="lazy" />
                  <div>
                    <span className="starter-badge">{idea.badge}</span>
                    <h4>{idea.name}</h4>
                    <strong className="starter-hook">{idea.quickHook}</strong>
                  </div>
                </div>
                <p>{idea.whyGreat}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* BARRA DE BÚSQUEDA DEL CATÁLOGO COMPLETO */}
      <div className="search-bar-box">
        <form onSubmit={handleDirectSearchSubmit} className="pokemon-search-form">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleCount(24);
            }}
            placeholder="🔍 Busca cualquier Pokémon por nombre o # de Pokédex (ej. Scizor, Pikachu, Ceruledge, 212, Umbreon, Mudkip...)"
            aria-label="Buscar Pokémon por nombre o número"
          />
          <button type="submit" className="button-gold">
            <span>Analizar Pokémon</span>
          </button>
        </form>

        <div className="search-filters-row">
          <label className="checkbox-filter">
            <input
              type="checkbox"
              checked={onlyCurated}
              onChange={(e) => setOnlyCurated(e.target.checked)}
            />
            <span>Mostrar solo builds destacadas de la comunidad</span>
          </label>
          <span className="catalog-counter">
            Mostrando {Math.min(visibleCount, filteredCatalog.length)} de {filteredCatalog.length} especies disponibles
          </span>
        </div>
      </div>

      {errorMsg && (
        <div className="alert-error" role="alert">
          ⚠️ {errorMsg}
        </div>
      )}

      {/* FICHA PRINCIPAL DEL POKÉMON SELECCIONADO */}
      {loadingProfile ? (
        <div className="box shimmer" style={{ textAlign: 'center', padding: '60px' }}>
          <h3>🎲 Consultando el Grimorio PokéD&D...</h3>
          <p>Calculando estadísticas, armadura natural y mejores arquetipos de clase...</p>
        </div>
      ) : (
        selectedProfile && (
          <div className="pokemon-dnd-sheet-card" id="ficha-recomendada">
            <div className="sheet-card-header">
              <div className="sheet-pokemon-identity">
                <div className="sheet-artwork-frame">
                  <img
                    src={selectedProfile.artworkUrl || selectedProfile.spriteUrl}
                    alt={selectedProfile.displayName}
                  />
                  <span className="pokedex-num">#{selectedProfile.id}</span>
                </div>
                <div>
                  <div className="type-badges-row">
                    {(selectedProfile.types || []).map((t, idx) => (
                      <span key={t} className={`type-badge type-${t}`}>
                        {selectedProfile.typesEs?.[idx] || t}
                      </span>
                    ))}
                    <span className="stat-pill">🛡️ CA Natural: {selectedProfile.baseArmorClass}</span>
                    <span className="stat-pill">👟 Velocidad: {selectedProfile.speedFeet} pies</span>
                  </div>
                  <h2 style={{ fontSize: '2.4em', margin: '8px 0 6px' }}>
                    {selectedProfile.displayName} en D&D
                  </h2>
                  <p className="species-trait-text">
                    <strong>🧬 Rasgo de Especie:</strong> {selectedProfile.speciesTrait}
                  </p>
                </div>
              </div>

              <div className="beginner-tip-banner">
                <strong>🧭 Consejo para Nuevos Jugadores:</strong> {selectedProfile.beginnerTip}
              </div>
            </div>

            {/* ATRIBUTOS SUGERIDOS D&D */}
            <div className="ability-scores-strip">
              {STAT_META.map((stat) => {
                const val = selectedProfile.suggestedScores?.[stat.key] ?? 10;
                return (
                  <div key={stat.key} className="ability-box" title={stat.full}>
                    <span className="ability-label">{stat.label}</span>
                    <strong className="ability-score">{val}</strong>
                    <span className="ability-mod">{formatMod(val)}</span>
                  </div>
                );
              })}
            </div>

            {/* SELECTOR DE LAS 2-3 OPCIONES DE BUILD */}
            <div className="builds-section">
              <h3 style={{ textAlign: 'center', marginBottom: '15px' }}>
                ⚔️ Mejores Opciones de Personaje para {selectedProfile.displayName} ({selectedProfile.recommendedBuilds?.length || 0} estilos)
              </h3>
              <div className="build-tabs">
                {(selectedProfile.recommendedBuilds || []).map((b, idx) => (
                  <button
                    key={b.id || idx}
                    type="button"
                    className={`build-tab-btn ${activeBuildIndex === idx ? 'active' : ''}`}
                    onClick={() => setActiveBuildIndex(idx)}
                  >
                    <span className="build-option-num">Opción {idx + 1}</span>
                    <strong>{b.title}</strong>
                    <span className="build-difficulty-tag">
                      {b.isMostPopular ? '⭐ Más Común · ' : ''}
                      {b.difficulty}
                    </span>
                  </button>
                ))}
              </div>

              {activeBuild && (
                <div className="active-build-panel">
                  <div className="active-build-top">
                    <div>
                      <span className="build-role-pill">{activeBuild.role}</span>
                      <h3 style={{ fontSize: '1.75em', marginTop: '8px' }}>{activeBuild.title}</h3>
                      <p className="build-class-line">
                        <strong>Clase D&D:</strong> {activeBuild.dndClass} ·{' '}
                        <strong>Arquetipo:</strong> {activeBuild.archetype} ·{' '}
                        <strong>Dado de Golpe:</strong> {activeBuild.hitDie}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="button-gold"
                      onClick={() => onOpenInSheet(selectedProfile, activeBuild)}
                    >
                      <span>📜 Armar Hoja con este Estilo</span>
                    </button>
                  </div>

                  <p className="build-summary-paragraph">{activeBuild.summary}</p>

                  <div className="build-details-grid">
                    <div className="build-detail-box">
                      <h4>⚡ Movimientos Pokémon Adaptados</h4>
                      <ul>
                        {(activeBuild.signatureMoves || []).map((mv, i) => (
                          <li key={i}>{mv}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="build-detail-box">
                      <h4>🎲 Sinergias con Reglas D&D</h4>
                      <ul>
                        {(activeBuild.dndSynergies || []).map((syn, i) => (
                          <li key={i}>{syn}</li>
                        ))}
                      </ul>
                      <p style={{ marginTop: '12px', fontSize: '0.95em' }}>
                        <strong>Prioridad de Atributos:</strong> {activeBuild.primaryStats}
                      </p>
                    </div>
                  </div>

                  <div className="roleplay-hook-bar">
                    <strong>🎭 Idea de Historia / Rol:</strong> "{activeBuild.roleplayHook}"
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      )}

      {/* CATÁLOGO VISUAL DE LA POKÉDEX */}
      <div style={{ marginTop: '55px' }}>
        <h3 style={{ textAlign: 'center', fontSize: '1.8em', marginBottom: '20px' }}>
          📚 Explorar Catálogo Completo de Especies ({filteredCatalog.length})
        </h3>
        <div className="catalog-mini-grid">
          {filteredCatalog.slice(0, visibleCount).map((poke) => {
            const isCurrent = selectedProfile?.id === poke.id;
            return (
              <button
                key={poke.id}
                type="button"
                className={`catalog-mini-card ${isCurrent ? 'active' : ''}`}
                onClick={() => {
                  handleSelectPokemon(poke.name);
                  document.getElementById('ficha-recomendada')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {poke.hasCuratedBuilds && <span className="curated-star">★ Destacado</span>}
                <img src={poke.spriteUrl} alt={poke.displayName} loading="lazy" />
                <span className="mini-number">#{poke.id}</span>
                <strong>{poke.displayName}</strong>
                <small>{poke.featuredBuildTitle}</small>
              </button>
            );
          })}
        </div>

        {visibleCount < filteredCatalog.length && (
          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <button
              type="button"
              className="button-gold"
              onClick={() => setVisibleCount((prev) => prev + 36)}
            >
              <span>Mostrar más Pokémon ({filteredCatalog.length - visibleCount} restantes)</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default PokemonSearchView;
