# PokeD&D · Manual del Jugador, Buscador de Builds y Creador de Ficha

Aplicación web interactiva para **PokeD&D** (inspirada en https://pokedyd.online/), que fusiona las reglas de **Dungeons & Dragons 5e** con las **1,025 especies Pokémon**.

## ✨ Funcionalidades Principales

1. **📖 Inicio (Manual del Jugador 2026)**:
   - Portada épica con estética de grimorio/pergamino, sección *"El Llamado a la Aventura"*, cartas giratorias de especies iniciales, carrusel interactivo de las 5 mecánicas y roles de combate.
2. **🔍 Buscador Específico de Pokémon (Catálogo de 1,025 Especies + PokéAPI)**:
   - **Ideas Clásicas para Principiantes**: Sugerencias rápidas al entrar (*Pikachu Mago Evocador*, *Scizor Paladín Vengador / Pícaro Asesino*, *Lucario Monje del Aura*, *Ceruledge Paladín Caído*, *Eevee Bardo*, *Gengar Brujo*).
   - **Motor de Conversión D&D 5e**: Conectado al backend `.NET` y a `PokéAPI` para analizar cualquier Pokémon por nombre o número de Pokédex, calculando sus 6 atributos D&D (`FUE`, `DES`, `CON`, `INT`, `SAB`, `CAR`), Clase de Armadura natural (`CA`), Velocidad y de **2 a 3 opciones de personaje (Builds)** listas para jugar.
3. **⚔️ Compendio de Arquetipos de D&D × Pokémon**:
   - Guía filtrable por Clase D&D (Paladín, Monje, Pícaro/Asesino, Mago/Hechicero, Brujo/Explorador, Guerrero/Bárbaro, Druida/Clérigo/Bardo) con sus subclases y especies ideales.
4. **📜 Guía de Hoja de Personaje, Trasfondos e Hitos de Evolución**:
   - Tutorial interactivo en 5 pasos para aprender a crear un personaje desde cero.
   - Catálogo de **Trasfondos Pokémon** (*Explorador del Gremio*, *Guardián Caído*, *Proscrito de las Sombras*, *Custodio del Bosque Sagrado*, *Gladiador del Coliseo*, *Erudito de la Torre Astral*) con su **Hito Narrativo de Evolución**.
   - **Visor y Constructor Interactivo de Hoja de Personaje** con modo explicativo para principiantes e impresión directa en PDF.

## 📁 Estructura del Proyecto

- **`PokeDND/`**: Backend API en ASP.NET Core (.NET 9) con caché en memoria, integración con PokéAPI y motor de adaptación D&D (`/api/pokednd/catalog`, `/api/pokednd/pokemon/{nameOrId}` y `/api/pokednd/health`).
- **`pokedyd-manual/`**: Frontend en React 19 + Vite 7 con cliente híbrido (consume el backend `.NET` y cuenta con fallback directo a `PokéAPI`), Hoja de Personaje Oficial PokeD&D 2026 con las 18 habilidades, salvaciones, Move Power y animación de rellenado en directo.

## 🚀 Cómo Ejecutar

### 1. Backend (.NET 9)
```bash
cd PokeDND
dotnet run
```
*(Se ejecuta por defecto en `http://localhost:5266` con Swagger en `/swagger`).*

### 2. Frontend (React + Vite)
```bash
cd pokedyd-manual
npm install
npm run dev
```
*(Se ejecuta en `http://localhost:5173`).*
