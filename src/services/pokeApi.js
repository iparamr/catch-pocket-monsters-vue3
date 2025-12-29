const API_BASE = 'https://pokeapi.co/api/v2';

export async function fetchPokemonById(id) {
    const res = await fetch(`${API_BASE}/pokemon/${id}`);
    if (!res.ok) throw new Error('Failed to fetch Pokémon');
    const data = await res.json();

    return {
        id: data.id,
        name: data.name,
        height: data.height,
        speed:
            data.stats?.find((s) => s.stat?.name === 'speed')?.base_stat ?? 0,
        types: data.types?.map((t) => t.type?.name) ?? [],
        sprite: data.sprites?.front_default || ''
    };
}
