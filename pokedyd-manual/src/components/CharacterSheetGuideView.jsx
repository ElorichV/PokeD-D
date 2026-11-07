import React, { useState, useEffect } from 'react';
import { characterCreationSteps, pokemonBackgrounds } from '../data/characterGuideData';
import { CURATED_POKEMON_PROFILES } from '../data/curatedPokemonBuilds';
import { fetchPokemonDndProfile } from '../services/pokeDndClient';

function calcMod(score = 10) {
  return Math.floor((score - 10) / 2);
}

function formatMod(score = 10) {
  const m = calcMod(score);
  return m >= 0 ? `+${m}` : `${m}`;
}

function parseHitDieMax(hitDieStr = '1d8') {
  if (hitDieStr.includes('12')) return 12;
  if (hitDieStr.includes('10')) return 10;
  if (hitDieStr.includes('6')) return 6;
  return 8;
}

const PRESET_EXAMPLES = [
  { key: 'pikachu', buildIdx: 0, label: '⚡ Pikachu Mago Evocador (Nv. 3)' },
  { key: 'scizor', buildIdx: 1, label: '🗡️ Scizor Pícaro Asesino (Nv. 5)' },
  { key: 'scizor', buildIdx: 0, label: '🛡️ Scizor Paladín Vengador (Nv. 5)' },
  { key: 'ceruledge', buildIdx: 0, label: '💀 Ceruledge Paladín Caído (Nv. 5)' },
  { key: 'lucario', buildIdx: 0, label: '🥋 Lucario Monje del Aura (Nv. 4)' },
  { key: 'charizard', buildIdx: 0, label: '🔥 Charizard Hechicero Dracónido (Nv. 6)' }
];

const CharacterSheetGuideView = ({ preselectedPokemon, preselectedBuild }) => {
  const [activeStep, setActiveStep] = useState(1);
  const [showTooltips, setShowTooltips] = useState(true);

  const [profile, setProfile] = useState(preselectedPokemon || CURATED_POKEMON_PROFILES.pikachu);
  const [selectedBuild, setSelectedBuild] = useState(
    preselectedBuild || CURATED_POKEMON_PROFILES.pikachu.recommendedBuilds[0]
  );

  const [characterName, setCharacterName] = useState('Chispas (Pikachu)');
  const [level, setLevel] = useState(3);
  const [selectedBackground, setSelectedBackground] = useState(pokemonBackgrounds[0]);
  const [customStory, setCustomStory] = useState(
    'Aprendiz del Gremio que encontró un fragmento de Piedra Trueno antigua y busca dominar su energía para proteger a su escuadrón.'
  );
  const [customSearchInput, setCustomSearchInput] = useState('');
  const [loadingCustom, setLoadingCustom] = useState(false);

  useEffect(() => {
    if (preselectedPokemon) {
      setProfile(preselectedPokemon);
      const b = preselectedBuild || preselectedPokemon.recommendedBuilds?.[0];
      setSelectedBuild(b);
      setCharacterName(preselectedPokemon.displayName);
      if (b?.roleplayHook) {
        setCustomStory(b.roleplayHook);
      }
    }
  }, [preselectedPokemon, preselectedBuild]);

  const handleLoadPreset = async (speciesKey, buildIdx = 0) => {
    setLoadingCustom(true);
    try {
      const p = await fetchPokemonDndProfile(speciesKey);
      if (p) {
        setProfile(p);
        const b = p.recommendedBuilds?.[buildIdx] || p.recommendedBuilds?.[0];
        setSelectedBuild(b);
        setCharacterName(`${p.displayName}`);
        if (b?.roleplayHook) setCustomStory(b.roleplayHook);
      }
    } finally {
      setLoadingCustom(false);
    }
  };

  const handleCustomPokemonLoad = async (e) => {
    e.preventDefault();
    if (!customSearchInput.trim()) return;
    setLoadingCustom(true);
    try {
      const p = await fetchPokemonDndProfile(customSearchInput.trim());
      if (p) {
        setProfile(p);
        const b = p.recommendedBuilds?.[0];
        setSelectedBuild(b);
        setCharacterName(p.displayName);
        if (b?.roleplayHook) setCustomStory(b.roleplayHook);
        setCustomSearchInput('');
      }
    } catch {
      // ignore if not found
    } finally {
      setLoadingCustom(false);
    }
  };

  const proficiencyBonus = Math.ceil(level / 4) + 1;
  const conMod = calcMod(profile?.suggestedScores?.con ?? 12);
  const dexMod = calcMod(profile?.suggestedScores?.dex ?? 14);
  const hitDieMax = parseHitDieMax(selectedBuild?.hitDie);
  const maxHp = Math.max(
    level,
    hitDieMax + conMod + (level - 1) * (Math.floor(hitDieMax / 2) + 1 + conMod)
  );

  const currentStepData =
    characterCreationSteps.find((s) => s.stepNumber === activeStep) || characterCreationSteps[0];

  return (
    <section className="page-content">
      <div style={{ textAlign: 'center', marginBottom: '35px' }}>
        <span className="pill-gold">Academia de Aventureros PokeD&D</span>
        <h2 style={{ fontSize: '2.5em', marginTop: '10px' }}>
          Cómo Crear tu Hoja de Personaje e Historia
        </h2>
        <div className="divider" style={{ margin: '20px auto', maxWidth: '500px' }}></div>
        <p style={{ maxWidth: '820px', margin: '0 auto', fontSize: '1.15em' }}>
          Aprende paso a paso cómo transformar cualquier Pokémon en un personaje completo de Dungeons & Dragons:
          desde cómo repartir sus estadísticas hasta cómo elegir su <strong>Arquetipo, Trasfondo e Hito de Evolución</strong>.
        </p>
      </div>

      {/* PARTE 1: GUÍA INTERACTIVA EN 5 PASOS */}
      <div className="box" style={{ marginBottom: '45px' }}>
        <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>
          🧭 Guía Rápida en 5 Pasos para Armar tu Personaje
        </h3>

        <div className="steps-stepper">
          {characterCreationSteps.map((s) => (
            <button
              key={s.stepNumber}
              type="button"
              className={`step-pill-btn ${activeStep === s.stepNumber ? 'active' : ''}`}
              onClick={() => setActiveStep(s.stepNumber)}
            >
              <span className="step-num-circle">{s.stepNumber}</span>
              <span>{s.title}</span>
            </button>
          ))}
        </div>

        <div className="step-detail-card">
          <span className="build-role-pill">{currentStepData.badge}</span>
          <h3 style={{ fontSize: '1.8em', marginTop: '10px' }}>{currentStepData.title}</h3>
          <p style={{ fontStyle: 'italic', color: 'var(--oro)', marginBottom: '12px' }}>
            {currentStepData.subtitle}
          </p>
          <p style={{ fontSize: '1.1em', marginBottom: '16px' }}>{currentStepData.explanation}</p>

          <ul className="step-checklist">
            {currentStepData.checklist.map((item, i) => (
              <li key={i}>✅ {item}</li>
            ))}
          </ul>

          <div className="beginner-tip-banner" style={{ marginTop: '18px' }}>
            <strong>💡 Consejo del Dungeon Master:</strong> {currentStepData.proTip}
          </div>
        </div>
      </div>

      {/* PARTE 2: TRASFONDOS E HISTORIA CON ENFOQUE POKÉMON */}
      <div style={{ marginBottom: '50px' }}>
        <h3 style={{ textAlign: 'center', fontSize: '2em', marginBottom: '10px' }}>
          📖 Selecciona el Trasfondo de tu Historia Pokémon
        </h3>
        <p style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 25px' }}>
          En PokeD&D tu historia define quién eras antes de empezar la aventura y cuál es tu{' '}
          <strong>Hito de Evolución</strong>. Haz clic en un trasfondo para aplicarlo a tu Hoja de Personaje abajo:
        </p>

        <div className="backgrounds-grid">
          {pokemonBackgrounds.map((bg) => {
            const isSelected = selectedBackground.id === bg.id;
            return (
              <div
                key={bg.id}
                className={`background-card ${isSelected ? 'selected' : ''}`}
                onClick={() => setSelectedBackground(bg)}
              >
                <div className="bg-card-header">
                  <h4>{bg.name}</h4>
                  {isSelected && <span className="starter-badge">✓ En tu Hoja</span>}
                </div>
                <p className="bg-skills-line">
                  <strong>Competencias:</strong> {bg.skills}
                </p>
                <p className="bg-ideal-line">
                  <strong>Ideal para:</strong> {bg.idealFor}
                </p>
                <p style={{ margin: '10px 0', fontSize: '0.95em' }}>{bg.description}</p>
                <div className="bg-evolution-box">
                  <strong>🧬 Hito de Evolución Sugerido:</strong> {bg.evolutionMilestone}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* PARTE 3: VISOR Y CONSTRUCTOR INTERACTIVO DE HOJA DE PERSONAJE */}
      <div id="visor-hoja-personaje" className="character-sheet-workbench">
        <div className="workbench-toolbar">
          <div>
            <h3 style={{ fontSize: '1.9em', color: 'var(--pergamino)' }}>
              📜 Hoja de Personaje Interactiva PokeD&D
            </h3>
            <p style={{ color: 'var(--pergamino-oscuro)' }}>
              Prueba los personajes de ejemplo, carga cualquier Pokémon de la Pokédex o personaliza tu ficha e imprímela.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
            <label className="tooltip-toggle-label">
              <input
                type="checkbox"
                checked={showTooltips}
                onChange={(e) => setShowTooltips(e.target.checked)}
              />
              <span>🔍 Mostrar explicaciones para principiantes</span>
            </label>
            <button type="button" className="button-gold" onClick={() => window.print()}>
              <span>🖨️ Imprimir / Guardar PDF</span>
            </button>
          </div>
        </div>

        {/* BOTONES DE EJEMPLOS RÁPIDOS + BUSCADOR */}
        <div className="workbench-presets-bar">
          <div className="preset-chips-row">
            <strong>Ejemplos listos:</strong>
            {PRESET_EXAMPLES.map((ex, i) => (
              <button
                key={i}
                type="button"
                className="preset-chip-btn"
                onClick={() => handleLoadPreset(ex.key, ex.buildIdx)}
              >
                {ex.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleCustomPokemonLoad} className="sheet-quick-poke-form">
            <input
              type="text"
              value={customSearchInput}
              onChange={(e) => setCustomSearchInput(e.target.value)}
              placeholder="Cargar otro Pokémon (ej. Umbreon, Mudkip, Dragonite...)"
            />
            <button type="submit" className="btn-solid-gold-sm" disabled={loadingCustom}>
              {loadingCustom ? 'Cargando...' : 'Cargar Especie'}
            </button>
          </form>
        </div>

        {/* LA HOJA DE PERSONAJE ESTILO PERGAMINO OFICIAL */}
        {profile && (
          <div className="dnd-parchment-sheet">
            {/* CABECERA DE LA FICHA */}
            <div className="dnd-sheet-top-banner">
              <div className="dnd-sheet-avatar">
                <img src={profile.artworkUrl || profile.spriteUrl} alt={profile.displayName} />
              </div>

              <div className="dnd-sheet-title-fields">
                <div className="sheet-field-group">
                  <label>Nombre del Personaje</label>
                  <input
                    type="text"
                    value={characterName}
                    onChange={(e) => setCharacterName(e.target.value)}
                  />
                </div>
                <div className="sheet-field-group">
                  <label>Especie Pokémon (Raza)</label>
                  <div className="sheet-static-val">
                    {profile.displayName} ({(profile.typesEs || profile.types).join(' / ')})
                  </div>
                </div>
                <div className="sheet-field-group">
                  <label>Clase y Arquetipo D&D</label>
                  <select
                    value={selectedBuild?.id || ''}
                    onChange={(e) => {
                      const found = profile.recommendedBuilds?.find((b) => b.id === e.target.value);
                      if (found) setSelectedBuild(found);
                    }}
                  >
                    {(profile.recommendedBuilds || []).map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.dndClass} — {b.archetype} ({b.title})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sheet-field-group">
                  <label>Nivel (1-20)</label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={level}
                    onChange={(e) => setLevel(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
                  />
                </div>
                <div className="sheet-field-group">
                  <label>Trasfondo de Historia</label>
                  <select
                    value={selectedBackground.id}
                    onChange={(e) => {
                      const bg = pokemonBackgrounds.find((item) => item.id === e.target.value);
                      if (bg) setSelectedBackground(bg);
                    }}
                  >
                    {pokemonBackgrounds.map((bg) => (
                      <option key={bg.id} value={bg.id}>
                        {bg.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {showTooltips && (
              <div className="sheet-coach-note">
                🎓 <strong>¿Cómo leer esta parte?</strong> Arriba tienes la identidad de tu personaje. Al cambiar el{' '}
                <strong>Nivel</strong> o el <strong>Arquetipo</strong>, tus Puntos de Vida (PV) y tu Bono de Competencia se recalculan automáticamente.
              </div>
            )}

            {/* ESTADÍSTICAS VITALES DE COMBATE */}
            <div className="dnd-combat-vitals-row">
              <div className="vital-badge-box">
                <span className="vital-title">🛡️ Clase de Armadura (CA)</span>
                <strong>{profile.baseArmorClass}</strong>
                <small>{selectedBuild?.naturalArmorFormula || 'Armadura Natural'}</small>
              </div>
              <div className="vital-badge-box">
                <span className="vital-title">❤️ Puntos de Vida (PV Máx)</span>
                <strong>{maxHp} PV</strong>
                <small>
                  Dado: {selectedBuild?.hitDie || '1d8'} (Nivel {level})
                </small>
              </div>
              <div className="vital-badge-box">
                <span className="vital-title">⚡ Iniciativa</span>
                <strong>{dexMod >= 0 ? `+${dexMod}` : dexMod}</strong>
                <small>Modificador de Destreza</small>
              </div>
              <div className="vital-badge-box">
                <span className="vital-title">👟 Velocidad</span>
                <strong>{profile.speedFeet} pies</strong>
                <small>{Math.round(profile.speedFeet / 5)} casillas por turno</small>
              </div>
              <div className="vital-badge-box">
                <span className="vital-title">🌟 Bono de Competencia</span>
                <strong>+{proficiencyBonus}</strong>
                <small>Se suma a ataques y habilidades</small>
              </div>
            </div>

            {/* LOS 6 ATRIBUTOS D&D */}
            <div className="ability-scores-strip" style={{ marginTop: '20px' }}>
              {[
                { k: 'str', name: 'Fuerza (FUE)', tip: 'Golpes físicos y Atletismo' },
                { k: 'dex', name: 'Destreza (DES)', tip: 'Acrobacias, Sigilo, CA y puntería' },
                { k: 'con', name: 'Constitución (CON)', tip: 'Suma puntos de vida y aguante' },
                { k: 'int', name: 'Inteligencia (INT)', tip: 'Magia estudiada e Investigación' },
                { k: 'wis', name: 'Sabiduría (SAB)', tip: 'Percepción, Aura, Medicina y Druidas' },
                { k: 'cha', name: 'Carisma (CAR)', tip: 'Hechiceros, Paladines, Brujos y persuasión' }
              ].map((attr) => {
                const val = profile.suggestedScores?.[attr.k] ?? 10;
                return (
                  <div key={attr.k} className="ability-box">
                    <span className="ability-label">{attr.name}</span>
                    <strong className="ability-score">{val}</strong>
                    <span className="ability-mod">Mod: {formatMod(val)}</span>
                    {showTooltips && <small className="ability-mini-tip">{attr.tip}</small>}
                  </div>
                );
              })}
            </div>

            {/* COLUMNAS DE MOVIMIENTOS, RASGOS E HISTORIA */}
            <div className="dnd-sheet-columns">
              <div className="dnd-sheet-col">
                <h4>⚔️ Tus Movimientos Pokémon y Acciones en Combate</h4>
                {showTooltips && (
                  <p className="sheet-mini-help">
                    Para atacar tiras <strong>1d20 + tu Modificador principal + Bono de Competencia (+{proficiencyBonus})</strong>. Si igualas o superas la CA del enemigo, ¡impactas!
                  </p>
                )}
                <ul className="sheet-moves-list">
                  {(selectedBuild?.signatureMoves || []).map((mv, i) => (
                    <li key={i}>{mv}</li>
                  ))}
                </ul>

                <h4 style={{ marginTop: '20px' }}>🧬 Rasgos de Especie y Sinergias de Clase</h4>
                <p style={{ marginBottom: '10px' }}>
                  <strong>Pasiva de Especie:</strong> {profile.speciesTrait}
                </p>
                <ul className="sheet-moves-list">
                  {(selectedBuild?.dndSynergies || []).map((syn, i) => (
                    <li key={i}>{syn}</li>
                  ))}
                </ul>
              </div>

              <div className="dnd-sheet-col">
                <h4>📖 Historia del Personaje, Trasfondo e Hito de Evolución</h4>
                <div className="sheet-story-box">
                  <p>
                    <strong>Trasfondo Elegido:</strong> {selectedBackground.name}
                  </p>
                  <p>
                    <strong>Habilidades con Competencia (+{proficiencyBonus}):</strong>{' '}
                    {selectedBackground.skills}
                  </p>
                  <p style={{ marginTop: '10px' }}>
                    <strong>🌟 Condición para Evolucionar (Hito Narrativo):</strong>{' '}
                    {selectedBackground.evolutionMilestone}
                  </p>
                </div>

                <label style={{ display: 'block', fontWeight: 'bold', marginTop: '15px', marginBottom: '6px' }}>
                  ✍️ Historia Personal / Vínculo de tu Personaje:
                </label>
                <textarea
                  rows="4"
                  value={customStory}
                  onChange={(e) => setCustomStory(e.target.value)}
                  style={{ width: '100%' }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CharacterSheetGuideView;
