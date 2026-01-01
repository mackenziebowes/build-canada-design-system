import { cwd } from "node:process";
import { join } from "node:path";
import { readdir } from "node:fs/promises";

export async function confirmLocation() {
  const files = await readdir(cwd());
  const packageIndex = files.findIndex((file) => file == "package.json");
  if (packageIndex == -1) throw new Error("No package.json found");
  const packageContent = await Bun.file(join(cwd(), "package.json")).text();
  const packageJson = JSON.parse(packageContent);
  if (!packageJson.dependencies)
    throw new Error("Malformed package.json - no dependencies");
  if (!packageJson.dependencies["next"])
    throw new Error("Malformed package.json - missing next package");
  if (!packageJson.devDependencies)
    throw new Error("Malformed package.json - no dev dependencies");
  if (
    !packageJson.dependencies["tailwindcss"] &&
    !packageJson.devDependencies["tailwindcss"]
  )
    throw new Error("Malformed package.json - missing tailwind");
}
