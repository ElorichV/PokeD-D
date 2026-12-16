import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  characterCreationSteps,
  pokemonBackgrounds,
  DND_ALIGNMENTS,
  DND_SKILLS,
  STANDARD_ARRAY,
  POINT_BUY_COSTS,
  resolveClassMeta,
  parseMoveToOfficialFormat
} from '../data/characterGuideData';
import { CURATED_POKEMON_PROFILES } from '../data/curatedPokemonBuilds';
import { fetchPokemonDndProfile } from '../services/pokeDndClient';

function calcMod(score = 10) {
  return Math.floor((score - 10) / 2);
}

function formatMod(score = 10) {
  const m = calcMod(score);
  return m >= 0 ? `+${m}` : `${m}`;
}

function formatBonus(val = 0) {
  return val >= 0 ? `+${val}` : `${val}`;
}

function parseHitDieMax(hitDieStr = '1d8') {
  if (hitDieStr.includes('12')) return 12;
  if (hitDieStr.includes('10')) return 10;
  if (hitDieStr.includes('6')) return 6;
  return 8;
}

function roll4d6DropLowestPool() {
  const results = [];
  for (let i = 0; i < 6; i++) {
    const dice = [
      Math.floor(Math.random() * 6) + 1,
      Math.floor(Math.random() * 6) + 1,
      Math.floor(Math.random() * 6) + 1,
      Math.floor(Math.random() * 6) + 1
    ];
    dice.sort((a, b) => a - b);
    results.push(dice[1] + dice[2] + dice[3]);
  }
  return results.sort((a, b) => b - a);
}

function assignPoolByPriority(pool, suggestedScores) {
  const keys = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
  const sortedKeys = [...keys].sort(
    (a, b) => (suggestedScores?.[b] ?? 10) - (suggestedScores?.[a] ?? 10)
  );
  const assigned = {};
  sortedKeys.forEach((k, idx) => {
    assigned[k] = pool[idx] ?? 10;
  });
  return assigned;
}

const ATTR_LIST = [
  { k: 'str', abbr: 'FUE', name: 'Fuerza (FUE)', tip: 'Golpes cuerpo a cuerpo, carga y Atletismo' },
  { k: 'dex', abbr: 'DES', name: 'Destreza (DES)', tip: 'CA, ataques a distancia, Iniciativa y Sigilo' },
  { k: 'con', abbr: 'CON', name: 'Constitución (CON)', tip: 'Puntos de Vida y aguante físico' },
  { k: 'int', abbr: 'INT', name: 'Inteligencia (INT)', tip: 'Magia estudiada, Arcanos e Investigación' },
  { k: 'wis', abbr: 'SAB', name: 'Sabiduría (SAB)', tip: 'Percepción, Aura, Medicina y Druidas' },
  { k: 'cha', abbr: 'CAR', name: 'Carisma (CAR)', tip: 'Hechiceros, Paladines, Brujos y persuasión' }
];

const PRESET_EXAMPLES = [
  { key: 'pikachu', buildIdx: 0, label: '⚡ Pikachu Mago Evocador (Nv. 3)' },
  { key: 'scizor', buildIdx: 1, label: '🗡️ Scizor Pícaro Asesino (Nv. 5)' },
  { key: 'scizor', buildIdx: 0, label: '🛡️ Scizor Paladín Vengador (Nv. 5)' },
  { key: 'ceruledge', buildIdx: 0, label: '💀 Ceruledge Paladín Caído (Nv. 5)' },
  { key: 'lucario', buildIdx: 0, label: '🥋 Lucario Monje del Aura (Nv. 4)' },
  { key: 'charizard', buildIdx: 0, label: '🔥 Charizard Hechicero Dracónido (Nv. 6)' }
];

const LIVE_DEMO_PHASES = [
  { phase: 1, label: '1/6 · Identidad, Especie y Arquetipo' },
  { phase: 2, label: '2/6 · Generando Atributos y Modificadores' },
  { phase: 3, label: '3/6 · Calculando Vitales de Combate (CA, PV, Percepción)' },
  { phase: 4, label: '4/6 · Marcando Salvaciones y 18 Habilidades' },
  { phase: 5, label: '5/6 · Adaptando Ataques y Movimientos PokeD&D' },
  { phase: 6, label: '6/6 · Equipando Inventario e Hito de Evolución' }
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
  const [alignment, setAlignment] = useState('Caótico Bueno');
  const [selectedBackground, setSelectedBackground] = useState(pokemonBackgrounds[0]);
  const [customStory, setCustomStory] = useState(
    'Aprendiz del Gremio que encontró un fragmento de Piedra Trueno antigua y busca dominar su energía para proteger a su escuadrón.'
  );
  const [customSearchInput, setCustomSearchInput] = useState('');
  const [loadingCustom, setLoadingCustom] = useState(false);

  // Método de atributos (Sugerido | Matriz Estándar | Tirada 4d6 | Compra de Puntos 27)
  const [statMethod, setStatMethod] = useState('suggested');
  const [rolledPool, setRolledPool] = useState([16, 14, 13, 12, 10, 9]);
  const [pointBuyScores, setPointBuyScores] = useState({
    str: 8,
    dex: 15,
    con: 13,
    int: 15,
    wis: 12,
    cha: 10
  });

  // Salvaciones, Habilidades, Salvación de Muerte e Inventario
  const [savingThrowProfs, setSavingThrowProfs] = useState(['int', 'wis']);
  const [skillProfs, setSkillProfs] = useState(['arcanos', 'investigation', 'perception']);
  const [deathSaves, setDeathSaves] = useState({ successes: 0, failures: 0 });
  const [equipment, setEquipment] = useState(() => resolveClassMeta('Mago').equipment);

  // Estado de animación "Rellenado en Directo"
  const [isAnimating, setIsAnimating] = useState(false);
  const [animPhase, setAnimPhase] = useState(0); // 0 = idle (all visible), 1..6 = live phases, 7 = completed banner
  const [typedName, setTypedName] = useState('');
  const animRunIdRef = useRef(0);
  const animTimersRef = useRef([]);

  const clearAnimTimers = () => {
    animTimersRef.current.forEach((t) => clearTimeout(t));
    animTimersRef.current = [];
  };

  useEffect(() => {
    return () => clearAnimTimers();
  }, []);

  const syncClassAndBackgroundDefaults = (buildObj, bgObj) => {
    const meta = resolveClassMeta(buildObj?.dndClass || '');
    setSavingThrowProfs(meta.savingThrows);
    const bgSkillsLower = (bgObj?.skills || '').toLowerCase();
    const matchedBgSkills = DND_SKILLS.filter((s) =>
      bgSkillsLower.includes(s.name.toLowerCase())
    ).map((s) => s.id);
    setSkillProfs(Array.from(new Set([...meta.defaultSkills, ...matchedBgSkills])));
    setEquipment({ ...meta.equipment });
  };

  useEffect(() => {
    if (preselectedPokemon) {
      setProfile(preselectedPokemon);
      const b = preselectedBuild || preselectedPokemon.recommendedBuilds?.[0];
      setSelectedBuild(b);
      setCharacterName(preselectedPokemon.displayName);
      if (b?.roleplayHook) setCustomStory(b.roleplayHook);
      syncClassAndBackgroundDefaults(b, selectedBackground);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preselectedPokemon, preselectedBuild]);

  const handleLoadPreset = async (speciesKey, buildIdx = 0) => {
    setLoadingCustom(true);
    try {
      const p = await fetchPokemonDndProfile(speciesKey);
      if (p) {
        setProfile(p);
        const b = p.recommendedBuilds?.[buildIdx] || p.recommendedBuilds?.[0];
        setSelectedBuild(b);
        setCharacterName(p.displayName);
        if (b?.roleplayHook) setCustomStory(b.roleplayHook);
        syncClassAndBackgroundDefaults(b, selectedBackground);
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
        syncClassAndBackgroundDefaults(b, selectedBackground);
        setCustomSearchInput('');
      }
    } catch {
      // ignore if not found
    } finally {
      setLoadingCustom(false);
    }
  };

  const startLiveFillAnimation = () => {
    clearAnimTimers();
    const runId = ++animRunIdRef.current;
    const fullTargetName = characterName || profile?.displayName || 'Aventurero Pokémon';

    setIsAnimating(true);
    setAnimPhase(1);
    setTypedName('');
    setDeathSaves({ successes: 0, failures: 0 });

    document.getElementById('visor-hoja-personaje')?.scrollIntoView({ behavior: 'smooth' });

    // Typewriter effect for character name during Phase 1
    const chars = fullTargetName.split('');
    chars.forEach((_, idx) => {
      const t = setTimeout(() => {
        if (animRunIdRef.current !== runId) return;
        setTypedName(fullTargetName.slice(0, idx + 1));
      }, 60 + idx * 45);
      animTimersRef.current.push(t);
    });

    const schedulePhase = (phaseNum, delayMs) => {
      const t = setTimeout(() => {
        if (animRunIdRef.current !== runId) return;
        setAnimPhase(phaseNum);
        if (phaseNum === 7) {
          setIsAnimating(false);
        }
      }, delayMs);
      animTimersRef.current.push(t);
    };

    schedulePhase(2, 1050);
    schedulePhase(3, 2100);
    schedulePhase(4, 3150);
    schedulePhase(5, 4200);
    schedulePhase(6, 5250);
    schedulePhase(7, 6400);
  };

  const stopLiveFillAnimation = () => {
    animRunIdRef.current++;
    clearAnimTimers();
    setIsAnimating(false);
    setAnimPhase(0);
    setTypedName('');
  };

  const getSectionAnimClass = (phaseIndex) => {
    if (!isAnimating && animPhase === 0) return '';
    if (animPhase === 7) return 'sheet-section-done';
    if (animPhase < phaseIndex) return 'sheet-section-pending';
    if (animPhase === phaseIndex) return 'sheet-section-active';
    return 'sheet-section-done';
  };

  // Active ability scores based on selected method
  const activeScores = useMemo(() => {
    const suggested = profile?.suggestedScores || {
      str: 10,
      dex: 14,
      con: 12,
      int: 12,
      wis: 12,
      cha: 10
    };
    if (statMethod === 'standard') {
      return assignPoolByPriority(STANDARD_ARRAY, suggested);
    }
    if (statMethod === 'roll4d6') {
      return assignPoolByPriority(rolledPool, suggested);
    }
    if (statMethod === 'pointbuy') {
      return pointBuyScores;
    }
    return suggested;
  }, [statMethod, profile, rolledPool, pointBuyScores]);

  const pointBuyUsed = useMemo(() => {
    return Object.values(pointBuyScores).reduce(
      (acc, val) => acc + (POINT_BUY_COSTS[val] ?? 0),
      0
    );
  }, [pointBuyScores]);

  const adjustPointBuy = (attrKey, delta) => {
    setPointBuyScores((prev) => {
      const current = prev[attrKey] ?? 10;
      const next = current + delta;
      if (next < 8 || next > 15) return prev;
      const nextUsed =
        pointBuyUsed - (POINT_BUY_COSTS[current] ?? 0) + (POINT_BUY_COSTS[next] ?? 0);
      if (nextUsed > 27) return prev;
      return { ...prev, [attrKey]: next };
    });
  };

  const proficiencyBonus = Math.ceil(level / 4) + 1;
  const conMod = calcMod(activeScores.con);
  const dexMod = calcMod(activeScores.dex);
  const wisMod = calcMod(activeScores.wis);
  const strMod = calcMod(activeScores.str);
  const intMod = calcMod(activeScores.int);
  const chaMod = calcMod(activeScores.cha);

  const hitDieMax = parseHitDieMax(selectedBuild?.hitDie);
  const maxHp = Math.max(
    level,
    hitDieMax + conMod + (level - 1) * (Math.floor(hitDieMax / 2) + 1 + conMod)
  );
  const passivePerception =
    10 + wisMod + (skillProfs.includes('perception') ? proficiencyBonus : 0);

  const primaryAttrMod = useMemo(() => {
    const cls = (selectedBuild?.dndClass || '').toLowerCase();
    if (cls.includes('mago')) return intMod;
    if (cls.includes('hechicero') || cls.includes('brujo') || cls.includes('bardo') || cls.includes('paladín'))
      return Math.max(chaMod, strMod);
    if (cls.includes('pícaro') || cls.includes('monje') || cls.includes('explorador')) return dexMod;
    if (cls.includes('druida') || cls.includes('clérigo')) return wisMod;
    return Math.max(strMod, dexMod);
  }, [selectedBuild, intMod, chaMod, strMod, dexMod, wisMod]);

  const movePowerBonus = formatBonus(primaryAttrMod + proficiencyBonus);
  const primaryTypeEs = profile?.typesEs?.[0] || profile?.types?.[0] || 'Normal';

  const officialMoves = useMemo(() => {
    if (selectedBuild?.detailedMoves?.length) {
      return selectedBuild.detailedMoves;
    }
    return (selectedBuild?.signatureMoves || []).map((mv) =>
      parseMoveToOfficialFormat(mv, movePowerBonus, primaryTypeEs)
    );
  }, [selectedBuild, movePowerBonus, primaryTypeEs]);

  const toggleSavingThrow = (key) => {
    setSavingThrowProfs((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const toggleSkill = (id) => {
    setSkillProfs((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const currentStepData =
    characterCreationSteps.find((s) => s.stepNumber === activeStep) || characterCreationSteps[0];

  const currentPhaseInfo = LIVE_DEMO_PHASES.find((p) => p.phase === animPhase);

  return (
    <section className="page-content">
      <div style={{ textAlign: 'center', marginBottom: '35px' }}>
        <span className="pill-gold">Academia de Aventureros PokeD&D · Formato Oficial 2026</span>
        <h2 style={{ fontSize: '2.5em', marginTop: '10px' }}>
          Cómo Crear tu Hoja de Personaje e Historia
        </h2>
        <div className="divider" style={{ margin: '20px auto', maxWidth: '500px' }}></div>
        <p style={{ maxWidth: '820px', margin: '0 auto', fontSize: '1.15em' }}>
          Basado en la guía oficial de <strong>Hoja de Personaje PokeD&D 2026</strong>: aprende paso a
          paso cómo generar tus 6 bonificadores, marcar tus 18 habilidades, configurar Movimientos con{' '}
          <em>Move Power</em> y ver cómo se rellena la ficha en directo.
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
                onClick={() => {
                  setSelectedBackground(bg);
                  syncClassAndBackgroundDefaults(selectedBuild, bg);
                }}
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

      {/* PARTE 3: VISOR Y CONSTRUCTOR INTERACTIVO DE HOJA OFICIAL POKED&D 2026 */}
      <div id="visor-hoja-personaje" className="character-sheet-workbench">
        <div className="workbench-toolbar">
          <div>
            <h3 style={{ fontSize: '1.9em', color: 'var(--pergamino)' }}>
              📜 Hoja de Personaje Oficial PokeD&D 2026
            </h3>
            <p style={{ color: 'var(--pergamino-oscuro)' }}>
              Calcula automáticamente tus 18 habilidades, salvaciones, Move Power e inventario, o mira la demo en directo.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <label className="tooltip-toggle-label">
              <input
                type="checkbox"
                checked={showTooltips}
                onChange={(e) => setShowTooltips(e.target.checked)}
              />
              <span>🔍 Guía para nuevos</span>
            </label>

            <button
              type="button"
              className="btn-live-demo"
              onClick={isAnimating ? stopLiveFillAnimation : startLiveFillAnimation}
            >
              {isAnimating ? '⏹ Completar Ahora' : '▶ Ver Demo: Rellenar Hoja en Directo'}
            </button>

            <a
              href="/recursos/Editable-Hoja-de-personaje-PokeDnD-2026.pdf"
              download="Editable-Hoja-de-personaje-PokeDnD-2026.pdf"
              className="btn-download-pdf"
            >
              📥 Descargar PDF Editable
            </a>

            <button type="button" className="button-gold" onClick={() => window.print()}>
              <span>🖨️ Imprimir</span>
            </button>
          </div>
        </div>

        {/* BARRA DE PROGRESO DE ANIMACIÓN EN DIRECTO */}
        {(isAnimating || animPhase === 7) && (
          <div className={`live-fill-banner ${animPhase === 7 ? 'completed' : ''}`}>
            <div className="live-fill-top">
              <strong>
                {animPhase === 7
                  ? '✅ Hoja de Personaje PokeD&D 2026 completada y lista para jugar'
                  : `✨ Rellenando hoja en directo: ${currentPhaseInfo?.label || ''}`}
              </strong>
              {animPhase === 7 && (
                <button
                  type="button"
                  className="btn-outline-light-sm"
                  onClick={() => setAnimPhase(0)}
                >
                  Ocultar aviso
                </button>
              )}
            </div>
            <div className="live-progress-track">
              <div
                className="live-progress-fill"
                style={{ width: `${Math.min(100, Math.round((animPhase / 6) * 100))}%` }}
              />
            </div>
          </div>
        )}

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
              placeholder="Cargar cualquiera de los 1,025 Pokémon (ej. Umbreon, Mudkip, Dragonite, Gardevoir...)"
            />
            <button type="submit" className="btn-solid-gold-sm" disabled={loadingCustom}>
              {loadingCustom ? 'Cargando...' : 'Cargar Especie'}
            </button>
          </form>
        </div>

        {/* SELECTOR DE MÉTODO DE BONIFICADORES (PÁG. 4 DEL MANUAL DE HOJA) */}
        <div className="stat-method-bar">
          <div className="stat-method-buttons">
            <span style={{ color: 'var(--pergamino)', fontWeight: 'bold' }}>
              🎲 Método de Atributos:
            </span>
            {[
              { id: 'suggested', label: 'Sugerido (PokéAPI)' },
              { id: 'standard', label: 'Matriz Estándar (15,14,13,12,10,8)' },
              { id: 'roll4d6', label: 'Tirada 4d6 (Descartar menor)' },
              { id: 'pointbuy', label: 'Compra de Puntos (27 pts)' }
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                className={`stat-method-btn ${statMethod === m.id ? 'active' : ''}`}
                onClick={() => setStatMethod(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>

          {statMethod === 'roll4d6' && (
            <div className="stat-method-extra">
              <span>Pool actual: [{rolledPool.join(', ')}]</span>
              <button
                type="button"
                className="btn-solid-gold-sm"
                onClick={() => setRolledPool(roll4d6DropLowestPool())}
              >
                🎲 Volver a Tirar 4d6
              </button>
            </div>
          )}

          {statMethod === 'pointbuy' && (
            <div className="stat-method-extra">
              <span>
                Presupuesto usado: <strong>{pointBuyUsed} / 27 puntos</strong> (Restantes:{' '}
                <strong>{27 - pointBuyUsed}</strong>)
              </span>
            </div>
          )}
        </div>

        {/* LA HOJA DE PERSONAJE ESTILO PERGAMINO OFICIAL */}
        {profile && (
          <div className="dnd-parchment-sheet">
            {/* FASE 1: CABECERA E IDENTIDAD */}
            <div className={`dnd-sheet-top-banner ${getSectionAnimClass(1)}`}>
              <div className="dnd-sheet-avatar">
                <img src={profile.artworkUrl || profile.spriteUrl} alt={profile.displayName} />
              </div>

              <div className="dnd-sheet-title-fields">
                <div className="sheet-field-group">
                  <label>Nombre del Personaje</label>
                  <input
                    type="text"
                    value={isAnimating && animPhase === 1 ? typedName : characterName}
                    onChange={(e) => setCharacterName(e.target.value)}
                  />
                </div>
                <div className="sheet-field-group">
                  <label>Especie Pokémon (Raza y Tipo)</label>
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
                      if (found) {
                        setSelectedBuild(found);
                        syncClassAndBackgroundDefaults(found, selectedBackground);
                      }
                    }}
                  >
                    {(profile.recommendedBuilds || []).map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.dndClass} — {b.archetype}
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
                    onChange={(e) =>
                      setLevel(Math.max(1, Math.min(20, Number(e.target.value) || 1)))
                    }
                  />
                </div>
                <div className="sheet-field-group">
                  <label>Trasfondo de Historia</label>
                  <select
                    value={selectedBackground.id}
                    onChange={(e) => {
                      const bg = pokemonBackgrounds.find((item) => item.id === e.target.value);
                      if (bg) {
                        setSelectedBackground(bg);
                        syncClassAndBackgroundDefaults(selectedBuild, bg);
                      }
                    }}
                  >
                    {pokemonBackgrounds.map((bg) => (
                      <option key={bg.id} value={bg.id}>
                        {bg.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sheet-field-group">
                  <label>Alineamiento</label>
                  <select value={alignment} onChange={(e) => setAlignment(e.target.value)}>
                    {DND_ALIGNMENTS.map((al) => (
                      <option key={al} value={al}>
                        {al}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {showTooltips && (
              <div className="sheet-coach-note">
                🎓 <strong>Rasgos Principales:</strong> En PokeD&D tu Especie Pokémon aporta el tipo
                elemental y pasiva natural; tu Clase define tus Salvaciones y Dados de Golpe; tu
                Trasfondo marca tu historia e Hito de Evolución.
              </div>
            )}

            {/* FASE 2: LOS 6 BONIFICADORES PRINCIPALES */}
            <div className={`ability-scores-strip ${getSectionAnimClass(2)}`} style={{ marginTop: '20px' }}>
              {ATTR_LIST.map((attr, idx) => {
                const val = activeScores[attr.k] ?? 10;
                return (
                  <div
                    key={attr.k}
                    className={`ability-box ${animPhase === 2 ? 'stat-pop-animate' : ''}`}
                    style={animPhase === 2 ? { animationDelay: `${idx * 110}ms` } : undefined}
                  >
                    <span className="ability-label">{attr.name}</span>
                    <strong className="ability-score">{val}</strong>
                    <span className="ability-mod">Mod: {formatMod(val)}</span>

                    {statMethod === 'pointbuy' && (
                      <div className="point-buy-controls">
                        <button
                          type="button"
                          onClick={() => adjustPointBuy(attr.k, -1)}
                          disabled={val <= 8}
                          aria-label={`Reducir ${attr.name}`}
                        >
                          −
                        </button>
                        <button
                          type="button"
                          onClick={() => adjustPointBuy(attr.k, 1)}
                          disabled={val >= 15 || pointBuyUsed >= 27}
                          aria-label={`Aumentar ${attr.name}`}
                        >
                          +
                        </button>
                      </div>
                    )}

                    {showTooltips && <small className="ability-mini-tip">{attr.tip}</small>}
                  </div>
                );
              })}
            </div>

            {/* FASE 3: ESTADÍSTICAS BÁSICAS DE COMBATE Y SALVACIÓN DE MUERTE */}
            <div className={`dnd-combat-vitals-row ${getSectionAnimClass(3)}`}>
              <div className="vital-badge-box">
                <span className="vital-title">🛡️ Clase de Armadura (CA)</span>
                <strong>{profile.baseArmorClass}</strong>
                <small>{selectedBuild?.naturalArmorFormula || 'Armadura Natural'}</small>
              </div>
              <div className="vital-badge-box">
                <span className="vital-title">❤️ Puntos de Vida (PV)</span>
                <strong>{maxHp} PV</strong>
                <small>
                  Dados de Golpe: {level}
                  {selectedBuild?.hitDie?.replace('1', '') || 'd8'}
                </small>
              </div>
              <div className="vital-badge-box">
                <span className="vital-title">⚡ Iniciativa</span>
                <strong>{formatBonus(dexMod)}</strong>
                <small>Modificador de DES</small>
              </div>
              <div className="vital-badge-box">
                <span className="vital-title">👟 Velocidad</span>
                <strong>{profile.speedFeet} pies</strong>
                <small>{Math.round(profile.speedFeet / 5)} casillas (5 pies c/u)</small>
              </div>
              <div className="vital-badge-box">
                <span className="vital-title">🌟 Competencia / Perc. Pasiva</span>
                <strong>
                  +{proficiencyBonus} <span style={{ fontSize: '0.65em' }}>| {passivePerception}</span>
                </strong>
                <small>Bono Competencia | Percepción Pasiva</small>
              </div>
            </div>

            {/* SALVACIÓN Y MUERTE (PÁG. 9 DEL MANUAL) */}
            <div className={`death-saves-strip ${getSectionAnimClass(3)}`}>
              <span>
                <strong>💀 Salvación y Muerte</strong> (cuando llegas a 0 PV):
              </span>
              <div className="death-saves-group">
                <span className="death-label-ok">Éxitos:</span>
                {[1, 2, 3].map((n) => (
                  <button
                    key={`ok-${n}`}
                    type="button"
                    className={`death-pip ${deathSaves.successes >= n ? 'ok-active' : ''}`}
                    onClick={() =>
                      setDeathSaves((prev) => ({
                        ...prev,
                        successes: prev.successes === n ? n - 1 : n
                      }))
                    }
                    aria-label={`Éxito de salvación ${n}`}
                  >
                    ✓
                  </button>
                ))}
              </div>
              <div className="death-saves-group">
                <span className="death-label-fail">Fallos:</span>
                {[1, 2, 3].map((n) => (
                  <button
                    key={`fail-${n}`}
                    type="button"
                    className={`death-pip ${deathSaves.failures >= n ? 'fail-active' : ''}`}
                    onClick={() =>
                      setDeathSaves((prev) => ({
                        ...prev,
                        failures: prev.failures === n ? n - 1 : n
                      }))
                    }
                    aria-label={`Fallo de salvación ${n}`}
                  >
                    ✕
                  </button>
                ))}
              </div>
            </div>

            {/* FASE 4: TIRADAS DE SALVACIÓN Y LAS 18 HABILIDADES OFICIALES */}
            <div className={`saves-and-skills-grid ${getSectionAnimClass(4)}`}>
              <div className="dnd-sheet-col">
                <h4>🛡️ Tiradas de Salvación</h4>
                {showTooltips && (
                  <p className="sheet-mini-help">
                    Tira 1d20 + modificador para resistir trampas o conjuros. Las marcadas suman tu{' '}
                    <strong>+{proficiencyBonus}</strong> de competencia.
                  </p>
                )}
                <div className="saves-list">
                  {ATTR_LIST.map((attr) => {
                    const isProf = savingThrowProfs.includes(attr.k);
                    const total = calcMod(activeScores[attr.k]) + (isProf ? proficiencyBonus : 0);
                    return (
                      <label key={attr.k} className={`prof-row ${isProf ? 'is-prof' : ''}`}>
                        <input
                          type="checkbox"
                          checked={isProf}
                          onChange={() => toggleSavingThrow(attr.k)}
                        />
                        <span className="prof-bonus-pill">{formatBonus(total)}</span>
                        <span>{attr.name}</span>
                      </label>
                    );
                  })}
                </div>

                <h4 style={{ marginTop: '20px' }}>🧬 Rasgo de Especie y Sinergias</h4>
                <p style={{ fontSize: '0.92em', marginBottom: '8px' }}>
                  <strong>Pasiva de Especie:</strong> {profile.speciesTrait}
                </p>
                <ul className="sheet-moves-list" style={{ fontSize: '0.9em' }}>
                  {(selectedBuild?.dndSynergies || []).map((syn, i) => (
                    <li key={i}>{syn}</li>
                  ))}
                </ul>
              </div>

              <div className="dnd-sheet-col">
                <h4>🎯 Las 18 Habilidades Oficiales (Marca tus Competencias)</h4>
                {showTooltips && (
                  <p className="sheet-mini-help">
                    Cada habilidad usa su atributo base + tu bono de competencia (+{proficiencyBonus}) si está marcada.
                  </p>
                )}
                <div className="skills-18-grid">
                  {DND_SKILLS.map((skill) => {
                    const isProf = skillProfs.includes(skill.id);
                    const total = calcMod(activeScores[skill.attr]) + (isProf ? proficiencyBonus : 0);
                    return (
                      <label
                        key={skill.id}
                        className={`prof-row skill-row ${isProf ? 'is-prof' : ''}`}
                        title={skill.desc}
                      >
                        <input
                          type="checkbox"
                          checked={isProf}
                          onChange={() => toggleSkill(skill.id)}
                        />
                        <span className="prof-bonus-pill">{formatBonus(total)}</span>
                        <span className="skill-name-text">
                          {skill.name} <small>({skill.abbr})</small>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* FASE 5: ATAQUES BÁSICOS Y MOVIMIENTOS POKÉMON (FORMATO OFICIAL) */}
            <div className={`dnd-sheet-col ${getSectionAnimClass(5)}`} style={{ marginTop: '22px' }}>
              <h4>⚔️ Ataques Básicos y Movimientos Pokémon (Exclusivo PokeD&D)</h4>
              {showTooltips && (
                <p className="sheet-mini-help">
                  Según el manual oficial: cada movimiento incluye <strong>Rango</strong>, <strong>Tiempo</strong>,{' '}
                  <strong>Move Power</strong> (bono al d20: {movePowerBonus}), <strong>Daño</strong> y{' '}
                  <strong>Efecto Adicional</strong>.
                </p>
              )}

              <div className="basic-attacks-table-wrap">
                <table className="basic-attacks-table">
                  <thead>
                    <tr>
                      <th>Arma / Ataque Básico</th>
                      <th>Bonif. Ataque</th>
                      <th>Daño / Tipo</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{equipment.mainWeapon}</td>
                      <td><strong>{movePowerBonus}</strong></td>
                      <td>1d8 {formatBonus(primaryAttrMod)} ({primaryTypeEs})</td>
                    </tr>
                    <tr>
                      <td>{equipment.secondaryWeapon}</td>
                      <td><strong>{formatBonus(dexMod + proficiencyBonus)}</strong></td>
                      <td>1d6 {formatBonus(dexMod)} (Cortante / Distancia)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="official-moves-grid">
                {officialMoves.map((mv, idx) => (
                  <div key={`${mv.name}-${idx}`} className="official-move-card">
                    <div className="move-card-head">
                      <strong>⚡ {mv.name}</strong>
                      <span className="move-power-badge">Move Power: {mv.movePower}</span>
                    </div>
                    <div className="move-card-meta">
                      <span>📏 Rango: {mv.range}</span>
                      <span>⏱️ Tiempo: {mv.castingTime}</span>
                      <span>💥 Daño: {mv.damage}</span>
                    </div>
                    <p className="move-card-desc">{mv.description}</p>
                    <p className="move-card-effect">
                      <strong>✨ Efecto Adicional:</strong> {mv.additionalEffect}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* FASE 6: INVENTARIO EQUIPADO, MOCHILA E HISTORIA / EVOLUCIÓN */}
            <div className={`dnd-sheet-columns ${getSectionAnimClass(6)}`}>
              <div className="dnd-sheet-col">
                <h4>🎒 Inventario Equipado y Mochila</h4>
                <div className="equipment-fields-grid">
                  <div className="sheet-field-group">
                    <label>Arma / Foco Principal</label>
                    <input
                      type="text"
                      value={equipment.mainWeapon}
                      onChange={(e) => setEquipment({ ...equipment, mainWeapon: e.target.value })}
                    />
                  </div>
                  <div className="sheet-field-group">
                    <label>Arma Secundaria</label>
                    <input
                      type="text"
                      value={equipment.secondaryWeapon}
                      onChange={(e) =>
                        setEquipment({ ...equipment, secondaryWeapon: e.target.value })
                      }
                    />
                  </div>
                  <div className="sheet-field-group">
                    <label>Armadura / Defensa</label>
                    <input
                      type="text"
                      value={equipment.armor}
                      onChange={(e) => setEquipment({ ...equipment, armor: e.target.value })}
                    />
                  </div>
                  <div className="sheet-field-group">
                    <label>Prenda o Reliquia Mágica</label>
                    <input
                      type="text"
                      value={equipment.trinket}
                      onChange={(e) => setEquipment({ ...equipment, trinket: e.target.value })}
                    />
                  </div>
                </div>
                <label style={{ display: 'block', fontWeight: 'bold', marginTop: '12px', marginBottom: '4px' }}>
                  🧰 Mochila, Bayas y Riquezas:
                </label>
                <textarea
                  rows="3"
                  value={equipment.packItems}
                  onChange={(e) => setEquipment({ ...equipment, packItems: e.target.value })}
                  style={{ width: '100%' }}
                />
              </div>

              <div className="dnd-sheet-col">
                <h4>📖 Historia del Personaje, Trasfondo e Hito de Evolución</h4>
                <div className="sheet-story-box">
                  <p>
                    <strong>Trasfondo Elegido:</strong> {selectedBackground.name}
                  </p>
                  <p>
                    <strong>Habilidades del Trasfondo:</strong> {selectedBackground.skills}
                  </p>
                  <p style={{ marginTop: '10px' }}>
                    <strong>🌟 Condición para Evolucionar (Hito Narrativo):</strong>{' '}
                    {selectedBackground.evolutionMilestone}
                  </p>
                </div>

                <label
                  style={{ display: 'block', fontWeight: 'bold', marginTop: '15px', marginBottom: '6px' }}
                >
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
