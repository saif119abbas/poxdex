import {State} from "../state.js";
export async function commandCatch(state: State,args: string[])
{
    console.log(`Throwing a Pokeball at ${args[0]}...`);
    const data = await state.pokenApi.fetchPokemon(args[0]);
    if(data.baseExperience > 200)
    {
        console.log(`${args[0]} escaped!`);
    }
    else 
    {
        state.pokedex[args[0]] = data;
        console.log(`${args[0]} was caught!`);
    }
}