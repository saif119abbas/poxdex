import { State } from "../state.js";

export async function commandMap(state: State) {
   const locations= await state.pokenApi.
   fetchLocations(state.nextLocationsURL ?? undefined);
   for(const location of locations.results) {
    console.log(location.name);
   }
   state.previousLocationsURL= state.nextLocationsURL;
   state.nextLocationsURL= locations.next;

}