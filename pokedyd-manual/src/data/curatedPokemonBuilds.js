export const TYPE_LABELS_ES = {
  normal: 'Normal',
  fire: 'Fuego',
  water: 'Agua',
  grass: 'Planta',
  electric: 'Eléctrico',
  ice: 'Hielo',
  fighting: 'Lucha',
  poison: 'Veneno',
  ground: 'Tierra',
  flying: 'Volador',
  psychic: 'Psíquico',
  bug: 'Bicho',
  rock: 'Roca',
  ghost: 'Fantasma',
  dragon: 'Dragón',
  dark: 'Siniestro',
  steel: 'Acero',
  fairy: 'Hada'
};

export const CURATED_POKEMON_PROFILES = {
  pikachu: {
    id: 25,
    name: 'pikachu',
    displayName: 'Pikachu',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
    artworkUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
    types: ['electric'],
    typesEs: ['Eléctrico'],
    speciesTrait: 'Electricidad Estática: Si un enemigo te golpea cuerpo a cuerpo, tira 1d6; con 5-6 queda Paralizado hasta el inicio de su próximo turno.',
    speedFeet: 35,
    baseArmorClass: 14,
    suggestedScores: { str: 8, dex: 16, con: 12, int: 16, wis: 12, cha: 15 },
    baseStats: { hp: 35, attack: 55, defense: 40, 'special-attack': 50, 'special-defense': 50, speed: 90 },
    beginnerTip: '¡El ejemplo clásico para nuevos jugadores! Si es tu primera vez en D&D, elígele como Mago Evocador: podrás lanzar Rayos y Chispazos en área sin miedo a electrocutar a tus compañeros.',
    recommendedBuilds: [
      {
        id: 'pikachu-wizard',
        title: 'Pikachu Mago Evocador (La Idea Más Común)',
        dndClass: 'Mago',
        archetype: 'Escuela de Evocación',
        role: 'Artillero Mágico a Distancia',
        difficulty: 'Muy Fácil (Ideal 1ª Partida)',
        isMostPopular: true,
        summary: 'La build más popular para empezar. Canaliza electricidad en forma de hechizos precisos y usa "Esculpir Conjuros" para que tus descargas de área jamás dañen a tus aliados.',
        primaryStats: 'Inteligencia (16) > Destreza (16) > Constitución (12)',
        naturalArmorFormula: '13 + Mod. Destreza (Armadura de Mago Eléctrica)',
        hitDie: '1d6',
        signatureMoves: [
          'Impactrueno (Truco: 1d10 eléctrico a 120 pies, impide reacciones)',
          'Rayo / Thunderbolt (Conjuro Nv. 3: Línea de 100 pies, 8d6 eléctrico)',
          'Onda Trueno (Conjuro Nv. 1: Paraliza objetivos en un cubo de 15 pies)',
          'Ataque Rápido (Reacción / Paso Brumoso eléctrico de 30 pies)'
        ],
        dndSynergies: [
          'Esculpir Conjuros: Tus aliados pasan automáticamente sus salvaciones contra tus ataques eléctricos.',
          'Truco Potente: Tus Impactruenos hacen mitad de daño incluso si el enemigo esquiva.'
        ],
        roleplayHook: 'Un aprendiz curioso que guarda un antiguo grimorio de tormentas y usa sus chispas para iluminar mazmorras.'
      },
      {
        id: 'pikachu-sorcerer',
        title: 'Pikachu Hechicero de la Tormenta',
        dndClass: 'Hechicero',
        archetype: 'Hechicería de la Tormenta',
        role: 'Movilidad Aérea y Explosión',
        difficulty: 'Fácil',
        isMostPopular: false,
        summary: 'En lugar de estudiar magia, la tormenta corre por tus venas. Cada vez que lanzas un ataque eléctrico, levitas 10 pies rodeado de chispas sin provocar ataques de oportunidad.',
        primaryStats: 'Carisma (16) > Destreza (16) > Constitución (13)',
        naturalArmorFormula: '12 + Mod. Destreza',
        hitDie: '1d6',
        signatureMoves: [
          'Bola Voltio (Conjuro con Metamagia Acelerada)',
          'Chispazo (Estallido alrededor tuyo al volar)',
          'Placaje Eléctrico (Descarga máxima de alto riesgo)'
        ],
        dndSynergies: [
          'Magia Tempestuosa: Vuelas 10 pies gratis antes o después de lanzar un conjuro.',
          'Conjuro Gemelo: Golpea a dos enemigos distintos con un mismo Rayo.'
        ],
        roleplayHook: 'Nacido durante una tormenta legendaria; cuando se emociona o se enfada, saltan chispas de sus mejillas.'
      },
      {
        id: 'pikachu-rogue',
        title: 'Pikachu Pícaro Veloz (Estilo Físico)',
        dndClass: 'Pícaro',
        archetype: 'Espadachín / Embaucador Arcano',
        role: 'Golpe y Fuga Cuerpo a Cuerpo',
        difficulty: 'Intermedia',
        isMostPopular: false,
        summary: 'Para quienes prefieren un Pikachu ágil que corre por el campo, salta sobre el enemigo con Cola Férrea y escapa antes de que puedan tocarlo.',
        primaryStats: 'Destreza (17) > Carisma (14) > Constitución (12)',
        naturalArmorFormula: '12 + Mod. Destreza',
        hitDie: '1d8',
        signatureMoves: [
          'Cola Férrea (Ataque cuerpo a cuerpo con Ataque Furtivo +3d6)',
          'Doble Equipo (Esquiva Asombrosa: reduce el daño recibido a la mitad)',
          'Sorpresa / Fake Out (Ventaja garantizada en el primer turno)'
        ],
        dndSynergies: [
          'Movilidad Audaz: Si atacas a un enemigo, no puede hacerte ataques de oportunidad al retirarte.',
          'Acción Astuta: Correr, Destrabarse o Esconderse como acción adicional.'
        ],
        roleplayHook: 'Un mensajero relámpago del gremio capaz de colarse por cualquier conducto o cerradura.'
      }
    ]
  },

  scizor: {
    id: 212,
    name: 'scizor',
    displayName: 'Scizor',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/212.png',
    artworkUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/212.png',
    types: ['bug', 'steel'],
    typesEs: ['Bicho', 'Acero'],
    speciesTrait: 'Experto (Technician) + Exoesqueleto de Acero: Tus ataques rápidos de base baja suman +2 al daño fijo y tienes inmunidad al daño de Veneno. CA natural mínima de 17.',
    speedFeet: 35,
    baseArmorClass: 18,
    suggestedScores: { str: 16, dex: 16, con: 15, int: 10, wis: 12, cha: 14 },
    baseStats: { hp: 70, attack: 130, defense: 100, 'special-attack': 55, 'special-defense': 80, speed: 65 },
    beginnerTip: 'Scizor es uno de los Pokémon más versátiles: si quieres aguantar todo y pegar durísimo, elígelo Paladín; si quieres emboscar desde las sombras y borrar jefes en el turno 1, elígelo Pícaro Asesino.',
    recommendedBuilds: [
      {
        id: 'scizor-paladin',
        title: 'Scizor Paladín del Acero Vengador',
        dndClass: 'Paladín',
        archetype: 'Juramento de Venganza',
        role: 'Duelista Blindado / Caza-Jefes',
        difficulty: 'Fácil (Muy Recomendado)',
        isMostPopular: true,
        summary: 'Aprovecha el blindaje natural de tipo Acero (CA 18+) y marca al enemigo más peligroso con Voto de Enemistad para descargar Puños Bala cargados con Golpe Divino.',
        primaryStats: 'Fuerza (16) > Carisma (14) > Constitución (15)',
        naturalArmorFormula: '18 (Coraza de Acero Completa)',
        hitDie: '1d10',
        signatureMoves: [
          'Puño Bala + Golpe Divino (Ataque prioritario + 2d8 daño radiante/acero)',
          'Defensa Férrea (Escudo de Fe: +2 CA adicional hasta CA 20)',
          'Tijera X (Doble corte cruzado con Ataque Extra)',
          'Voto de Enemistad (Ventaja en todos tus ataques contra el jefe)'
        ],
        dndSynergies: [
          'Armadura Natural de Acero: Solo tiene vulnerabilidad al Fuego, pero resiste 8 tipos elementales.',
          'Paso Brumoso / Impulso Alado: Te teletransportas en línea recta hacia tu presa.'
        ],
        roleplayHook: 'Un caballero carmesí silencioso que juró proteger a los débiles tras sobrevivir a un incendio forestal.'
      },
      {
        id: 'scizor-assassin',
        title: 'Scizor Asesino Relámpago',
        dndClass: 'Pícaro',
        archetype: 'Asesino (Assassin)',
        role: 'Emboscada Letal / Daño Crítico',
        difficulty: 'Intermedia',
        isMostPopular: true,
        summary: 'Una interpretación letal: usa sus alas para impulsarse a velocidad supersónica antes de que el enemigo reaccione, logrando un golpe crítico automático en el primer asalto.',
        primaryStats: 'Destreza (17) > Constitución (14) > Sabiduría (12)',
        naturalArmorFormula: '15 + Mod. Destreza (Aleación Ligera)',
        hitDie: '1d8',
        signatureMoves: [
          'Puño Bala Furtivo (Ataque con prioridad + 4d6 de Ataque Furtivo)',
          'Danza Espada (Acción adicional: prepara un golpe con ventaja y +Mod. DES al daño)',
          'Ida y Vuelta / U-Turn (Golpea y se retira 30 pies sin provocar reacciones)',
          'Tajo Umbrío (Crítico ampliado con 19-20)'
        ],
        dndSynergies: [
          'Asesinato: Ventaja en el turno 1 contra quien no haya actuado, y todo impacto a sorprendidos es Crítico automático.',
          'Evasión: Si te lanzan una Bola de Fuego y pasas la salvación de Destreza, ¡recibes 0 de daño!'
        ],
        roleplayHook: 'Un cazarrecompensas de élite cuyas tenazas cortan el acero antes de que se escuche el zumbido de sus alas.'
      },
      {
        id: 'scizor-battlemaster',
        title: 'Scizor Guerrero Maestro de Batalla',
        dndClass: 'Guerrero',
        archetype: 'Maestro de Batalla (Battle Master)',
        role: 'Control Táctico y Contraataque',
        difficulty: 'Fácil',
        isMostPopular: false,
        summary: 'Domina la esgrima con pinzas usando Dados de Superioridad para desarmar enemigos, derribarlos y contraatacar cuando fallan contra tu alta CA.',
        primaryStats: 'Fuerza o Destreza (16) > Constitución (16)',
        naturalArmorFormula: '18 (Exoesqueleto Pesado)',
        hitDie: '1d10',
        signatureMoves: [
          'Desarme (Arranca el arma o foco mágico del enemigo con tus pinzas)',
          'Contraataque Metálico (Riposte: atacas como reacción cuando un enemigo falla)',
          'Oleada de Acción (2 turnos completos seguidos)'
        ],
        dndSynergies: [
          '4 Dados de Superioridad (d8) que se recuperan en cada descanso corto.',
          'Tomar Aliento (Respiro): Te curas 1d10 + nivel como acción adicional.'
        ],
        roleplayHook: 'Instructor veterano de la guardia real que enseña que la precisión siempre vence a la fuerza bruta.'
      }
    ]
  },

  lucario: {
    id: 448,
    name: 'lucario',
    displayName: 'Lucario',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/448.png',
    artworkUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png',
    types: ['fighting', 'steel'],
    typesEs: ['Lucha', 'Acero'],
    speciesTrait: 'Foco Interno + Sentido del Aura: No puedes ser Sorprendido ni Atemorizado, y puedes detectar la presencia y emociones de criaturas vivas a 60 pies aunque estén detrás de muros.',
    speedFeet: 40,
    baseArmorClass: 16,
    suggestedScores: { str: 14, dex: 17, con: 14, int: 12, wis: 16, cha: 12 },
    baseStats: { hp: 70, attack: 110, defense: 70, 'special-attack': 115, 'special-defense': 70, speed: 90 },
    beginnerTip: 'Lucario Monje es una de las combinaciones más icónicas de todo PokeD&D: pegas tanto de cerca con artes marciales como de lejos con Esfera Aural.',
    recommendedBuilds: [
      {
        id: 'lucario-monk',
        title: 'Lucario Monje Maestro del Aura',
        dndClass: 'Monje',
        archetype: 'Camino del Aura (Alma Radiante / Mano Abierta)',
        role: 'Artista Marcial Híbrido (Cerca y Lejos)',
        difficulty: 'Fácil (Favorito de la Comunidad)',
        isMostPopular: true,
        summary: 'Combina secuencias de patadas y puños de acero con proyectiles de Esfera Aural. Usa puntos de Ki para aturdir jefes o esquivar ataques.',
        primaryStats: 'Destreza (17) > Sabiduría (16) > Constitución (14)',
        naturalArmorFormula: '10 + Mod. Destreza + Mod. Sabiduría (CA 16)',
        hitDie: '1d8',
        signatureMoves: [
          'Esfera Aural (Ataque de Aura a 60 pies que ignora cobertura parcial)',
          'A Bocajarro / Close Combat (Ráfaga de 4 golpes en un turno con Ki)',
          'Puño Bala / Velocidad Extrema (Paso del Viento)',
          'Golpe Aturdidor (Deja al enemigo Aturdido por 1 ronda)'
        ],
        dndSynergies: [
          'Desviar Proyectiles: Puedes atrapar o desviar flechas y rayos menores con tus manos.',
          'Ataques potenciados por Ki: Tus golpes naturales cuentan como mágicos y de tipo Acero/Lucha.'
        ],
        roleplayHook: 'Un monje errante que viaja buscando restaurar el equilibrio de los nodos de Aura corrompidos.'
      },
      {
        id: 'lucario-paladin',
        title: 'Lucario Caballero Justiciero',
        dndClass: 'Paladín',
        archetype: 'Juramento de Devoción / Los Antiguos',
        role: 'Combatiente Sagrado y Soporte de Aura',
        difficulty: 'Fácil',
        isMostPopular: false,
        summary: 'Enfocado en el liderazgo y el rasgo Justiciero: proyecta un Aura protectora que suma bonificadores a las tiradas de salvación de todo el equipo.',
        primaryStats: 'Destreza o Fuerza (16) > Carisma (16) > Constitución (14)',
        naturalArmorFormula: '16 (Pelaje y Púas de Acero)',
        hitDie: '1d10',
        signatureMoves: [
          'Ataque Óseo Imbuido (Bastón de hueso de aura con Golpe Divino)',
          'Pulso Cura (Imposición de Manos a distancia corta)',
          'Espada Santa (Ignora bonificadores de escudo del enemigo)'
        ],
        dndSynergies: [
          'Aura de Protección: Aliados a 10 pies suman tu Carisma (+3) a todas sus salvaciones.',
          'Sentido Divino fusionado con lectura de Aura.'
        ],
        roleplayHook: 'Heredero del linaje de Sir Aaron, porta un báculo ancestral y nunca abandona a un inocente.'
      }
    ]
  },

  ceruledge: {
    id: 937,
    name: 'ceruledge',
    displayName: 'Ceruledge',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/937.png',
    artworkUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/937.png',
    types: ['fire', 'ghost'],
    typesEs: ['Fuego', 'Fantasma'],
    speciesTrait: 'Absorbe Fuego + Cuerpo Espectral: Eres inmune al daño de Fuego, Normal y Lucha no mágico; cuando recibes un ataque de Fuego, tu siguiente corte suma +1d8 de daño ígneo.',
    speedFeet: 35,
    baseArmorClass: 17,
    suggestedScores: { str: 15, dex: 16, con: 14, int: 11, wis: 12, cha: 16 },
    baseStats: { hp: 75, attack: 125, defense: 80, 'special-attack': 60, 'special-defense': 100, speed: 85 },
    beginnerTip: 'Si quieres interpretar a un espadachín oscuro estilo Dark Souls con robo de vida, Ceruledge Paladín Caído (Rompejuramentos) es insuperable.',
    recommendedBuilds: [
      {
        id: 'ceruledge-oathbreaker',
        title: 'Ceruledge Paladín Caído (Rompejuramentos)',
        dndClass: 'Paladín',
        archetype: 'Rompejuramentos (Oathbreaker) / Venganza',
        role: 'Drenaje de Vida y Daño Explosivo',
        difficulty: 'Intermedia',
        isMostPopular: true,
        summary: 'La fantasía definitiva del caballero maldito: tus mandobles espectrales cortan el alma del enemigo y te curan con cada impacto.',
        primaryStats: 'Destreza o Fuerza (16) > Carisma (16) > Constitución (14)',
        naturalArmorFormula: '17 (Armadura Maldita Espectral)',
        hitDie: '1d10',
        signatureMoves: [
          'Espada Lamento (Bitter Blade: 2d8 fuego/necrótico y te curas la mitad del daño infligido)',
          'Sombra Vil (Ataque adicional rápido a 15 pies como acción adicional)',
          'Aspecto Pavoroso (Canalizar Divinidad: Aterra a todos los enemigos a 30 pies)',
          'Golpe Divino Espectral (+2d8 necrótico, +3d8 contra espectros o celestiales)'
        ],
        dndSynergies: [
          'Aura de Odio: Sumas tu modificador de Carisma (+3) al daño de cada corte con tus hojas ígneas.',
          'Paso Etéreo: Puedes atravesar puertas o muros delgados consumiendo movimiento.'
        ],
        roleplayHook: 'Una armadura antigua que cobró vida por las promesas sin cumplir de un guerrero caído en batalla.'
      },
      {
        id: 'ceruledge-hexblade',
        title: 'Ceruledge Brujo del Filo Maldito (Hexblade)',
        dndClass: 'Brujo',
        archetype: 'El Filo Maldito (Hexblade)',
        role: 'Duelista Mágico y Maldiciones',
        difficulty: 'Intermedia',
        isMostPopular: false,
        summary: 'Usa Carisma tanto para atacar con sus espadas como para lanzar conjuros de fuego fatuo y teletransportarse entre sombras.',
        primaryStats: 'Carisma (17) > Destreza (14) > Constitución (15)',
        naturalArmorFormula: '15 + Mod. Destreza (máx 2)',
        hitDie: '1d8',
        signatureMoves: [
          'Maldición del Filo Maldito (Críticos con 19-20 y curación al derrotar al objetivo)',
          'Fuego Fatuo (Quema al enemigo y reduce su daño físico a la mitad)',
          'Cuchilla Nocturna (Doble ataque con invocación Sed de Sangre)'
        ],
        dndSynergies: [
          'Escudo Espectral y Armadura de Agathys (Versión Ceniza ardiente).',
          'Visión del Diablo: Ves perfectamente en oscuridad mágica y normal.'
        ],
        roleplayHook: 'Forjó un pacto con el espíritu ancestral de un volcán extinto para proteger las reliquias de su clan.'
      }
    ]
  },

  charizard: {
    id: 6,
    name: 'charizard',
    displayName: 'Charizard',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png',
    artworkUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png',
    types: ['fire', 'flying'],
    typesEs: ['Fuego', 'Volador'],
    speciesTrait: 'Vuelo Dracónico + Mar Llamas: Velocidad de vuelo de 30 pies y resistencia al daño de Fuego. Cuando estás por debajo de la mitad de tus PV, tus ataques de fuego suman +1d6.',
    speedFeet: 30,
    baseArmorClass: 15,
    suggestedScores: { str: 14, dex: 15, con: 14, int: 12, wis: 11, cha: 17 },
    baseStats: { hp: 78, attack: 84, defense: 78, 'special-attack': 109, 'special-defense': 85, speed: 100 },
    beginnerTip: 'Si quieres volar y lanzar Bolas de Fuego gigantescas, elígelo Hechicero Dracónido; si prefieres lanzarte en picado con Garra Dragón, elígelo Guerrero/Bárbaro (estilo Mega X).',
    recommendedBuilds: [
      {
        id: 'charizard-sorcerer',
        title: 'Charizard Hechicero Dracónido',
        dndClass: 'Hechicero',
        archetype: 'Linaje Dracónico (Fuego)',
        role: 'Artillería Aérea y Daño en Área',
        difficulty: 'Fácil',
        isMostPopular: true,
        summary: 'Domina el cielo mientras desata Lanzallamas, Llamarada y Onda Ígnea sobre múltiples enemigos usando Metamagia.',
        primaryStats: 'Carisma (17) > Destreza (15) > Constitución (14)',
        naturalArmorFormula: '13 + Mod. Destreza (Escamas Dracónicas = CA 15)',
        hitDie: '1d6 (+1 PV extra por nivel por Resiliencia Dracónica)',
        signatureMoves: [
          'Lanzallamas (Línea de 60 pies o cono de 30 pies, 3d8 fuego)',
          'Llamarada / Bola de Fuego (Explosión de 20 pies de radio, 8d6 fuego)',
          'Tajo Aéreo (Proyectil cortante a distancia que puede hacer retroceder)',
          'Respiro (Recupera PV al aterrizar un turno)'
        ],
        dndSynergies: [
          'Afinidad Elemental: Sumas tu Carisma (+3) al daño de todos tus ataques de fuego.',
          'Vuelo natural desde nivel 1 (30 pies).'
        ],
        roleplayHook: 'Un orgulloso señor de los cielos que solo respeta a los rivales dignos y nunca ataca por la espalda.'
      },
      {
        id: 'charizard-dragonblade',
        title: 'Charizard Campeón de Llama Azul (Físico)',
        dndClass: 'Guerrero / Bárbaro',
        archetype: 'Caballero Rúnico / Senda de la Bestia',
        role: 'Asalto Aéreo Cuerpo a Cuerpo',
        difficulty: 'Intermedia',
        isMostPopular: false,
        summary: 'Inspirado en Mega-Charizard X: envuelve sus garras y alas en fuego azul para cargar contra colosos cuerpo a cuerpo.',
        primaryStats: 'Fuerza (17) > Constitución (15) > Destreza (14)',
        naturalArmorFormula: '16 (Escamas Endurecidas)',
        hitDie: '1d10',
        signatureMoves: [
          'Envite Ígneo (Carga voladora que añade +3d6 de fuego al impacto)',
          'Garra Dragón (Cortes dobles que ignoran resistencia elemental)',
          'Movimiento Sísmico (Agarre aéreo y caída libre contra el suelo)'
        ],
        dndSynergies: [
          'Garra Dura: +2 de daño fijo en todo ataque cuerpo a cuerpo.',
          'Ventaja en pruebas de Atletismo e Intimidación (+3).'
        ],
        roleplayHook: 'Un combatiente temerario cuyas llamas se vuelven azules cuando protege a sus compañeros.'
      }
    ]
  },

  gengar: {
    id: 94,
    name: 'gengar',
    displayName: 'Gengar',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/94.png',
    artworkUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png',
    types: ['ghost', 'poison'],
    typesEs: ['Fantasma', 'Veneno'],
    speciesTrait: 'Levitación + Cuerpo Maldito: Inmune a daño de Tierra y trampas de suelo; puedes esconderte dentro de la sombra de cualquier criatura Mediana o Grande.',
    speedFeet: 35,
    baseArmorClass: 15,
    suggestedScores: { str: 8, dex: 16, con: 12, int: 15, wis: 12, cha: 17 },
    baseStats: { hp: 60, attack: 65, defense: 60, 'special-attack': 130, 'special-defense': 75, speed: 110 },
    beginnerTip: 'Gengar es divertidísimo si te gusta hacer travesuras, atravesar paredes para espiar y debilitar enemigos con maldiciones.',
    recommendedBuilds: [
      {
        id: 'gengar-warlock',
        title: 'Gengar Brujo de las Sombras',
        dndClass: 'Brujo',
        archetype: 'Patrón de los Muertos Vivientes / Sombras',
        role: 'Control Mental, Terror y Daño Espectral',
        difficulty: 'Fácil',
        isMostPopular: true,
        summary: 'Dispara Bolas Sombra potenciadas mientras aplica Maldiciones, Hipnosis y terror a distancia.',
        primaryStats: 'Carisma (17) > Destreza (16) > Inteligencia (14)',
        naturalArmorFormula: '13 + Mod. Destreza (Sombra Viviente)',
        hitDie: '1d8',
        signatureMoves: [
          'Bola Sombra (Truco Eldritch Blast: 1d10 necrótico + suma tu Carisma)',
          'Hipnosis / Come Sueños (Duerme al objetivo y drena sus PV)',
          'Bomba Lodo (Explosión ácida/venenosa que envenena)',
          'Mismo Destino (Reacción: comparte el daño recibido con el atacante)'
        ],
        dndSynergies: [
          'Invocación Agonizante: Sumas +3 de daño a cada rayo de Bola Sombra.',
          'Uno con las Sombras: Puedes volverte invisible en penumbra u oscuridad sin gastar ranuras.'
        ],
        roleplayHook: 'Un espíritu risueño que se unió al grupo porque sus aventuras son el mejor espectáculo del mundo.'
      },
      {
        id: 'gengar-trickster',
        title: 'Gengar Pícaro Embaucador Espectral',
        dndClass: 'Pícaro / Mago',
        archetype: 'Embaucador Arcano / Ilusionista',
        role: 'Infiltrador Definitivo',
        difficulty: 'Intermedia',
        isMostPopular: false,
        summary: 'Enfocado en infiltración pura: atraviesa muros cerrados, roba llaves con Lengüetazo espectral y sabotea trampas.',
        primaryStats: 'Destreza (17) > Inteligencia (16) > Carisma (14)',
        naturalArmorFormula: '12 + Mod. Destreza',
        hitDie: '1d8',
        signatureMoves: [
          'Puño Sombra (Ataque Furtivo que no puede fallar por cobertura)',
          'Tinieblas (Crea oscuridad mágica donde solo tú puedes ver)',
          'Fuego Fatuo (Quema las armas de los guardias)'
        ],
        dndSynergies: [
          'Pericia en Sigilo y Juego de Manos (+7 desde niveles bajos).',
          'Sombra de Mano de Mago invisible.'
        ],
        roleplayHook: 'Antiguo guardián de una mansión abandonada que conoce todos los pasadizos secretos del continente.'
      }
    ]
  },

  eevee: {
    id: 133,
    name: 'eevee',
    displayName: 'Eevee',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/133.png',
    artworkUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png',
    types: ['normal'],
    typesEs: ['Normal'],
    speciesTrait: 'Adaptabilidad + ADN Inestable: Sumas +1d4 a cualquier tirada de habilidad en la que te ayude un compañero, y al evolucionar puedes reasignar tus atributos y subclase.',
    speedFeet: 30,
    baseArmorClass: 14,
    suggestedScores: { str: 10, dex: 15, con: 13, int: 13, wis: 14, cha: 16 },
    baseStats: { hp: 55, attack: 55, defense: 50, 'special-attack': 45, 'special-defense': 65, speed: 55 },
    beginnerTip: 'Si no sabes qué clase jugar todavía, ¡elige a Eevee! Empiezas como un Bardo/Explorador de apoyo súper útil y a mitad de la campaña evolucionas según lo que más te haya gustado.',
    recommendedBuilds: [
      {
        id: 'eevee-bard',
        title: 'Eevee Bardo de la Adaptabilidad (Comodín)',
        dndClass: 'Bardo',
        archetype: 'Colegio del Conocimiento (Evolución Abierta)',
        role: 'Soporte, Habilidades y Evolución Flexible',
        difficulty: 'Muy Fácil (Ideal para Indecisos)',
        isMostPopular: true,
        summary: 'Apoya a todo el grupo con Refuerzo (Inspiración de Bardo), resuelve problemas fuera de combate y prepara tu evolución hacia cualquiera de las 8 Eeveeluciones.',
        primaryStats: 'Carisma (16) > Destreza (15) > Sabiduría (14)',
        naturalArmorFormula: '12 + Mod. Destreza',
        hitDie: '1d8',
        signatureMoves: [
          'Refuerzo / Helping Hand (Otorga +1d6 de Inspiración a un aliado)',
          'Voz Cautivadora (Daño psíquico/hada que no falla y encanta)',
          'Deseo (Cura a un aliado al inicio del siguiente turno)',
          'Relevo / Baton Pass (Cambia de posición con un aliado dándole +2 CA)'
        ],
        dndSynergies: [
          'Aprendiz de Mucho (Jack of All Trades): Sumas la mitad de tu competencia a TODAS las habilidades.',
          'Al evolucionar (Sylveon, Umbreon, Espeon, Jolteon, Vaporeon, Flareon, Leafeon, Glaceon) desbloqueas dotes elementales únicas.'
        ],
        roleplayHook: 'Un joven aventurero lleno de potencial cuyo destino cambiará según las decisiones que tome junto a su grupo.'
      }
    ]
  },

  greninja: {
    id: 658,
    name: 'greninja',
    displayName: 'Greninja',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/658.png',
    artworkUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/658.png',
    types: ['water', 'dark'],
    typesEs: ['Agua', 'Siniestro'],
    speciesTrait: 'Mutatipo (Protean) + Anfibio: Respira bajo el agua, nada a 40 pies y puede cambiar el tipo elemental de su Ataque Furtivo una vez por turno.',
    speedFeet: 40,
    baseArmorClass: 16,
    suggestedScores: { str: 12, dex: 18, con: 13, int: 14, wis: 14, cha: 12 },
    baseStats: { hp: 72, attack: 95, defense: 67, 'special-attack': 103, 'special-defense': 71, speed: 122 },
    beginnerTip: 'Perfecto si quieres sentirte como un verdadero ninja: lanzas Shurikens de Agua desde las sombras y creas clones de ilusión.',
    recommendedBuilds: [
      {
        id: 'greninja-shinobi',
        title: 'Greninja Shinobi de las Sombras',
        dndClass: 'Pícaro / Monje',
        archetype: 'Asesino / Camino de la Sombra',
        role: 'Velocidad Extrema y Ataques a Distancia/Cerca',
        difficulty: 'Intermedia',
        isMostPopular: true,
        summary: 'El Pokémon más veloz del grupo: combina Shurikens de Agua a distancia con Tajo Umbrío y clones de Doble Equipo.',
        primaryStats: 'Destreza (18) > Sabiduría (14) > Inteligencia (14)',
        naturalArmorFormula: '12 + Mod. Destreza (CA 16)',
        hitDie: '1d8',
        signatureMoves: [
          'Shuriken de Agua (Ataque con prioridad a 60 pies que activa Ataque Furtivo)',
          'Doble Equipo (Imagen Múltiple: crea 3 clones ilusorios que absorben ataques)',
          'Tajo Umbrío (Corte cuerpo a cuerpo con alto índice de crítico)'
        ],
        dndSynergies: [
          'Paso Sombrío: Te teletransportas 60 pies entre zonas de sombra o agua y ganas ventaja.',
          'Evasión y Sigilo con Pericia.'
        ],
        roleplayHook: 'Centinela silencioso de una aldea oculta entre cascadas que cumple misiones en total silencio.'
      }
    ]
  }
};
