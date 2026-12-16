namespace PokeD_D.Models;

public record DndAbilityScores(
    int Str,
    int Dex,
    int Con,
    int Int,
    int Wis,
    int Cha
);

public record PokemonMoveDetail(
    string Name,
    string Range,
    string CastingTime,
    string MovePower,
    string Damage,
    string Description,
    string AdditionalEffect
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
    string RoleplayHook,
    List<string>? SavingThrows = null,
    List<PokemonMoveDetail>? DetailedMoves = null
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
