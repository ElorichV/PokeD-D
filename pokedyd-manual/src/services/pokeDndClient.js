import { CURATED_POKEMON_PROFILES, TYPE_LABELS_ES } from '../data/curatedPokemonBuilds';

const DOTNET_API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5266/api/pokemondnd';
const POKEAPI_BASE = 'https://pokeapi.co/api/v2';

let cachedFullIndex = null;
const profileCache = new Map();

function formatPokemonName(raw = '') {
  if (!raw) return '';
  return raw
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function toDndScore(pokeStat = 70) {
  return Math.max(8, Math.min(18, Math.round(8 + (pokeStat - 45) / 8.5)));
}

export function buildDynamicDndProfileFromPokeApi(pokeData) {
  const id = pokeData.id;
  const rawName = (pokeData.name || '').toLowerCase();

  if (CURATED_POKEMON_PROFILES[rawName]) {
    return CURATED_POKEMON_PROFILES[rawName];
  }

  const displayName = formatPokemonName(rawName);
  const types = (pokeData.types || []).map((t) => t.type?.name).filter(Boolean);
  const typesEs = types.map((t) => TYPE_LABELS_ES[t] || formatPokemonName(t));
  const typeLabel = typesEs.join(' / ') || 'Normal';

  const baseStats = {};
  (pokeData.stats || []).forEach((s) => {
    if (s.stat?.name) {
      baseStats[s.stat.name] = s.base_stat;
    }
  });

  const hp = baseStats.hp ?? 70;
  const atk = baseStats.attack ?? 70;
  const def = baseStats.defense ?? 70;
  const spAtk = baseStats['special-attack'] ?? 70;
  const spDef = baseStats['special-defense'] ?? 70;
  const spd = baseStats.speed ?? 70;

  const suggestedScores = {
    str: toDndScore(atk),
    dex: toDndScore(spd),
    con: toDndScore(Math.round(hp * 0.55 + def * 0.45)),
    int: toDndScore(spAtk),
    wis: toDndScore(spDef),
    cha: toDndScore(Math.round(spAtk * 0.6 + spDef * 0.4))
  };

  const dexMod = Math.floor((suggestedScores.dex - 10) / 2);
  const speedFeet = spd >= 105 ? 40 : spd >= 75 ? 35 : spd >= 45 ? 30 : 25;
  const baseArmorClass =
    def >= 110
      ? 17
      : def >= 85
      ? 14 + Math.min(2, Math.max(0, dexMod))
      : 12 + Math.max(0, dexMod);

  const abilities = (pokeData.abilities || [])
    .map((a) => formatPokemonName(a.ability?.name))
    .filter(Boolean);

  const sampleMoves = (pokeData.moves || [])
    .slice(0, 4)
    .map((m) => formatPokemonName(m.move?.name))
    .filter(Boolean);

  const move1 = sampleMoves[0] || `Golpe ${typesEs[0] || 'Elemental'}`;
  const move2 = sampleMoves[1] || `Pulso ${typesEs[0] || 'Místico'}`;
  const move3 = sampleMoves[2] || 'Defensa Natural';

  const isPhysical = atk >= spAtk;
  const isFast = spd >= 85;
  const isTank = def >= 95 || hp >= 95;
  const hasDarkOrGhost = types.includes('ghost') || types.includes('dark');
  const hasFighting = types.includes('fighting');
  const hasFairyOrPsychic = types.includes('fairy') || types.includes('psychic');

  const recommendedBuilds = [];

  if (isPhysical && isFast) {
    recommendedBuilds.push({
      id: `${rawName}-assassin-monk`,
      title: hasFighting
        ? `${displayName} Monje del Camino Marcial`
        : `${displayName} Pícaro Asesino / Espadachín`,
      dndClass: hasFighting ? 'Monje' : 'Pícaro',
      archetype: hasFighting ? 'Camino de la Mano Abierta / Aura' : 'Asesino (Assassin)',
      role: 'Daño Crítico y Alta Velocidad',
      difficulty: 'Fácil (Ideal para empezar)',
      isMostPopular: true,
      summary: `Aprovecha el alto Ataque (${atk}) y Velocidad (${spd}) de ${displayName} para golpear primero en cada combate, aplicar daño adicional por precisión y salir del alcance enemigo.`,
      primaryStats: 'Destreza > Constitución > Sabiduría',
      naturalArmorFormula: `CA ${baseArmorClass} (Agilidad Natural)`,
      hitDie: '1d8',
      signatureMoves: [
        `${move1} (Ataque principal con +3d6 de Ataque Furtivo o Artes Marciales)`,
        `${move2} (Acción adicional táctica / Movilidad)`,
        'Evasión Instintiva (Reacción: reduce a la mitad el daño de área)'
      ],
      dndSynergies: [
        'Acción Astuta / Paso del Viento para reposicionarte gratis cada turno.',
        `Afinidad ${typeLabel}: Tus ataques naturales superan resistencias no mágicas.`
      ],
      roleplayHook: `Un explorador veloz de naturaleza ${typeLabel} que resuelve los combates antes de que el enemigo desenfunde.`
    });
  } else if (!isPhysical) {
    recommendedBuilds.push({
      id: `${rawName}-caster`,
      title: hasFairyOrPsychic
        ? `${displayName} Clérigo / Hechicero Astral`
        : `${displayName} Mago Evocador / Hechicero Elemental`,
      dndClass: hasFairyOrPsychic ? 'Hechicero / Clérigo' : 'Mago / Hechicero',
      archetype: `Dominio Elemental (${typeLabel})`,
      role: 'Lanzador de Conjuros y Control a Distancia',
      difficulty: 'Fácil (Ideal para empezar)',
      isMostPopular: true,
      summary: `Convierte el notable Ataque Especial (${spAtk}) de ${displayName} en potentes ataques mágicos a distancia de tipo ${typeLabel}, controlando el terreno y apoyando al grupo.`,
      primaryStats: 'Inteligencia o Carisma > Constitución > Destreza',
      naturalArmorFormula: `CA ${baseArmorClass} (Barrera Elemental)`,
      hitDie: '1d6 / 1d8',
      signatureMoves: [
        `${move1} (Truco a 90 pies: 1d10 de daño ${typeLabel})`,
        `${move2} (Explosión en área de 15 pies: 3d8 de daño ${typeLabel})`,
        `${move3} (Escudo o apoyo táctico como reacción)`
      ],
      dndSynergies: [
        'Esculpir Conjuros / Metamagia: Evita dañar a tus aliados con ataques en área.',
        `Resistencia innata asociada a su herencia ${typeLabel}.`
      ],
      roleplayHook: `Un estudioso o canalizador innato de la energía ${typeLabel} que domina el campo desde la retaguardia.`
    });
  } else {
    recommendedBuilds.push({
      id: `${rawName}-vanguard`,
      title: hasDarkOrGhost
        ? `${displayName} Paladín Caído (Rompejuramentos)`
        : `${displayName} Paladín / Guerrero de Vanguardia`,
      dndClass: 'Paladín / Guerrero',
      archetype: hasDarkOrGhost ? 'Rompejuramentos / Venganza' : 'Juramento de Devoción / Maestro de Batalla',
      role: 'Combatiente de Primera Línea',
      difficulty: 'Fácil (Ideal para empezar)',
      isMostPopular: true,
      summary: `Con Ataque (${atk}) y Defensa (${def}), ${displayName} brilla en primera línea protegiendo al escuadrón y descargando golpes potenciados con energía ${typeLabel}.`,
      primaryStats: 'Fuerza > Constitución > Carisma',
      naturalArmorFormula: `CA ${baseArmorClass} (Coraza Natural)`,
      hitDie: '1d10',
      signatureMoves: [
        `${move1} + Golpe Divino Elemental (+2d8 daño ${typeLabel})`,
        `${move2} (Embate que derriba o empuja 10 pies)`,
        'Postura Defensiva (+2 CA mientras protege a un aliado)'
      ],
      dndSynergies: [
        'Ataque Extra y Tomar Aliento / Imposición de Manos.',
        'Ventaja en pruebas de Fuerza y resistencia en la línea frontal.'
      ],
      roleplayHook: `Un guardián leal de tipo ${typeLabel} que jamás da un paso atrás ante el peligro.`
    });
  }

  recommendedBuilds.push({
    id: `${rawName}-secondary`,
    title: isTank
      ? `${displayName} Coloso Bárbaro / Druida Guardián`
      : `${displayName} Explorador / Brujo Híbrido`,
    dndClass: isTank ? 'Bárbaro / Druida' : 'Explorador / Brujo',
    archetype: isTank ? 'Senda del Tótem / Círculo de la Tierra' : 'Acechador en la Penumbra / Filo Maldito',
    role: isTank ? 'Tanque Implacable y Control' : 'Versátil Cerca y Distancia',
    difficulty: 'Intermedia',
    isMostPopular: false,
    summary: `Segunda opción muy popular para jugadores que quieren explotar el lado más táctico de ${displayName}, combinando aguante (${hp} PS base) con habilidades de exploración y estados alterados.`,
    primaryStats: isTank ? 'Constitución > Fuerza > Sabiduría' : 'Destreza > Carisma o Sabiduría > Constitución',
    naturalArmorFormula: `CA ${Math.max(14, baseArmorClass)}`,
    hitDie: isTank ? '1d12' : '1d10',
    signatureMoves: [
      `${move2} (Ataque con efecto secundario o control de zona)`,
      'Marca del Cazador / Furia Elemental (+daño en cada impacto)',
      'Instinto de Supervivencia (Ventaja en Iniciativa y Percepción)'
    ],
    dndSynergies: [
      'Gran versatilidad tanto en mazmorras como en combates largos.',
      `Uso creativo de sus rasgos ${typeLabel} fuera de combate.`
    ],
    roleplayHook: `Un aventurero curtido en tierras salvajes que adapta su estilo a cualquier desafío.`
  });

  recommendedBuilds.push({
    id: `${rawName}-support-specialist`,
    title: `${displayName} Bardo / Especialista de Gremio`,
    dndClass: 'Bardo / Guerrero Maestro de Batalla',
    archetype: 'Colegio del Valor / Táctico de Escuadrón',
    role: 'Apoyo Ofensivo y Sinergia Grupal',
    difficulty: 'Intermedia',
    isMostPopular: false,
    summary: `Ideal si juegas en un grupo grande: ${displayName} coordina los turnos de sus compañeros, otorga dados de bonificación con Refuerzo y remata objetivos debilitados.`,
    primaryStats: 'Carisma o Destreza > Constitución > Sabiduría',
    naturalArmorFormula: `CA ${baseArmorClass}`,
    hitDie: '1d8',
    signatureMoves: [
      'Refuerzo / Helping Hand (+1d6 a la tirada de un aliado)',
      `${move1} Táctico (Otorga ventaja al siguiente aliado que ataque al mismo enemigo)`,
      'Grito de Guerra / Rugido (Desmoraliza a los enemigos cercanos)'
    ],
    dndSynergies: [
      'Inspiración en combate + Competencia en múltiples habilidades sociales y de exploración.'
    ],
    roleplayHook: `El alma estratégica del equipo: siempre tiene un plan para que todos brillen.`
  });

  return {
    id,
    name: rawName,
    displayName,
    spriteUrl:
      pokeData.sprites?.front_default ||
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
    artworkUrl:
      pokeData.sprites?.other?.['official-artwork']?.front_default ||
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    types,
    typesEs,
    speciesTrait: `Habilidad Innata (${abilities[0] || 'Instinto Pokémon'}): Otorga afinidad natural con el elemento ${typeLabel} y ventaja en tiradas ambientales afines.`,
    speedFeet,
    baseArmorClass,
    suggestedScores,
    baseStats,
    recommendedBuilds,
    beginnerTip: `Si es tu primera vez jugando a ${displayName}, te recomendamos empezar con "${recommendedBuilds[0].title}": es directo, divertido y aprovecha al máximo sus estadísticas.`
  };
}

export async function fetchFullPokedexCatalog() {
  if (cachedFullIndex) {
    return cachedFullIndex;
  }

  try {
    const res = await fetch(`${POKEAPI_BASE}/pokemon?limit=1025&offset=0`);
    if (!res.ok) throw new Error('Error al consultar PokeAPI');
    const data = await res.json();

    cachedFullIndex = (data.results || []).map((entry, idx) => {
      const parts = (entry.url || '').replace(/\/$/, '').split('/');
      const id = Number(parts[parts.length - 1]) || idx + 1;
      const name = entry.name;
      const curated = CURATED_POKEMON_PROFILES[name];

      return {
        id,
        name,
        displayName: formatPokemonName(name),
        spriteUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
        artworkUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
        types: curated ? curated.types : [],
        typesEs: curated ? curated.typesEs : [],
        featuredBuildTitle: curated
          ? curated.recommendedBuilds[0]?.title
          : 'Ver 3 Builds D&D Recomendadas',
        hasCuratedBuilds: Boolean(curated)
      };
    });

    return cachedFullIndex;
  } catch {
    return Object.values(CURATED_POKEMON_PROFILES).map((p) => ({
      id: p.id,
      name: p.name,
      displayName: p.displayName,
      spriteUrl: p.spriteUrl,
      artworkUrl: p.artworkUrl,
      types: p.types,
      typesEs: p.typesEs,
      featuredBuildTitle: p.recommendedBuilds[0]?.title,
      hasCuratedBuilds: true
    }));
  }
}

export async function fetchPokemonDndProfile(nameOrId) {
  const key = String(nameOrId || '').trim().toLowerCase();
  if (!key) return null;

  if (CURATED_POKEMON_PROFILES[key]) {
    return CURATED_POKEMON_PROFILES[key];
  }

  if (profileCache.has(key)) {
    return profileCache.get(key);
  }

  // 1. Try local .NET API (PokeDND) first with fast timeout
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1800);
    const apiRes = await fetch(`${DOTNET_API_BASE}/pokemon/${encodeURIComponent(key)}`, {
      signal: controller.signal
    });
    clearTimeout(timer);
    if (apiRes.ok) {
      const dto = await apiRes.json();
      if (CURATED_POKEMON_PROFILES[dto.name]) {
        return CURATED_POKEMON_PROFILES[dto.name];
      }
      profileCache.set(key, dto);
      return dto;
    }
  } catch {
    // Fallback to direct PokeAPI query below
  }

  // 2. Direct PokeAPI lookup + Dynamic D&D Build Engine
  const pokeRes = await fetch(`${POKEAPI_BASE}/pokemon/${encodeURIComponent(key)}`);
  if (!pokeRes.ok) {
    throw new Error(`No se encontró el Pokémon "${nameOrId}" en la Pokédex.`);
  }
  const pokeData = await pokeRes.json();
  const profile = buildDynamicDndProfileFromPokeApi(pokeData);
  profileCache.set(key, profile);
  profileCache.set(String(profile.id), profile);
  return profile;
}
