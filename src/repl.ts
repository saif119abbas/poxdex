import { CLICommand,State} from "./state.js";

export function cleanInput (input: string): string[] {
    return input.trim().split(" ").filter((s) => s.length > 0);
}
export function getCommands(state:State): Record<string, CLICommand> {
  return state.commands
}

