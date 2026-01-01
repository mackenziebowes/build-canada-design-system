import { registerCommand } from "../core/cli";
import { orchestrateInstall } from "../functions/orchestrate";

export function registerCommands() {
  registerCommand({
    name: "init",
    description: "Add the Build Canada Design System to your project",
    instructions:
      "Run this command in the same folder as your nextjs' package.json",
    run: async () => {
      await orchestrateInstall();
    },
  });
}
