import { State } from "../state.js";
export  async function commandExplore(state: State,args: string[]): Promise<void> {
    if (args.length === 0) {
        console.log("Please provide a location name.");
        return;
    }
    const data = await state.pokenApi.fetchLocation(args[0]);
    console.log("Exploring next location...");
    data.forEach((location: { name: string }) => {
        console.log(`- ${location.name}`);
    });

}