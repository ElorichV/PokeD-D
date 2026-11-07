export const archetypesCompendium = [
  {
    id: 'paladin',
    className: 'Paladín',
    icon: '🛡️',
    roleBadge: 'Tanque / Daño Sagrado o Maldito',
    hitDie: '1d10',
    primaryStat: 'Fuerza o Destreza + Carisma',
    description:
      'Guerreros atados por un juramento inquebrantable… o caballeros que lo rompieron por un poder prohibido. En PokeD&D, el Golpe Divino (Smite) toma el elemento natal del Pokémon (Fuego, Acero, Agua, Fantasma o Hada).',
    pokemonAdaptationRule:
      'Tu armadura natural cuenta como armadura pesada sin penalizar sigilo si eres tipo Acero/Roca. Puedes imbuir tus ataques físicos (como Espada Lamento o Puño Bala) con ranuras de conjuro para sumar +2d8 de daño elemental o necrótico.',
    subclasses: [
      'Paladín Caído (Rompejuramentos / Oathbreaker)',
      'Juramento de Venganza',
      'Juramento de Devoción',
      'Juramento de los Antiguos'
    ],
    examples: [
      {
        pokemonId: 937,
        pokemonName: 'Ceruledge',
        speciesKey: 'ceruledge',
        buildTitle: 'Ceruledge Paladín Caído (Rompejuramentos)',
        subclassName: 'Rompejuramentos / Juramento de Venganza',
        types: ['fire', 'ghost'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/937.png',
        concept:
          'Un caballero ancestral cuya armadura arde con rencor espectral. Sus hojas gemelas drenan la vitalidad del enemigo en cada estocada.',
        keyCombo: 'Espada Lamento (Bitter Blade) + Golpe Divino Necrótico/Fuego (2d8 extra y recupera PV igual a la mitad del daño).',
        alignmentOrVibe: 'Oscuro / Antihéroe implacable'
      },
      {
        pokemonId: 212,
        pokemonName: 'Scizor',
        speciesKey: 'scizor',
        buildTitle: 'Scizor Paladín del Acero Vengador',
        subclassName: 'Juramento de Venganza',
        types: ['bug', 'steel'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/212.png',
        concept:
          'Exoesqueleto carmesí impenetrable que marca a un objetivo prioritario y se lanza sobre él a velocidad supersónica.',
        keyCombo: 'Voto de Enemistad (Ventaja total) + Puño Bala con Golpe Divino de Acero.',
        alignmentOrVibe: 'Honor marcial / Cazador de jefes'
      },
      {
        pokemonId: 9,
        pokemonName: 'Blastoise',
        speciesKey: 'blastoise',
        buildTitle: 'Blastoise Paladín de la Devoción',
        subclassName: 'Juramento de Devoción / La Corona',
        types: ['water'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png',
        concept:
          'El bastión viviente del grupo. Su caparazón otorga cobertura total a sus aliados mientras controla el campo con cañones de agua consagrada.',
        keyCombo: 'Aura de Protección + Refugio en Caparazón (+4 CA grupal) + Hidrocañón.',
        alignmentOrVibe: 'Protector leal / Escudo del equipo'
      },
      {
        pokemonId: 681,
        pokemonName: 'Aegislash',
        speciesKey: 'aegislash',
        buildTitle: 'Aegislash Guardián Real',
        subclassName: 'Juramento de la Corona',
        types: ['steel', 'ghost'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/681.png',
        concept:
          'Alterna entre Forma Escudo (CA 20+) y Forma Filo (ataques devastadores con Smite espectral) en cada turno.',
        keyCombo: 'Escudo Real (Reacción que reduce el ataque del agresor) + Espada Santa.',
        alignmentOrVibe: 'Reliquia real / Estratega'
      }
    ]
  },
  {
    id: 'monk',
    className: 'Monje',
    icon: '🥋',
    roleBadge: 'Artes Marciales / Control y Movilidad',
    hitDie: '1d8',
    primaryStat: 'Destreza + Sabiduría',
    description:
      'Maestros del Ki y del Aura interior. En PokeD&D, el Ki representa la energía espiritual y el dominio corporal del Pokémon, permitiéndole encadenar golpes veloces, caminar por paredes y lanzar ráfagas de Aura.',
    pokemonAdaptationRule:
      'Tus ataques naturales (patadas, puños, garras o proyectiles de aura) escalan con tu dado de Artes Marciales (1d6 a 1d10) y usan Destreza. Tu Defensa sin Armadura suma 10 + DES + SAB.',
    subclasses: [
      'Camino del Aura (Alma Radiante / Cuatro Elementos)',
      'Camino de la Mano Abierta',
      'Camino de la Sombra',
      'Camino del Kensei'
    ],
    examples: [
      {
        pokemonId: 448,
        pokemonName: 'Lucario',
        speciesKey: 'lucario',
        buildTitle: 'Lucario Monje Maestro del Aura',
        subclassName: 'Camino del Aura (Alma Radiante / Mano Abierta)',
        types: ['fighting', 'steel'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png',
        concept:
          'El arquetipo icónico de PokeD&D: percibe las intenciones enemigas con los ojos cerrados, golpea puntos vitales con Puño Incremento y dispara Esferas Aurales infalibles.',
        keyCombo: 'Ráfaga de Golpes + Golpe Aturdidor + Esfera Aural (proyectil radiante/lucha que ignora cobertura).',
        alignmentOrVibe: 'Disciplinado / Justiciero espiritual'
      },
      {
        pokemonId: 392,
        pokemonName: 'Infernape',
        speciesKey: 'infernape',
        buildTitle: 'Infernape Monje de los Cuatro Elementos',
        subclassName: 'Camino de la Mano Abierta / Fuego Interior',
        types: ['fire', 'fighting'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/392.png',
        concept:
          'Acrobacias imparables envueltas en llamas. Salta entre múltiples enemigos encadenando Ultrapuño y Patada Ígnea.',
        keyCombo: 'Paso del Viento (Salto doble sin coste) + Ráfaga de Golpes Ígneos + Empujón de 15 pies.',
        alignmentOrVibe: 'Apasionado / Artista marcial indomable'
      },
      {
        pokemonId: 701,
        pokemonName: 'Hawlucha',
        speciesKey: 'hawlucha',
        buildTitle: 'Hawlucha Monje Acróbata Aéreo',
        subclassName: 'Camino de la Mano Abierta / Maestro Luchador',
        types: ['fighting', 'flying'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/701.png',
        concept:
          'Domina el combate aéreo y las llaves de derribo, cayendo desde las alturas con Plancha Voladora para inmovilizar jefes.',
        keyCombo: 'Plancha Voladora (Ventaja al caer desde altura) + Derribo automático con Mano Abierta.',
        alignmentOrVibe: 'Carismático / Buscador de gloria'
      }
    ]
  },
  {
    id: 'rogue',
    className: 'Pícaro (Asesino)',
    icon: '🗡️',
    roleBadge: 'Sigilo / Daño Crítico (Burst)',
    hitDie: '1d8',
    primaryStat: 'Destreza + Inteligencia o Carisma',
    description:
      'Especialistas en infiltración, emboscadas y golpes letales a puntos débiles. Cualquier Pokémon veloz con garras, cuchillas o afinidad sombría brilla como Pícaro.',
    pokemonAdaptationRule:
      'Movimientos de prioridad como Ataque Rápido, Puño Bala o Sombra Vil activan tu Acción Astuta. Tu Ataque Furtivo añade dados d6 extra cuando tienes ventaja o un aliado flanquea al enemigo.',
    subclasses: [
      'Asesino (Assassin)',
      'Espadachín (Swashbuckler)',
      'Embaucador Arcano (Arcane Trickster)',
      'Fantasma / Acechador Sombrío'
    ],
    examples: [
      {
        pokemonId: 212,
        pokemonName: 'Scizor',
        speciesKey: 'scizor',
        buildTitle: 'Scizor Asesino Carmesí',
        subclassName: 'Asesino / Espadachín',
        types: ['bug', 'steel'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/212.png',
        concept:
          'En lugar de ser un tanque lento, este Scizor usa sus alas para propulsarse desde las sombras y ejecutar un golpe quirúrgico letal en el primer turno.',
        keyCombo: 'Asesinato (Crítico automático contra enemigos sorprendidos) + Puño Bala + Ataque Furtivo (+4d6).',
        alignmentOrVibe: 'Silencioso / Letal y calculador'
      },
      {
        pokemonId: 658,
        pokemonName: 'Greninja',
        speciesKey: 'greninja',
        buildTitle: 'Greninja Shinobi de la Niebla',
        subclassName: 'Asesino / Monje de las Sombras',
        types: ['water', 'dark'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/658.png',
        concept:
          'Crea clones ilusorios con Doble Equipo, lanza Shurikens de Agua a distancia con Ataque Furtivo y desaparece en el humo.',
        keyCombo: 'Shuriken de Agua (Ataque Furtivo a 60 pies) + Acción Astuta: Esconderse tras cada golpe.',
        alignmentOrVibe: 'Ninja táctico / Sigilo absoluto'
      },
      {
        pokemonId: 571,
        pokemonName: 'Zoroark',
        speciesKey: 'zoroark',
        buildTitle: 'Zoroark Embaucador de Ilusiones',
        subclassName: 'Embaucador Arcano (Arcane Trickster)',
        types: ['dark'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/571.png',
        concept:
          'Maestro del disfraz y del engaño social. Puede adoptar la apariencia de cualquier otro Pokémon para infiltrarse y atacar por la espalda.',
        keyCombo: 'Rasgo Ilusión Innata (Disfrazarse a voluntad) + Tajo Umbrío con ventaja.',
        alignmentOrVibe: 'Astuto / Maestro del engaño'
      }
    ]
  },
  {
    id: 'caster',
    className: 'Mago y Hechicero',
    icon: '⚡',
    roleBadge: 'Magia Elemental / Control y Área',
    hitDie: '1d6',
    primaryStat: 'Inteligencia (Mago) o Carisma (Hechicero)',
    description:
      'La forma más intuitiva de adaptar Pokémon con alto Ataque Especial. Mientras el Mago estudia la energía arcana y psíquica con precisión, el Hechicero desata tormentas y llamas por puro instinto genético.',
    pokemonAdaptationRule:
      'Tus movimientos especiales (Rayo, Lanzallamas, Psíquico, Cometa Draco) se convierten en tus Trucos y Conjuros de nivel. Como Hechicero puedes usar Puntos de Hechicería para lanzar dos ataques en un turno.',
    subclasses: [
      'Hechicero de la Tormenta',
      'Hechicero de Linaje Dracónico',
      'Mago Escuela de Evocación',
      'Mago Escuela de Adivinación (Psíquico)'
    ],
    examples: [
      {
        pokemonId: 25,
        pokemonName: 'Pikachu',
        speciesKey: 'pikachu',
        buildTitle: 'Pikachu Mago Evocador / Hechicero de la Tormenta',
        subclassName: 'Evocación / Hechicería de la Tormenta',
        types: ['electric'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
        concept:
          '¡La idea clásica perfecta para tu primera partida! Pequeño y esquivo, sobrecarga sus mejillas para lanzar Rayos precisos sin dañar a sus compañeros de equipo.',
        keyCombo: 'Esculpir Conjuros (Tu Trueno/Chispazo nunca daña a tus aliados) + Vuelo Tempestuoso para escapar sin provocar ataques.',
        alignmentOrVibe: 'Heroico / Ideal para jugadores nuevos'
      },
      {
        pokemonId: 6,
        pokemonName: 'Charizard',
        speciesKey: 'charizard',
        buildTitle: 'Charizard Hechicero Dracónido',
        subclassName: 'Linaje Dracónico (Fuego)',
        types: ['fire', 'flying'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png',
        concept:
          'Domina los cielos a 30 pies de altura mientras incinera escuadrones enteros con Lanzallamas y Llamarada potenciados con Metamagia.',
        keyCombo: 'Afinidad Elemental (+Mod. Carisma a todo daño de fuego) + Bola de Fuego / Lanzallamas Acelerado.',
        alignmentOrVibe: 'Orgulloso / Artillería aérea'
      },
      {
        pokemonId: 65,
        pokemonName: 'Alakazam',
        speciesKey: 'alakazam',
        buildTitle: 'Alakazam Archimago Psiónico',
        subclassName: 'Escuela de Adivinación / Orden de los Escribas',
        types: ['psychic'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/65.png',
        concept:
          'Con un coeficiente intelectual sobrehumano, predice el futuro con Premonición (Portent) cambiando las tiradas de dados del DM y teletransportándose.',
        keyCombo: 'Dados de Presagio (reemplaza cualquier d20 por un resultado fijo) + Telequinesis + Psíquico.',
        alignmentOrVibe: 'Sabio / Control absoluto de la mesa'
      }
    ]
  },
  {
    id: 'warlock-ranger',
    className: 'Brujo y Explorador',
    icon: '🌙',
    roleBadge: 'Pactos Oscuros / Francotirador y Rastreo',
    hitDie: '1d8 / 1d10',
    primaryStat: 'Carisma (Brujo) / Destreza + Sabiduría (Explorador)',
    description:
      'Para los Pokémon de tipo Fantasma, Siniestro o cazadores de los bosques. Los Brujos canalizan maldiciones e invocaciones espectrales, mientras que los Exploradores dominan la arquería y las emboscadas.',
    pokemonAdaptationRule:
      'Bola Sombra o Pulso Umbrío funciona como Descarga Sobrenatural (Eldritch Blast), escalando con múltiples rayos. Los Exploradores convierten sus proyectiles naturales en ataques de arco de largo alcance.',
    subclasses: [
      'Brujo del Filo Maldito (Hexblade) / Los Muertos Vivientes',
      'Brujo del Archihada / Gran Antiguo',
      'Explorador Acechador en la Penumbra (Gloom Stalker)',
      'Explorador Cazador de Colosos'
    ],
    examples: [
      {
        pokemonId: 94,
        pokemonName: 'Gengar',
        speciesKey: 'gengar',
        buildTitle: 'Gengar Brujo de las Sombras',
        subclassName: 'Patrón de los Muertos Vivientes / Sombras',
        types: ['ghost', 'poison'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png',
        concept:
          'Se oculta dentro de la sombra de sus propios compañeros, emergiendo con una sonrisa terrorífica para lanzar Maldiciones y Bolas Sombra que empujan y aterran.',
        keyCombo: 'Maldición (Hex) + Bola Sombra (Descarga Sobrenatural con Empujón) + Forma Pavorosa (Inmune a miedo y asusta al golpear).',
        alignmentOrVibe: 'Bromista macabro / Señor del terror'
      },
      {
        pokemonId: 724,
        pokemonName: 'Decidueye',
        speciesKey: 'decidueye',
        buildTitle: 'Decidueye Arquero de la Penumbra',
        subclassName: 'Explorador Acechador en la Penumbra (Gloom Stalker)',
        types: ['grass', 'ghost'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/724.png',
        concept:
          'Invisible en la oscuridad para quienes dependen de visión nocturna. Dispara plumas-flecha que cosen la sombra del enemigo al suelo e impiden que huya.',
        keyCombo: 'Emboscador Temible (Ataque extra +1d8 en el turno 1) + Puntada Sombría (velocidad del enemigo = 0).',
        alignmentOrVibe: 'Vigilante del bosque / Francotirador'
      }
    ]
  },
  {
    id: 'fighter-barbarian',
    className: 'Guerrero y Bárbaro',
    icon: '⚔️',
    roleBadge: 'Fuerza Bruta / Maestría de Combate',
    hitDie: '1d10 / 1d12',
    primaryStat: 'Fuerza + Constitución',
    description:
      'Titanes físicos que aguantan el castigo más brutal y devuelven el doble. Ideales para especies de tipo Lucha, Roca, Tierra, Dragón o Acero que quieren estar en el centro de la acción.',
    pokemonAdaptationRule:
      'La Furia del Bárbaro representa estados como Enfado (Outrage) o Agallas, otorgando resistencia a daño cortante, perforante, contundente y al elemento afín.',
    subclasses: [
      'Guerrero Maestro de Batalla (Battle Master)',
      'Guerrero Campeón (Críticos con 19-20)',
      'Bárbaro Senda del Berserker / Corazón Salvaje',
      'Bárbaro Senda del Gigante / Coloso'
    ],
    examples: [
      {
        pokemonId: 68,
        pokemonName: 'Machamp',
        speciesKey: 'machamp',
        buildTitle: 'Machamp Campeón de Cuatro Brazos',
        subclassName: 'Guerrero Campeón / Maestro de Batalla',
        types: ['fighting'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/68.png',
        concept:
          'Sus cuatro brazos le permiten agarrar a dos enemigos simultáneamente mientras sigue descargando Puños Dinámicos con crítico mejorado.',
        keyCombo: 'Oleada de Acción (Action Surge) + 4 ataques de Acometida + Agarre con ventaja.',
        alignmentOrVibe: 'Gladiador invicto / Fuerza colosal'
      },
      {
        pokemonId: 959,
        pokemonName: 'Tinkaton',
        speciesKey: 'tinkaton',
        buildTitle: 'Tinkaton Bárbara del Martillo Gigante',
        subclassName: 'Senda del Gigante / Guerrera Maestro de Batalla',
        types: ['fairy', 'steel'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/959.png',
        concept:
          'Pequeña en estatura pero blande un martillo de chatarra de 100 kilos sin penalización por arma pesada, enviando por los aires a enemigos enormes.',
        keyCombo: 'Martillo Colosal (Gigaton Hammer: +3d10 de daño una vez por descanso corto) + Ataque Temerario.',
        alignmentOrVibe: 'Caótica divertida / Demoledora de blindajes'
      },
      {
        pokemonId: 248,
        pokemonName: 'Tyranitar',
        speciesKey: 'tyranitar',
        buildTitle: 'Tyranitar Coloso de la Tormenta de Arena',
        subclassName: 'Bárbaro Senda de la Tormenta / Guerrero Rúnico',
        types: ['rock', 'dark'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/248.png',
        concept:
          'Al entrar en Furia desata una Tormenta de Arena a 15 pies a su alrededor que daña enemigos cada turno y aumenta su Defensa Especial.',
        keyCombo: 'Furia de Tormenta Desértica + Avalancha + Resistencia casi total.',
        alignmentOrVibe: 'Fuerza de la naturaleza / Imparable'
      }
    ]
  },
  {
    id: 'support-druid-bard',
    className: 'Druida, Clérigo y Bardo',
    icon: '🌿',
    roleBadge: 'Sanación / Soporte y Versatilidad',
    hitDie: '1d8',
    primaryStat: 'Sabiduría (Druida/Clérigo) o Carisma (Bardo)',
    description:
      'El corazón del grupo. Desde guardianes de la naturaleza que controlan el terreno con lianas y esporas, hasta Pokémon carismáticos que inspiran a sus compañeros y sanan heridas mortales.',
    pokemonAdaptationRule:
      'En vez de "Forma Salvaje" en animales comunes, el Druida PokeD&D despierta una "Simbiosis Elemental" (Floración Solar, Coraza de Raíces o Teracristalización Natural) que le da PV temporales y efectos de terreno.',
    subclasses: [
      'Druida Círculo de las Esporas / La Tierra',
      'Clérigo Dominio de la Vida / La Luz',
      'Bardo Colegio del Conocimiento (Lore) / El Valor',
      'Clérigo Dominio del Crepúsculo'
    ],
    examples: [
      {
        pokemonId: 3,
        pokemonName: 'Venusaur',
        speciesKey: 'venusaur',
        buildTitle: 'Venusaur Druida del Círculo de las Esporas',
        subclassName: 'Círculo de las Esporas / La Tierra',
        types: ['grass', 'poison'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png',
        concept:
          'Transforma el campo de batalla en una jungla viviente. Drena vida con Drenadoras, duerme enemigos con Somnífero y se regenera bajo el sol.',
        keyCombo: 'Halo de Esporas + Drenadoras (cura por turno a un aliado) + Enredar con Látigo Cepa.',
        alignmentOrVibe: 'Sabio ancestral / Controlador de zona'
      },
      {
        pokemonId: 282,
        pokemonName: 'Gardevoir',
        speciesKey: 'gardevoir',
        buildTitle: 'Gardevoir Clériga de la Luz Astral',
        subclassName: 'Dominio de la Luz / La Vida',
        types: ['psychic', 'fairy'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/282.png',
        concept:
          'Protectora empática capaz de interponerse con destellos cegadores cuando un compañero va a recibir un golpe crítico y sanar a todo el escuadrón con Deseo Cura.',
        keyCombo: 'Destello Protector (Reacción: impone desventaja al enemigo) + Fuerza Lunar + Palabra de Curación en Masa.',
        alignmentOrVibe: 'Protectora devota / Sanadora y artillera'
      },
      {
        pokemonId: 133,
        pokemonName: 'Eevee',
        speciesKey: 'eevee',
        buildTitle: 'Eevee Bardo de la Adaptabilidad Infinita',
        subclassName: 'Colegio del Conocimiento / Multiclase Evolutiva',
        types: ['normal'],
        spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png',
        concept:
          '¡Perfecto para quien aún no decide qué estilo prefiere! Inspira al equipo con Refuerzo (Helping Hand) y al llegar al Hito de Evolución puede transformarse en cualquiera de sus 8 evoluciones cambiando su subclase.',
        keyCombo: 'Inspiración de Bardo (Refuerzo: +1d6 a tiradas aliadas) + Adaptabilidad Elemental.',
        alignmentOrVibe: 'Curioso y adorable / El comodín definitivo'
      }
    ]
  }
];

export const starterQuickIdeas = [
  {
    speciesKey: 'pikachu',
    pokemonId: 25,
    name: 'Pikachu',
    badge: '⭐ El Más Común para Empezar',
    quickHook: 'Mago Evocador o Hechicero de la Tormenta',
    whyGreat: 'Fácil de entender: lanzas Rayos a distancia sin dañar a tus amigos y te mueves rápido.',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png'
  },
  {
    speciesKey: 'scizor',
    pokemonId: 212,
    name: 'Scizor',
    badge: '🔥 Favorito Versátil (2 Estilos)',
    quickHook: 'Paladín Vengador o Pícaro Asesino',
    whyGreat: 'Puedes jugarlo como un caballero blindado de acero o como un asesino veloz con Puño Bala.',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/212.png'
  },
  {
    speciesKey: 'lucario',
    pokemonId: 448,
    name: 'Lucario',
    badge: '🥋 Combate y Rol Épico',
    quickHook: 'Monje del Aura o Paladín',
    whyGreat: 'Artes marciales, Esfera Aural a distancia y detección de intenciones para momentos de rol increíbles.',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png'
  },
  {
    speciesKey: 'ceruledge',
    pokemonId: 937,
    name: 'Ceruledge',
    badge: '💀 Fantasía Oscura',
    quickHook: 'Paladín Caído (Rompejuramentos) o Brujo Hexblade',
    whyGreat: 'Espadas de fuego espectral que roban vida al impactar. Ideal si te gustan los antihéroes.',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/937.png'
  },
  {
    speciesKey: 'eevee',
    pokemonId: 133,
    name: 'Eevee',
    badge: '✨ Si estás Indeciso',
    quickHook: 'Bardo Adaptable (8 Evoluciones posibles)',
    whyGreat: 'Empiezas ayudando a todos y decides tu evolución (Umbreon, Sylveon, Jolteon...) según avance la campaña.',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png'
  },
  {
    speciesKey: 'gengar',
    pokemonId: 94,
    name: 'Gengar',
    badge: '👻 Sigilo y Magia Oscura',
    quickHook: 'Brujo de las Sombras o Pícaro Arcano',
    whyGreat: 'Atraviesa paredes, se esconde en las sombras de sus amigos y lanza maldiciones.',
    spriteUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png'
  }
];
