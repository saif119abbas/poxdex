import { initState } from "./state.js";
import { cleanInput } from "./repl.js";
function main() {
   const state= initState();
   const rl= state.rl;
   rl.prompt();
 
   rl.on("line", async(line: string) => {
    try
    {
      const args = cleanInput(line);
      if(args.length === 0) {
          rl.prompt();
          return;
      }
      const callback = state.commands[args[0]]?.callback;
      if(callback) {
          await callback(state, args.slice(1));
      } else {
          console.log(`Unknown command`);
      }
      rl.prompt();
   }
   catch(err)
   {
      console.error("An error occurred:", err);
      rl.prompt();
   }
  });
}

main();