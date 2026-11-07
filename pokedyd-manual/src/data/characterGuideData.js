export const characterCreationSteps = [
  {
    stepNumber: 1,
    badge: 'Paso 1 · Tu Especie es tu Raza',
    title: 'Elige tu Pokémon (Rasgos Raciales)',
    subtitle: 'En PokeD&D no eres un humano con pokébolas: ¡tú eres el Pokémon!',
    explanation:
      'En Dungeons & Dragons tradicional eliges razas como Elfo, Enano o Dracónido. En PokeD&D, tu Especie Pokémon ocupa ese lugar y te otorga tus capacidades biológicas innatas desde el Nivel 1.',
    checklist: [
      'Tipos Elementales (1 o 2): Determinan a qué daño eres Resistente (recibes la mitad) o Vulnerable, y el elemento natural de tus golpes.',
      'Velocidad y Movimiento: La mayoría camina 30 pies por turno, pero especies aladas (Charizard), acuáticas (Blastoise/Greninja) o veloces (Pikachu/Lucario) ganan velocidades especiales.',
      'Habilidad Pasiva (Rasgo Innato): Elige una habilidad característica de tu Pokémon (ej. Electricidad Estática en Pikachu, Experto en Scizor, Sentido del Aura en Lucario).'
    ],
    proTip: '¿No sabes si empezar en primera fase (Charmander/Riolu) o evolucionado (Charizard/Lucario)? Acuérdalo con tu DM: en campañas desde Nivel 1 suele empezarse en fase inicial para vivir la Evolución en la historia.'
  },
  {
    stepNumber: 2,
    badge: 'Paso 2 · Tu Vocación de Combate',
    title: 'Selecciona tu Clase y Arquetipo D&D',
    subtitle: 'Un mismo Pokémon puede jugarse de formas totalmente distintas.',
    explanation:
      'Tu especie define QUÉ eres, pero tu Clase de D&D define CÓMO luchas. No estás limitado por los videojuegos: un Scizor puede ser un Paladín honorable con armadura pesada o un Pícaro Asesino que ataca desde las sombras.',
    checklist: [
      '¿Prefieres golpear de cerca con garras, puños o espadas? Elige Guerrero, Monje, Bárbaro o Paladín.',
      '¿Prefieres disparar rayos, fuego o energía psíquica a distancia? Elige Mago, Hechicero o Brujo.',
      '¿Prefieres el sigilo, críticos letales y acrobacias? Elige Pícaro (Asesino/Espadachín) o Explorador.',
      '¿Prefieres curar, proteger y controlar el campo? Elige Druida, Clérigo o Bardo.'
    ],
    proTip: 'Usa nuestro Buscador de Pokémon para ver las 2 o 3 configuraciones (Builds) más recomendadas para tu especie favorita.'
  },
  {
    stepNumber: 3,
    badge: 'Paso 3 · Las 6 Estadísticas',
    title: 'Traduce tus Stats Pokémon a D&D',
    subtitle: 'Cómo pasar de Ataque/Velocidad a Fuerza, Destreza y Carisma.',
    explanation:
      'En D&D usamos 6 atributos que van de 8 a 20. Puedes usar la Matriz Estándar (15, 14, 13, 12, 10, 8) y sumar +2 a tu estadística principal y +1 a la secundaria según la naturaleza de tu Pokémon:',
    checklist: [
      '💪 Fuerza (FUE) ← Ataque Físico pesado (Machamp, Tyranitar, Aggron).',
      '⚡ Destreza (DES) ← Velocidad, puntería y reflejos (Pikachu, Greninja, Scizor, Lucario).',
      '🛡️ Constitución (CON) ← PS (Puntos de Salud) y Defensa física (Snorlax, Blastoise, Venusaur).',
      '📘 Inteligencia (INT) ← Ataque Especial estudiado y cálculo (Alakazam, Magos Evocadores).',
      '🌿 Sabiduría (SAB) ← Defensa Especial, percepción, Aura y conexión natural (Lucario, Gardevoir, Druidas).',
      '✨ Carisma (CAR) ← Presencia, poder innato, intimidación o juramentos (Charizard, Ceruledge, Gengar, Eevee).'
    ],
    proTip: 'Tu modificador se calcula restando 10 al atributo y dividiendo entre 2 (ej. Destreza 16 = Modificador +3). ¡Ese +3 es lo que sumas al tirar el dado de 20 caras (d20)!'
  },
  {
    stepNumber: 4,
    badge: 'Paso 4 · Movimientos y Combate',
    title: 'Tus 4 Movimientos Insignia + Dotes D&D',
    subtitle: 'Combina ataques clásicos de Pokémon con las mecánicas de tu clase.',
    explanation:
      'En lugar de aprender docenas de hechizos confusos, en PokeD&D eliges 4 Movimientos Insignia de tu especie que evolucionan contigo y se combinan con los recursos de tu clase D&D:',
    checklist: [
      'Movimiento Base (Truco / Ataque Básico): Puedes usarlo todos los turnos sin límite (ej. Impactrueno, Puño Bala, Garra Dragón).',
      'Movimiento Táctico (Reacción o Acción Adicional): Movimientos como Ataque Rápido, Protección, Doble Equipo o Danza Espada.',
      'Movimiento Especial (Por Descanso Corto): Un ataque potente como Esfera Aural, Espada Lamento o Drenadoras.',
      'Movimiento Definitivo (Por Descanso Largo / Ranura Alta): Tu gran momento cinemático (Llamarada, Trueno, Hidrocañón, Martillo Colosal).'
    ],
    proTip: 'Puedes "re-saborear" cualquier conjuro de D&D como un movimiento Pokémon: "Bola de Fuego" es Llamarada, "Paso Brumoso" es Velocidad Extrema o Teletransporte.'
  },
  {
    stepNumber: 5,
    badge: 'Paso 5 · Historia y Evolución',
    title: 'Define tu Trasfondo e Hito de Evolución',
    subtitle: 'Tu origen narrativo y la promesa que despertará tu siguiente forma.',
    explanation:
      'Lo que hace mágico a PokeD&D es su historia. Tu personaje no vive dentro de una Pokébola: tiene sueños, cicatrices, aliados y un propósito dentro de un mundo de gremios, reinos y mazmorras misteriosas.',
    checklist: [
      'Elige un Trasfondo Pokémon: Define qué hacías antes de comenzar la campaña (te da 2 competencias en habilidades y un rasgo de rol).',
      'Crea tu Vínculo y Defecto: ¿A quién juraste proteger? ¿Qué debilidad o miedo debe superar tu personaje?',
      'Pacta tu Hito de Evolución: En PokeD&D no evolucionas solo por llegar a cierto nivel; evolucionas al cumplir un momento clave de tu historia personal.'
    ],
    proTip: 'Revisa la tabla de Trasfondos Pokémon aquí abajo para inspirarte en menos de un minuto.'
  }
];

export const pokemonBackgrounds = [
  {
    id: 'guild-rescuer',
    name: '🧭 Explorador del Gremio de Rescate',
    skills: 'Supervivencia y Percepción',
    idealFor: 'Pikachu, Eevee, Lucario, Charizard',
    description:
      'Formas parte de una hermandad de aventureros que acepta misiones en tablones de anuncios, explora mazmorras cambiantes y socorre a aldeas en peligro.',
    evolutionMilestone: 'Salvar a tu escuadrón o a un inocente en una situación donde antes habrías huido.'
  },
  {
    id: 'fallen-knight',
    name: '⚔️ Guardián Caído / Reliquia Ancestral',
    skills: 'Historia e Intimidación',
    idealFor: 'Ceruledge, Aegislash, Scizor, Golurk',
    description:
      'Serviste a un antiguo reino o templo que cayó en la ruina. Despertaste siglos después con un juramento pendiente o una deuda de honor que saldar.',
    evolutionMilestone: 'Recuperar el emblema perdido de tu orden o derrotar en duelo singular a quien traicionó tu juramento.'
  },
  {
    id: 'shadow-outcast',
    name: '🌙 Proscrito de las Sombras',
    skills: 'Sigilo y Engaño (o Juego de Manos)',
    idealFor: 'Greninja, Zoroark, Gengar, Scizor Asesino, Umbreon',
    description:
      'Creciste en los callejones ocultos o en bosques prohibidos donde nadie confiaba en tu especie. Aprendiste a sobrevivir gracias a tu astucia y velocidad.',
    evolutionMilestone: 'Arriesgar tu secreto o tu vida por primera vez para proteger a un compañero en quien decidiste confiar.'
  },
  {
    id: 'sacred-grove',
    name: '🌿 Custodio del Bosque Sagrado',
    skills: 'Naturaleza y Medicina',
    idealFor: 'Venusaur, Gardevoir, Decidueye, Celebi/Chansey',
    description:
      'Fuiste criado alrededor de un Árbol del Mundo o manantial espiritual. Sientes cuando la naturaleza sufre alteraciones mágicas.',
    evolutionMilestone: 'Purificar un santuario corrompido o sanar una plaga que amenazaba una región entera.'
  },
  {
    id: 'arena-contender',
    name: '🔥 Gladiador del Coliseo Real',
    skills: 'Atletismo y Actuación (o Intimidación)',
    idealFor: 'Machamp, Infernape, Hawlucha, Tinkaton, Blastoise',
    description:
      'Te forjaste en torneos de combate frente a multitudes. Buscas enfrentar a los rivales más fuertes del continente para probar tu valía.',
    evolutionMilestone: 'Levantarte tras caer a 0 PV en un combate contra un jefe colosal y liderar el contraataque.'
  },
  {
    id: 'arcane-scholar',
    name: '🔮 Erudito de la Torre Astral',
    skills: 'Conocimiento Arcano e Investigación',
    idealFor: 'Alakazam, Pikachu Mago, Delphox, Espeon',
    description:
      'Estudiaste los misterios de los Tipos Elementales, las piedras evolutivas y las leyendas de los Pokémon Míticos en una gran biblioteca.',
    evolutionMilestone: 'Descifrar un códice ancestral o canalizar un conjuro elemental de nivel superior para detener un cataclismo.'
  }
];
