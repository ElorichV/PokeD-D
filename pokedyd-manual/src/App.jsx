import React, { useState, useEffect } from 'react';
import { pokemonData } from './data/pokemonData';
import { classData } from './data/classData';
import { faqData } from './data/faqData';
import PokemonCard from './components/PokemonCard';
import PokemonSearchView from './components/PokemonSearchView';
import ArchetypesView from './components/ArchetypesView';
import CharacterSheetGuideView from './components/CharacterSheetGuideView';
import { fetchPokemonDndProfile } from './services/pokeDndClient';

function App() {
  const [activeView, setActiveView] = useState('inicio');
  const [activeTab, setActiveTab] = useState('Combatientes');
  const [openFaq, setOpenFaq] = useState(1);
  const [currentSlide, setCurrentSlide] = useState(0);

  const [searchTargetKey, setSearchTargetKey] = useState('scizor');
  const [sheetPokemon, setSheetPokemon] = useState(null);
  const [sheetBuild, setSheetBuild] = useState(null);

  const slides = [
    {
      title: '🛡️ Combate Táctico Avanzado',
      desc: 'Usa el posicionamiento estratégico y las debilidades elementales en una cuadrícula de batalla de 5 pies. Combina ataques de oportunidad con movimientos característicos de Pokémon para crear combos devastadores.'
    },
    {
      title: '🧬 Evolución Narrativa',
      desc: 'La evolución requiere cumplir requisitos de historia y desarrollo de personaje, no solo experiencia. Cada evolución es un momento épico que transforma tu gameplay y tu rol en la historia.'
    },
    {
      title: '✨ Habilidades de Clase Híbridas',
      desc: 'Combina ataques Pokémon icónicos con habilidades de clase D&D para crear estilos de combate únicos. Un Paladín Ceruledge o Scizor puede imbuir Golpe Divino en sus ataques característicos.'
    },
    {
      title: '🎭 Sistema de Tipos Elemental',
      desc: 'Los tipos no solo afectan el combate: influyen en interacciones sociales, exploración y resolución de puzzles. Un tipo Fantasma puede atravesar paredes, un tipo Psíquico leer emociones.'
    },
    {
      title: '🗺️ Exploración Inmersiva',
      desc: 'Mazmorras diseñadas específicamente para aprovechar las habilidades de diferentes tipos de Pokémon. Secretos que solo un tipo Agua puede descubrir, caminos que solo un tipo Volador puede alcanzar.'
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const btn = document.getElementById('scrollTop');
      if (window.scrollY > 300) btn?.classList.add('visible');
      else btn?.classList.remove('visible');
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const navigateToView = (viewName) => {
    setActiveView(viewName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInspectPokemonInSearch = (speciesKey) => {
    setSearchTargetKey(speciesKey);
    navigateToView('buscador');
  };

  const handleOpenInSheet = (profileObj, buildObj) => {
    setSheetPokemon(profileObj);
    setSheetBuild(buildObj || profileObj?.recommendedBuilds?.[0]);
    navigateToView('hoja');
    setTimeout(() => {
      document.getElementById('visor-hoja-personaje')?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  const handleOpenSpeciesKeyInSheet = async (speciesKey) => {
    const profileObj = await fetchPokemonDndProfile(speciesKey);
    if (profileObj) {
      handleOpenInSheet(profileObj, profileObj.recommendedBuilds?.[0]);
    }
  };

  return (
    <div className="book-container">
      {/* NAVEGACIÓN PRINCIPAL DEL LIBRO */}
      <nav aria-label="Navegación principal del Manual PokeD&D">
        <button
          type="button"
          className={`nav-link-btn ${activeView === 'inicio' ? 'active' : ''}`}
          onClick={() => navigateToView('inicio')}
        >
          📖 Inicio
        </button>
        <button
          type="button"
          className={`nav-link-btn ${activeView === 'buscador' ? 'active' : ''}`}
          onClick={() => navigateToView('buscador')}
        >
          🔍 Buscador Pokémon
        </button>
        <button
          type="button"
          className={`nav-link-btn ${activeView === 'arquetipos' ? 'active' : ''}`}
          onClick={() => navigateToView('arquetipos')}
        >
          ⚔️ Arquetipos D&D
        </button>
        <button
          type="button"
          className={`nav-link-btn ${activeView === 'hoja' ? 'active' : ''}`}
          onClick={() => navigateToView('hoja')}
        >
          📜 Hoja de Personaje
        </button>
        <button
          type="button"
          className={`nav-link-btn ${activeView === 'faq' ? 'active' : ''}`}
          onClick={() => navigateToView('faq')}
        >
          ❓ FAQ y Gremio
        </button>
      </nav>

      {/* ==================== VISTA 1: INICIO (MANUAL PRINCIPAL) ==================== */}
      {activeView === 'inicio' && (
        <>
          <header id="inicio" className="cover">
            <h1>PokeD&D</h1>
            <p>
              <em>Manual del Jugador - Edición Épica 2026</em>
            </p>
            <div className="divider" style={{ width: '250px' }}></div>
            <p style={{ fontSize: '1.5em', fontWeight: 'bold' }}>
              No eres un entrenador.{' '}
              <strong style={{ color: 'var(--oro)' }}>Eres un Pokémon.</strong>
            </p>
            <p style={{ marginTop: '20px', fontSize: '1.15em' }}>
              ✨ Donde la magia de los dados encuentra el poder de la evolución ✨
            </p>

            {/* ACCESOS DIRECTOS A LAS 3 HERRAMIENTAS NUEVAS */}
            <div className="hero-cta-cards">
              <div className="hero-cta-card" onClick={() => navigateToView('buscador')}>
                <span className="cta-icon">🔍</span>
                <h3>¿Cómo juego a mi Pokémon?</h3>
                <p>
                  Busca cualquiera de los <strong>1,025 Pokémon</strong> (Pikachu Mago, Scizor Paladín o Asesino...) y descubre sus mejores builds.
                </p>
                <span className="cta-action-text">Abrir Buscador PokéD&D →</span>
              </div>

              <div className="hero-cta-card" onClick={() => navigateToView('arquetipos')}>
                <span className="cta-icon">⚔️</span>
                <h3>Arquetipos de D&D × Pokémon</h3>
                <p>
                  Explora las clases de D&D adaptadas: Lucario Monje del Aura, Ceruledge Paladín Caído, Greninja Shinobi y más.
                </p>
                <span className="cta-action-text">Ver Compendio de Clases →</span>
              </div>

              <div className="hero-cta-card" onClick={() => navigateToView('hoja')}>
                <span className="cta-icon">📜</span>
                <h3>Crea tu Hoja e Historia</h3>
                <p>
                  Guía paso a paso para principiantes, trasfondos Pokémon e Hitos de Evolución con visor interactivo de ficha.
                </p>
                <span className="cta-action-text">Armar Hoja de Personaje →</span>
              </div>
            </div>
          </header>

          {/* ¿QUÉ ES POKED&D? (Rescatado de pokedyd.online) */}
          <section id="que-es" className="page-content">
            <h2 style={{ textAlign: 'center', fontSize: '2.5em' }}>El Llamado a la Aventura</h2>
            <div className="divider"></div>
            <p style={{ textAlign: 'center', fontSize: '1.2em', marginBottom: '40px' }}>
              PokeD&D es una fusión única donde la estrategia de los juegos de rol de mesa clásicos
              se encuentra con el mundo mágico de los monstruos de bolsillo.
            </p>

            <div className="box">
              <h3 style={{ textAlign: 'center', fontSize: '1.8em', marginBottom: '15px' }}>
                ¿Por qué jugar PokeD&D?
              </h3>
              <ul style={{ fontSize: '1.1em', lineHeight: '2', paddingLeft: '20px' }}>
                <li>
                  <strong>🎭 Identidad Única:</strong> Elige tu especie Pokémon como tu raza base y vive una experiencia de roleplay incomparable.
                </li>
                <li>
                  <strong>⚔️ Clases Adaptadas:</strong> Sé un Pícaro tipo Siniestro sigiloso, un Paladín Caído de fuego espectral, un Monje del Aura o un Mago eléctrico devastador.
                </li>
                <li>
                  <strong>🌟 Evolución Significativa:</strong> Evolucionar no es solo subir estadísticas, es un hito narrativo que cambia tu historia.
                </li>
                <li>
                  <strong>🎲 Sistema Balanceado:</strong> Mecánicas diseñadas para que tanto veteranos de D&D 5e como nuevos jugadores aprendan en minutos.
                </li>
                <li>
                  <strong>🗺️ Campañas Épicas:</strong> Desde gremios de rescate y mazmorras misteriosas hasta batallas legendarias contra Pokémon míticos.
                </li>
              </ul>
            </div>
          </section>

          {/* ESPECIES DESTACADAS */}
          <section
            id="razas"
            className="page-content"
            style={{ background: 'var(--pergamino-oscuro)' }}
          >
            <h2 style={{ textAlign: 'center', fontSize: '2.5em' }}>Especies Iniciales Destacadas</h2>
            <div className="divider"></div>
            <p style={{ textAlign: 'center', fontSize: '1.1em', marginBottom: '35px' }}>
              Pasa el cursor sobre cada carta para descubrir sus habilidades únicas o abre el Buscador para ver las 1,025 especies.
            </p>

            <div className="pokemon-cards">
              {pokemonData?.map((p) => (
                <PokemonCard
                  key={p.id}
                  pokemon={p}
                  onInspect={handleInspectPokemonInSearch}
                />
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '35px' }}>
              <button
                type="button"
                className="button-gold"
                onClick={() => navigateToView('buscador')}
              >
                <span>🔍 Buscar entre los 1,025 Pokémon de la Pokédex</span>
              </button>
            </div>
          </section>

          {/* CARRUSEL DE MECÁNICAS */}
          <section id="mecanicas" className="carousel-section">
            <h2 style={{ textAlign: 'center', fontSize: '2.5em' }}>Mecánicas de Juego</h2>
            <div className="divider"></div>

            <div className="carousel-container">
              <div
                className="slides"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {slides.map((s, i) => (
                  <div key={i} className="slide">
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                ))}
              </div>
              <div className="carousel-btns">
                <button
                  type="button"
                  className="c-btn"
                  aria-label="Anterior mecánica"
                  onClick={() =>
                    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
                  }
                >
                  ❮
                </button>
                <button
                  type="button"
                  className="c-btn"
                  aria-label="Siguiente mecánica"
                  onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                >
                  ❯
                </button>
              </div>
            </div>

            <div className="carousel-indicators">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Ir a mecánica ${idx + 1}`}
                  className={`indicator ${currentSlide === idx ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(idx)}
                />
              ))}
            </div>
          </section>

          {/* RESUMEN DE ROLES Y ENLACE A ARQUETIPOS */}
          <section id="clases" className="page-content">
            <h2 style={{ textAlign: 'center', fontSize: '2.5em' }}>Roles en el Campo de Batalla</h2>
            <div className="divider"></div>
            <div className="tabs-container">
              <div className="tab-buttons">
                {Object.keys(classData).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="box">
                <h3 style={{ fontSize: '1.8em' }}>
                  {activeTab} - {classData[activeTab]?.title}
                </h3>
                <p style={{ fontSize: '1.1em', marginTop: '10px' }}>
                  {classData[activeTab]?.description}
                </p>
                <div className="divider" style={{ margin: '25px 0' }}></div>
                <ul style={{ fontSize: '1.05em', lineHeight: '1.9', paddingLeft: '20px' }}>
                  {classData[activeTab]?.combinations?.map((c, i) => (
                    <li key={i}>
                      <strong>{c.name}:</strong> {c.effect}
                    </li>
                  ))}
                </ul>
                <p style={{ marginTop: '20px', fontStyle: 'italic', color: 'var(--oro)' }}>
                  "{classData[activeTab]?.quote}"
                </p>
                <div style={{ marginTop: '25px', textAlign: 'center' }}>
                  <button
                    type="button"
                    className="button-gold"
                    onClick={() => navigateToView('arquetipos')}
                  >
                    <span>⚔️ Explorar Todos los Arquetipos D&D (Monje, Paladín Caído, Asesino...)</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ==================== VISTA 2: BUSCADOR POKÉMON ==================== */}
      {activeView === 'buscador' && (
        <PokemonSearchView
          initialPokemonKey={searchTargetKey}
          onOpenInSheet={handleOpenInSheet}
        />
      )}

      {/* ==================== VISTA 3: ARQUETIPOS D&D ==================== */}
      {activeView === 'arquetipos' && (
        <ArchetypesView
          onSelectSpeciesForSearch={handleInspectPokemonInSearch}
          onOpenSpeciesInSheet={handleOpenSpeciesKeyInSheet}
        />
      )}

      {/* ==================== VISTA 4: HOJA DE PERSONAJE Y GUÍA ==================== */}
      {activeView === 'hoja' && (
        <CharacterSheetGuideView
          preselectedPokemon={sheetPokemon}
          preselectedBuild={sheetBuild}
        />
      )}

      {/* ==================== VISTA 5: FAQ Y GREMIO ==================== */}
      {activeView === 'faq' && (
        <>
          <section
            id="faq"
            className="page-content"
            style={{ background: 'var(--pergamino-oscuro)' }}
          >
            <h2 style={{ textAlign: 'center', fontSize: '2.5em' }}>Preguntas Frecuentes</h2>
            <div className="divider"></div>

            <div style={{ maxWidth: '900px', margin: '40px auto' }}>
              {faqData.map((f) => (
                <div
                  key={f.id}
                  className={`faq-item ${openFaq === f.id ? 'active' : ''}`}
                  onClick={() => setOpenFaq(openFaq === f.id ? null : f.id)}
                >
                  <div className="faq-question">
                    <span>{f.q}</span>
                    <span className="faq-icon">▼</span>
                  </div>
                  <div className="faq-answer">{f.a}</div>
                </div>
              ))}
            </div>
          </section>

          <section id="contacto" className="contact-section">
            <h2 style={{ textAlign: 'center', fontSize: '2.5em' }}>Únete al Gremio</h2>
            <div className="divider"></div>
            <p style={{ textAlign: 'center', fontSize: '1.1em', marginBottom: '35px' }}>
              ¿Tienes dudas, sugerencias de builds o quieres reportar un error en el manual?
              <br />
              ¡Nos encantaría escucharte!
            </p>

            <form
              className="contact-form"
              action="https://formspree.io/f/xjgewlzl"
              method="POST"
            >
              <input
                type="text"
                name="nombre"
                placeholder="Tu nombre de Aventurero"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Tu correo (Pidgey-Post)"
                required
              />
              <textarea
                name="mensaje"
                rows="5"
                placeholder="Escribe tu mensaje aquí... (sugerencias de Pokémon, arquetipos, preguntas)"
                required
              ></textarea>
              <input type="hidden" name="_subject" value="Nuevo mensaje desde PokeD&D" />
              <button type="submit" className="button-gold">
                <span style={{ position: 'relative' }}>Enviar Mensaje</span>
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <a
                href="https://itch.io/game/summary/3822723"
                target="_blank"
                rel="noreferrer"
                className="button-gold"
                style={{ textDecoration: 'none', display: 'inline-block' }}
              >
                <span style={{ position: 'relative' }}>
                  📥 Descargar Manual Completo en Itch.io
                </span>
              </a>
            </div>

            <div
              style={{
                textAlign: 'center',
                marginTop: '50px',
                paddingTop: '35px',
                borderTop: '2px solid var(--oro)'
              }}
            >
              <h3 style={{ fontFamily: "'MedievalSharp', cursive", marginBottom: '20px' }}>
                Síguenos en Redes
              </h3>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '30px',
                  flexWrap: 'wrap',
                  fontSize: '2em'
                }}
              >
                <a
                  href="https://chat.whatsapp.com/Lp5Kk2lOPLVBJd5QSSXxXp"
                  target="_blank"
                  rel="noreferrer"
                  title="Comunidad de WhatsApp"
                  style={{ textDecoration: 'none' }}
                >
                  💬
                </a>
                <a
                  href="https://www.instagram.com/thelast.paladin"
                  target="_blank"
                  rel="noreferrer"
                  title="Instagram"
                  style={{ textDecoration: 'none' }}
                >
                  📷
                </a>
                <a
                  href="https://www.tiktok.com/@pokedyd"
                  target="_blank"
                  rel="noreferrer"
                  title="TikTok"
                  style={{ textDecoration: 'none' }}
                >
                  🎮
                </a>
                <a
                  href="https://discord.com/invite/pjZ9w3P66e"
                  target="_blank"
                  rel="noreferrer"
                  title="Servidor de Discord"
                  style={{ textDecoration: 'none' }}
                >
                  🎲
                </a>
              </div>
            </div>
          </section>
        </>
      )}

      {/* FOOTER GLOBAL */}
      <footer>
        <p style={{ fontSize: '1.3em', fontFamily: "'MedievalSharp', cursive" }}>
          <strong>PokeD&D</strong> · Un proyecto comunitario sin fines de lucro
        </p>
        <p style={{ marginTop: '12px' }}>Creado con ❤️ por jugadores, para jugadores</p>

        <div className="footer-links">
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => navigateToView('inicio')}
          >
            Inicio
          </button>
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => navigateToView('buscador')}
          >
            Buscador Pokémon
          </button>
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => navigateToView('arquetipos')}
          >
            Arquetipos D&D
          </button>
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => navigateToView('hoja')}
          >
            Hoja de Personaje
          </button>
          <a
            href="https://itch.io/game/summary/3822723"
            target="_blank"
            rel="noreferrer"
          >
            Descargar en Itch.io
          </a>
        </div>

        <div className="divider" style={{ margin: '25px auto', maxWidth: '600px' }}></div>

        <p style={{ fontSize: '0.85em', opacity: 0.75 }}>
          Pokémon es marca registrada de Nintendo / Creatures Inc. / GAME FREAK inc.
          <br />
          Dungeons & Dragons es marca registrada de Wizards of the Coast.
          <br />
          Este es un proyecto fan-made sin afiliación oficial.
        </p>
      </footer>

      <div
        className="scroll-top"
        id="scrollTop"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </div>
    </div>
  );
}

export default App;
