namespace PokeD_D.Models;

public record DndAbilityScores(
    int Str,
    int Dex,
    int Con,
    int Int,
    int Wis,
    int Cha
);

public record PokemonBuildOption(
    string Id,
    string Title,
    string DndClass,
    string Archetype,
    string Role,
    string Difficulty,
    bool IsMostPopular,
    string Summary,
    string PrimaryStats,
    string NaturalArmorFormula,
    string HitDie,
    List<string> SignatureMoves,
    List<string> DndSynergies,
    string RoleplayHook
);

public record PokemonDndProfile(
    int Id,
    string Name,
    string DisplayName,
    string SpriteUrl,
    string ArtworkUrl,
    List<string> Types,
    List<string> TypesEs,
    string SpeciesTrait,
    int SpeedFeet,
    int BaseArmorClass,
    DndAbilityScores SuggestedScores,
    Dictionary<string, int> BaseStats,
    List<PokemonBuildOption> RecommendedBuilds,
    string BeginnerTip
);

public record CatalogPokemonSummary(
    int Id,
    string Name,
    string DisplayName,
    string SpriteUrl,
    string ArtworkUrl,
    List<string> Types,
    string FeaturedBuildTitle,
    bool HasCuratedBuilds
);

public record ArchetypePokemonExample(
    int PokemonId,
    string PokemonName,
    string BuildTitle,
    string SubclassName,
    List<string> Types,
    string SpriteUrl,
    string Concept,
    string KeyCombo,
    string AlignmentOrVibe
);

public record DndArchetypeCategory(
    string Id,
    string ClassName,
    string Icon,
    string RoleBadge,
    string HitDie,
    string PrimaryStat,
    string Description,
    string PokemonAdaptationRule,
    List<string> Subclasses,
    List<ArchetypePokemonExample> Examples
);
