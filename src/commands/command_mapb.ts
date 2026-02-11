import { State } from "../state.js";

export async function commandMapb(state: State): Promise<void> {
  if (!state.previousLocationsURL) {
    console.log("you're on the first page");
    return;
  }

  const data = await state.pokenApi.fetchLocations(
    state.previousLocationsURL
  );

  for (const loc of data.results) {
    console.log(`- ${loc.name}`);
  }

  state.nextLocationsURL = data.next;
  state.previousLocationsURL = data.previous;
}
