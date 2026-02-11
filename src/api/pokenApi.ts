import { types } from "util";
import { Cache } from "../pokecache.js";
export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Location[];
};

export type Location = {
    id?:number,
    name:string,
    url?:string
};
type LocationAreaResponse = {
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
  }[];
};
type PokemonResponse = {
    name: string;
    id: number;
    baseExperience: number;
    height: number;
    weight: number;
    stats?: {
        base_stat: number;
        stat: {
            name: string;
        };
    }[];
    types?: {
        slot: number;
        type: {
            name: string;
        };
    }[];
}

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor() {
    this.cache = new Cache(5 * 60 * 1000);
  }

    async fetchLocations(url?: string): Promise<ShallowLocations> {
    const cacheKey = url ?? `${PokeAPI.baseURL}/location-area?limit=20&offset=0`;

    const cached = this.cache.get<ShallowLocations>(cacheKey);
    if (cached) return cached;

    const response = await fetch(cacheKey,{
        method: "GET",
        mode: "cors",
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (!response.ok) {
        throw new Error("Failed to fetch locations");
    }

    const data: ShallowLocations = await response.json(); // read once

    this.cache.add(cacheKey, data); // store in cache

    return data; // reuse the same object
    }


    async fetchLocation(locationName: string): Promise<Location[]> {
    const cached = this.cache.get<Location[]>(locationName);
    if (cached) return cached;
    const response = await fetch(
        `${PokeAPI.baseURL}/location-area/${locationName}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch location");
    }
    const data: LocationAreaResponse = await response.json();
    this.cache.add(locationName, data);
    return data.pokemon_encounters.map((encounter) => ({
        name: encounter.pokemon.name,
        url: encounter.pokemon.url,
    }));
    }
    async fetchPokemon(name: string): Promise<PokemonResponse> {
    const response = await fetch(
        `${PokeAPI.baseURL}/pokemon/${name}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch pokemon");
    }

    const res = await response.json();

    const data: PokemonResponse = {
        name: res.name,
        id: res.id,
        baseExperience: res.base_experience,
        height: res.height,
        weight: res.weight,
        stats: res.stats?.map((s: any) => ({
        base_stat: s.base_stat,
        stat: {
            name: s.stat.name
        }
        })),
        types: res.types?.map((t: any) => ({
        slot: t.slot,
        type: {
            name: t.type.name
        }
        }))
    };

    return data;
    }



}