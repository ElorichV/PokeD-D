import React, { useState, useEffect } from 'react';
import { pokemonData } from './data/pokemonData';
import { classData } from './data/classData';
import { faqData } from './data/faqData';
import PokemonCard from './components/PokemonCard';

function App() {
  const [activeTab, setActiveTab] = useState('Combatientes');
  const [openFaq, setOpenFaq] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { title: "🛡️ Combate Táctico", desc: "Estrategia en cuadrícula de batalla." },
    { title: "🧬 Evolución Narrativa", desc: "Hitos de historia que transforman tu personaje." },
    { title: "✨ Habilidades Híbridas", desc: "Combina ataques Pokémon con dotes de D&D." }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) el.classList.add('active');
      });
      const btn = document.getElementById('scrollTop');
      if (window.scrollY > 300) btn?.classList.add('visible');
      else btn?.classList.remove('visible');
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="book-container">
      <nav>
        <a href="#inicio">Inicio</a>
        <a href="#razas">Especies</a>
        <a href="#mecanicas">Mecánicas</a>
        <a href="#clases">Arquetipos</a>
        <a href="#faq">FAQ</a>
      </nav>

      <header id="inicio" className="cover">
        <h1>PokeD&D</h1>
        <p>Manual del Jugador 2026</p>
      </header>

      <section id="razas" className="page-content" style={{ background: 'var(--pergamino-oscuro)' }}>
        <h2 style={{ textAlign: 'center' }}>Especies</h2>
        <div className="pokemon-cards reveal">
          {pokemonData?.map(p => <PokemonCard key={p.id} pokemon={p} />)}
        </div>
      </section>

      <section id="mecanicas" className="carousel-section">
        <div className="carousel-container">
          <div className="slides" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {slides.map((s, i) => (
              <div key={i} className="slide"><h3>{s.title}</h3><p>{s.desc}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="clases" className="page-content">
        <div className="tabs-container">
          <div className="tab-buttons">
            {Object.keys(classData).map(tab => (
              <button key={tab} className={`tab-btn ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>{tab}</button>
            ))}
          </div>
          <div className="box">
            <h3>{activeTab} - {classData[activeTab]?.title}</h3>
            <p>{classData[activeTab]?.description}</p>
            <ul>
              {/* PROTECCIÓN CONTRA EL ERROR DE .MAP() */}
              {classData[activeTab]?.combinations?.map((c, i) => (
                <li key={i}><strong>{c.name}:</strong> {c.effect}</li>
              )) || <li>Cargando...</li>}
            </ul>
          </div>
        </div>
      </section>

      <section id="faq" className="page-content" style={{ background: 'var(--pergamino-oscuro)' }}>
        <div style={{ maxWidth: '900px', margin: 'auto' }}>
          {faqData.map(f => (
            <div key={f.id} className={`faq-item ${openFaq === f.id ? 'active' : ''}`} onClick={() => setOpenFaq(openFaq === f.id ? null : f.id)}>
              <div className="faq-question"><span>{f.q}</span><span>▼</span></div>
              <div className="faq-answer">{f.a}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="scroll-top" id="scrollTop" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>↑</div>
    </div>
  );
}

export default App;