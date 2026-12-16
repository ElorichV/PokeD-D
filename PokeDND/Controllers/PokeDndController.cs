using Microsoft.AspNetCore.Mvc;
using PokeD_D.Models;
using PokeD_D.Services;

namespace PokeD_D.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PokeDndController : ControllerBase
{
    private readonly PokeDndService _pokeDndService;

    public PokeDndController(PokeDndService pokeDndService)
    {
        _pokeDndService = pokeDndService;
    }

    [HttpGet("health")]
    public ActionResult GetHealth()
    {
        return Ok(new
        {
            status = "ok",
            service = "PokeDND API",
            framework = System.Runtime.InteropServices.RuntimeInformation.FrameworkDescription
        });
    }

    [HttpGet("catalog")]
    public async Task<ActionResult<List<CatalogPokemonSummary>>> GetCatalog(
        [FromQuery] string? search = null,
        [FromQuery] int limit = 60,
        [FromQuery] int offset = 0,
        CancellationToken ct = default)
    {
        var items = await _pokeDndService.GetCatalogAsync(search, limit, offset, ct);
        return Ok(items);
    }

    [HttpGet("pokemon/{nameOrId}")]
    public async Task<ActionResult<PokemonDndProfile>> GetPokemonProfile(
        string nameOrId,
        CancellationToken ct = default)
    {
        var profile = await _pokeDndService.GetPokemonDndProfileAsync(nameOrId, ct);
        if (profile is null)
            return NotFound(new { message = $"No se encontró el Pokémon '{nameOrId}' en la Pokédex." });

        return Ok(profile);
    }
}
