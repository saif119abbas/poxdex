import { State } from "../state";
export async function commandInspect(state: State,args: string[]): Promise<void> {
    if(args.length === 0) {
        console.log("Please provide a Pokemon name.");
        return;
    }
    const name = args[0];

    if (!name) {
      console.log("Please provide a Pokémon name.");
      return;
    }

    const pokemon = state.pokedex[name];

    if (!pokemon) {
      console.log("you have not caught that pokemon");
      return;
    }

    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);

    console.log("Stats:");
    pokemon.stats?.forEach((s: any) => {
      console.log(`  -${s.stat.name}: ${s.base_stat}`);
    });

    console.log("Types:");
    pokemon.types?.forEach((t: any) => {
      console.log(`  - ${t.type.name}`);
    });
}