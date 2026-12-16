using System.Text.Json;
using Microsoft.Extensions.Caching.Memory;
using PokeD_D.Models;

namespace PokeD_D.Services;

public class PokeDndService
{
    private readonly HttpClient _httpClient;
    private readonly IMemoryCache _cache;
    private static readonly Dictionary<string, string> TypeTranslations = new(StringComparer.OrdinalIgnoreCase)
    {
        ["normal"] = "Normal",
        ["fire"] = "Fuego",
        ["water"] = "Agua",
        ["grass"] = "Planta",
        ["electric"] = "Eléctrico",
        ["ice"] = "Hielo",
        ["fighting"] = "Lucha",
        ["poison"] = "Veneno",
        ["ground"] = "Tierra",
        ["flying"] = "Volador",
        ["psychic"] = "Psíquico",
        ["bug"] = "Bicho",
        ["rock"] = "Roca",
        ["ghost"] = "Fantasma",
        ["dragon"] = "Dragón",
        ["dark"] = "Siniestro",
        ["steel"] = "Acero",
        ["fairy"] = "Hada"
    };

    public PokeDndService(HttpClient httpClient, IMemoryCache cache)
    {
        _httpClient = httpClient;
        _httpClient.BaseAddress = new Uri("https://pokeapi.co/api/v2/");
        _cache = cache;
    }

    public async Task<List<CatalogPokemonSummary>> GetCatalogAsync(string? search, int limit = 60, int offset = 0, CancellationToken ct = default)
    {
        var allSpecies = await GetFullPokeApiIndexAsync(ct);
        IEnumerable<(int Id, string Name)> query = allSpecies;

        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim().ToLowerInvariant();
            query = query.Where(p => p.Name.Contains(term) || p.Id.ToString() == term);
        }

        var page = query.Skip(Math.Max(0, offset)).Take(Math.Clamp(limit, 1, 150)).ToList();

        return page.Select(p =>
        {
            var hasCurated = CuratedFeaturedTitles.TryGetValue(p.Name, out var featuredTitle);
            return new CatalogPokemonSummary(
                Id: p.Id,
                Name: p.Name,
                DisplayName: FormatName(p.Name),
                SpriteUrl: $"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/{p.Id}.png",
                ArtworkUrl: $"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{p.Id}.png",
                Types: CuratedTypes.TryGetValue(p.Name, out var t) ? t : [],
                FeaturedBuildTitle: featuredTitle ?? "Adaptación Dinámica D&D 5e",
                HasCuratedBuilds: hasCurated
            );
        }).ToList();
    }

    public async Task<PokemonDndProfile?> GetPokemonDndProfileAsync(string nameOrId, CancellationToken ct = default)
    {
        if (string.IsNullOrWhiteSpace(nameOrId))
            return null;

        var cleanKey = nameOrId.Trim().ToLowerInvariant();
        var cacheKey = $"pokednd_profile_{cleanKey}";
        if (_cache.TryGetValue(cacheKey, out PokemonDndProfile? cached) && cached is not null)
            return cached;

        using var response = await _httpClient.GetAsync($"pokemon/{Uri.EscapeDataString(cleanKey)}", ct);
        if (!response.IsSuccessStatusCode)
            return null;

        using var doc = await JsonDocument.ParseAsync(await response.Content.ReadAsStreamAsync(ct), cancellationToken: ct);
        var root = doc.RootElement;

        var id = root.GetProperty("id").GetInt32();
        var name = root.GetProperty("name").GetString() ?? cleanKey;

        var types = new List<string>();
        foreach (var t in root.GetProperty("types").EnumerateArray())
        {
            var typeName = t.GetProperty("type").GetProperty("name").GetString();
            if (!string.IsNullOrEmpty(typeName))
                types.Add(typeName);
        }

        var baseStats = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
        foreach (var s in root.GetProperty("stats").EnumerateArray())
        {
            var statName = s.GetProperty("stat").GetProperty("name").GetString() ?? "";
            var statVal = s.GetProperty("base_stat").GetInt32();
            baseStats[statName] = statVal;
        }

        var abilities = new List<string>();
        foreach (var a in root.GetProperty("abilities").EnumerateArray())
        {
            var abName = a.GetProperty("ability").GetProperty("name").GetString();
            if (!string.IsNullOrEmpty(abName))
                abilities.Add(FormatName(abName));
        }

        var profile = BuildDndProfileFromStats(id, name, types, baseStats, abilities);
        _cache.Set(cacheKey, profile, TimeSpan.FromHours(6));
        return profile;
    }

    private async Task<List<(int Id, string Name)>> GetFullPokeApiIndexAsync(CancellationToken ct)
    {
        const string cacheKey = "pokeapi_full_index_1025";
        if (_cache.TryGetValue(cacheKey, out List<(int Id, string Name)>? cached) && cached is not null)
            return cached;

        using var response = await _httpClient.GetAsync("pokemon?limit=1025&offset=0", ct);
        response.EnsureSuccessStatusCode();

        using var doc = await JsonDocument.ParseAsync(await response.Content.ReadAsStreamAsync(ct), cancellationToken: ct);
        var results = new List<(int Id, string Name)>();
        var idx = 1;
        foreach (var el in doc.RootElement.GetProperty("results").EnumerateArray())
        {
            var name = el.GetProperty("name").GetString() ?? $"pokemon-{idx}";
            var url = el.GetProperty("url").GetString() ?? "";
            var parts = url.TrimEnd('/').Split('/');
            var parsedId = int.TryParse(parts.LastOrDefault(), out var pid) ? pid : idx;
            results.Add((parsedId, name));
            idx++;
        }

        _cache.Set(cacheKey, results, TimeSpan.FromHours(12));
        return results;
    }

    private static PokemonDndProfile BuildDndProfileFromStats(
        int id,
        string name,
        List<string> types,
        Dictionary<string, int> baseStats,
        List<string> abilities)
    {
        int hp = baseStats.GetValueOrDefault("hp", 70);
        int atk = baseStats.GetValueOrDefault("attack", 70);
        int def = baseStats.GetValueOrDefault("defense", 70);
        int spAtk = baseStats.GetValueOrDefault("special-attack", 70);
        int spDef = baseStats.GetValueOrDefault("special-defense", 70);
        int spd = baseStats.GetValueOrDefault("speed", 70);

        int ToDndScore(int pokeStat) => Math.Clamp(8 + (int)Math.Round((pokeStat - 45) / 8.5), 8, 18);

        var scores = new DndAbilityScores(
            Str: ToDndScore(atk),
            Dex: ToDndScore(spd),
            Con: ToDndScore((int)Math.Round(hp * 0.55 + def * 0.45)),
            Int: ToDndScore(spAtk),
            Wis: ToDndScore(spDef),
            Cha: ToDndScore((int)Math.Round(spAtk * 0.6 + spDef * 0.4))
        );

        int speedFeet = spd >= 105 ? 40 : spd >= 75 ? 35 : spd >= 45 ? 30 : 25;
        int dexMod = (scores.Dex - 10) / 2;
        int baseAc = def >= 110 ? 16 : def >= 85 ? 14 + Math.Min(2, Math.Max(0, dexMod)) : 12 + Math.Max(0, dexMod);

        var typesEs = types.Select(t => TypeTranslations.GetValueOrDefault(t, FormatName(t))).ToList();
        var primaryAbility = abilities.FirstOrDefault() ?? "Instinto Pokémon";
        var speciesTrait = $"Rasgo Innato ({primaryAbility}): Aporta afinidad elemental ({string.Join("/", typesEs)}) y resistencia natural en exploración y combate.";

        var builds = GenerateDynamicBuilds(name, types, typesEs, atk, def, spAtk, spDef, spd);

        return new PokemonDndProfile(
            Id: id,
            Name: name,
            DisplayName: FormatName(name),
            SpriteUrl: $"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/{id}.png",
            ArtworkUrl: $"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{id}.png",
            Types: types,
            TypesEs: typesEs,
            SpeciesTrait: speciesTrait,
            SpeedFeet: speedFeet,
            BaseArmorClass: baseAc,
            SuggestedScores: scores,
            BaseStats: baseStats,
            RecommendedBuilds: builds,
            BeginnerTip: $"Para jugar a {FormatName(name)} por primera vez, elige la Opción #1 ({builds[0].Title}): aprovecha sus estadísticas naturales sin complicarte con reglas avanzadas."
        );
    }

    private static List<PokemonBuildOption> GenerateDynamicBuilds(
        string name,
        List<string> types,
        List<string> typesEs,
        int atk,
        int def,
        int spAtk,
        int spDef,
        int spd)
    {
        var displayName = FormatName(name);
        var typeLabel = string.Join("/", typesEs);
        var list = new List<PokemonBuildOption>();

        bool isPhysical = atk >= spAtk;
        bool isFast = spd >= 85;
        bool isTanky = def >= 95 || spDef >= 95;

        if (isPhysical && isFast)
        {
            list.Add(new PokemonBuildOption(
                Id: $"{name}-rogue-monk",
                Title: $"{displayName} Asesino / Monje Veloz",
                DndClass: types.Contains("fighting") ? "Monje" : "Pícaro",
                Archetype: types.Contains("fighting") ? "Camino de la Mano Abierta / Aura" : "Asesino / Espadachín",
                Role: "Daño Explosivo y Movilidad",
                Difficulty: "Fácil (Ideal para nuevos)",
                IsMostPopular: true,
                Summary: $"Aprovecha la alta Velocidad y Ataque de {displayName} para entrar en combate, asestar golpes críticos con ventaja y reposicionarse sin provocar ataques de oportunidad.",
                PrimaryStats: "Destreza > Constitución > Sabiduría",
                NaturalArmorFormula: "12 + Mod. Destreza",
                HitDie: "1d8",
                SignatureMoves: ["Ataque Rápido (Acción Adicional)", "Danza Espada (+2 al daño por turno)", "Golpe Crítico Elemental"],
                DndSynergies: ["Ataque Furtivo / Artes Marciales", "Evasión ante áreas elementales", "Paso Ligero en cuadrícula"],
                RoleplayHook: $"Un explorador ágil de tipo {typeLabel} que confía en sus reflejos antes que en la fuerza bruta.",
                SavingThrows: types.Contains("fighting") ? ["Fuerza", "Destreza"] : ["Destreza", "Inteligencia"],
                DetailedMoves:
                [
                    new PokemonMoveDetail("Ataque Rápido", "15 pies", "1 Acción Adicional", "+5", $"1d6 + DES ({typeLabel})", "Acometida relámpago que no provoca ataques de oportunidad.", "Gana ventaja si actúas antes que el objetivo."),
                    new PokemonMoveDetail("Danza Espada", "Personal", "1 Acción Adicional", "—", "Potenciador", "Afila tus reflejos y técnica ofensiva.", "+2 al daño de tus ataques durante 1 minuto."),
                    new PokemonMoveDetail("Golpe Crítico Elemental", "5 pies (Melee)", "1 Acción", "+5", $"2d6 + DES ({typeLabel})", "Ataque preciso a puntos vitales del enemigo.", "Crítico con 19-20 si tienes ventaja.")
                ]
            ));
        }
        else if (!isPhysical)
        {
            list.Add(new PokemonBuildOption(
                Id: $"{name}-caster",
                Title: $"{displayName} Evocador / Hechicero Elemental",
                DndClass: "Hechicero / Mago",
                Archetype: $"Linaje Elemental ({typeLabel}) / Evocación",
                Role: "Lanzador de Conjuros a Distancia",
                Difficulty: "Fácil (Ideal para nuevos)",
                IsMostPopular: true,
                Summary: $"Canaliza el alto Ataque Especial de {displayName} para transformar sus movimientos clásicos de tipo {typeLabel} en trucos y conjuros de área devastadores.",
                PrimaryStats: "Carisma o Inteligencia > Constitución > Destreza",
                NaturalArmorFormula: "13 + Mod. Destreza (Armadura Elemental)",
                HitDie: "1d6",
                SignatureMoves: ["Rayo / Pulso Elemental (Truco 1d10)", "Estallido de Energía (Área 3d8)", "Escudo Místico (Reacción)"],
                DndSynergies: ["Metamagia: Conjuro Potenciado", "Recuperación Arcana", $"Afinidad Elemental ({typeLabel})"],
                RoleplayHook: $"Un canalizador innato de energía {typeLabel} cuyas emociones hacen vibrar el ambiente.",
                SavingThrows: ["Constitución", "Carisma"],
                DetailedMoves:
                [
                    new PokemonMoveDetail("Pulso Elemental", "90 pies", "1 Acción", "+5", $"1d10 ({typeLabel})", "Descarga elemental dirigida a un objetivo.", "Ignora cobertura media."),
                    new PokemonMoveDetail("Estallido de Energía", "60 pies (Radio 15)", "1 Acción", "CD 13", $"3d8 ({typeLabel})", "Explosión elemental en área.", "Salvación de DES para mitad de daño."),
                    new PokemonMoveDetail("Escudo Místico", "Personal", "1 Reacción", "—", "+5 CA", "Barrera elemental instantánea al recibir un golpe.", "Dura hasta el inicio de tu próximo turno.")
                ]
            ));
        }
        else
        {
            list.Add(new PokemonBuildOption(
                Id: $"{name}-paladin-fighter",
                Title: $"{displayName} Paladín / Campeón de Vanguardia",
                DndClass: "Paladín / Guerrero",
                Archetype: "Juramento de los Antiguos / Maestro de Batalla",
                Role: "Combatiente de Primera Línea",
                Difficulty: "Fácil (Ideal para nuevos)",
                IsMostPopular: true,
                Summary: $"Combina la potencia física y aguante de {displayName} para dominar el frente de batalla, protegiendo aliados y descargando golpes cargados de energía {typeLabel}.",
                PrimaryStats: "Fuerza > Constitución > Carisma",
                NaturalArmorFormula: "16 (Coraza Natural)",
                HitDie: "1d10",
                SignatureMoves: ["Golpe Divino Elemental (+2d8)", "Embate Pesado (Derribo)", "Defensa Férrea (+2 CA)"],
                DndSynergies: ["Estilo de Combate Defensivo", "Tomar Aliento / Imposición de Manos", "Ataque Extra"],
                RoleplayHook: $"Un guardián veterano que jamás retrocede cuando su grupo está en peligro.",
                SavingThrows: ["Sabiduría", "Carisma"],
                DetailedMoves:
                [
                    new PokemonMoveDetail("Golpe Divino Elemental", "5 pies (Melee)", "1 Acción", "+5", $"1d8 + FUE + 2d8 ({typeLabel})", "Impacto cuerpo a cuerpo cargado de energía.", "Puedes añadir daño extra tras confirmar impacto."),
                    new PokemonMoveDetail("Embate Pesado", "5 pies (Melee)", "1 Acción", "+5", $"1d10 + FUE ({typeLabel})", "Carga frontal que desestabiliza al rival.", "Salvación de FUE o queda Derribado."),
                    new PokemonMoveDetail("Defensa Férrea", "Personal", "1 Acción Adicional", "—", "+2 CA", "Refuerza tu coraza natural.", "Otorga ventaja en la próxima salvación de CON.")
                ]
            ));
        }

        list.Add(new PokemonBuildOption(
            Id: $"{name}-hybrid",
            Title: isTanky ? $"{displayName} Baluarte Inquebrantable" : $"{displayName} Cazador Táctico",
            DndClass: isTanky ? "Bárbaro / Paladín" : "Explorador / Brujo",
            Archetype: isTanky ? "Senda del Tótem / Juramento de Venganza" : "Acechador en la Penumbra / Hexblade",
            Role: isTanky ? "Tanque / Control" : "Especialista Híbrido",
            Difficulty: "Intermedia",
            IsMostPopular: false,
            Summary: $"Una variante pensada para jugadores que buscan combinar golpes cuerpo a cuerpo con efectos de estado y control del terreno propios del tipo {typeLabel}.",
            PrimaryStats: isTanky ? "Constitución > Fuerza > Sabiduría" : "Destreza > Carisma > Constitución",
            NaturalArmorFormula: "14 + Mod. Destreza (máx 2)",
            HitDie: isTanky ? "1d12" : "1d10",
            SignatureMoves: ["Marca del Cazador / Maldición", "Rugido Intimidante", "Contraataque Instintivo"],
            DndSynergies: ["Resistencia en Furia o Aura Protectora", "Ventaja en iniciativa y rastreo"],
            RoleplayHook: $"Un combatiente curtido en batallas difíciles con un estilo propio e impredecible.",
            SavingThrows: isTanky ? ["Fuerza", "Constitución"] : ["Destreza", "Sabiduría"],
            DetailedMoves:
            [
                new PokemonMoveDetail("Marca del Cazador", "60 pies", "1 Acción Adicional", "—", "+1d6 extra", "Fija tu vista en un objetivo prioritario.", "Ventaja en pruebas de Percepción/Supervivencia para rastrearlo."),
                new PokemonMoveDetail("Rugido Intimidante", "30 pies (Cono)", "1 Acción", "CD 13", "Estado", "Bramido cargado de presencia combativa.", "Salvación de SAB o queda Asustado 1 turno."),
                new PokemonMoveDetail("Contraataque Instintivo", "5 pies", "1 Reacción", "+5", $"1d8 + Mod ({typeLabel})", "Responde al instante cuando un enemigo falla.", "Solo 1 vez por ronda.")
            ]
        ));

        return list;
    }

    private static string FormatName(string raw)
    {
        if (string.IsNullOrWhiteSpace(raw)) return raw;
        return string.Join(" ", raw.Split('-').Select(w => char.ToUpperInvariant(w[0]) + w[1..]));
    }

    private static readonly Dictionary<string, string> CuratedFeaturedTitles = new(StringComparer.OrdinalIgnoreCase)
    {
        ["pikachu"] = "Pikachu Mago Evocador / Hechicero de la Tormenta",
        ["scizor"] = "Scizor Paladín de Venganza / Pícaro Asesino",
        ["lucario"] = "Lucario Monje del Aura / Paladín",
        ["ceruledge"] = "Ceruledge Paladín Caído (Rompejuramentos) / Hexblade",
        ["charizard"] = "Charizard Hechicero Dracónido / Guerrero",
        ["blastoise"] = "Blastoise Paladín de Devoción / Artillero",
        ["venusaur"] = "Venusaur Druida de las Esporas / Clérigo",
        ["gengar"] = "Gengar Brujo de las Sombras / Pícaro Arcano",
        ["gardevoir"] = "Gardevoir Clériga de la Luz / Hechicera",
        ["alakazam"] = "Alakazam Archimago Adivinador / Psiónico",
        ["machamp"] = "Machamp Guerrero Campeón / Bárbaro",
        ["greninja"] = "Greninja Pícaro Asesino / Monje de las Sombras",
        ["eevee"] = "Eevee Bardo Polivalente / Explorador"
    };

    private static readonly Dictionary<string, List<string>> CuratedTypes = new(StringComparer.OrdinalIgnoreCase)
    {
        ["pikachu"] = ["electric"],
        ["scizor"] = ["bug", "steel"],
        ["lucario"] = ["fighting", "steel"],
        ["ceruledge"] = ["fire", "ghost"],
        ["charizard"] = ["fire", "flying"],
        ["blastoise"] = ["water"],
        ["venusaur"] = ["grass", "poison"],
        ["gengar"] = ["ghost", "poison"],
        ["gardevoir"] = ["psychic", "fairy"]
    };
}
