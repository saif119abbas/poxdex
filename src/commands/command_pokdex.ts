import { State } from "../state";
export async function commandPokdex(state: State): Promise<void> {
    if (Object.keys(state.pokedex).length === 0) {
        console.log("Your pokedex is empty. Try catching some Pokémon first!");
        return;
    }
    console.log("Your Pokedex:");   
    for (const name in state.pokedex) 
    {
        console.log(`  -${name}`);
    }
}