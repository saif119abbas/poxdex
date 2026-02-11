

import { createInterface, type Interface } from "readline";
import { PokeAPI } from "./api/pokenApi.js";
import {commandExit, commandHelp,commandMap,commandMapb,commandExplore,commandCatch, commandInspect,commandPokdex } from "./commands/index.js";

 const commands= {
    help: {
        name: "help",
        description: "Displays a help message",
        callback: commandHelp
      },
    exit: {
        name: "exit",
        description: "Exits the pokedex",
        callback: commandExit
      },  
    map: {
        name: "map",
        description: "Displays a map of the pokedex",
        callback: commandMap
    },
    mapb: {
        name: "mapb",
        description: "Displays the previous map of the pokedex",
        callback: commandMapb
    },
    explore :
    {
        name: "explore",
        description: "Explore the location in the pokedex by name",
        callback: commandExplore
    
    },
    catch:
    {
        name: "catch",
        description: "Catch  the location in the pokedex by name",
        callback: commandCatch
    
    },
    inspect:
    {
      name: "catch",
      description: "inspect  the location in the pokedex by name",
      callback: commandInspect
    },
    pokedex :
    {
      name: "pokedex",
      description: "Displays the pokedex",
      callback: commandPokdex
    }

} as Record<string, CLICommand>;

export type State = {
  rl: Interface;
  pokenApi: PokeAPI;
  nextLocationsURL: string | null;
  previousLocationsURL: string | null;
  commands: Record<string, CLICommand>;
  pokedex: Record<string, any>;
};

export type CLICommand = {
  name: string;
  description: string;
callback: (state: State,args: string[]) => Promise<void>;
};



export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  return {
    rl,
    pokenApi: new PokeAPI(),
    nextLocationsURL: null,
    previousLocationsURL: null,
    commands,
    pokedex: {}
  };
}
