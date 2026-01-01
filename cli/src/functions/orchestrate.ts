import { confirmLocation } from "./confirm-location";
import { installStyles } from "./install-styles";
import { handleGlobalsCss } from "./update-global";

export async function orchestrateInstall() {
  await confirmLocation();
  await installStyles();
  await handleGlobalsCss();
}
