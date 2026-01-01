import { styles } from "../data/styles";
import { join, dirname } from "node:path";
import { cwd } from "node:process";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";

export async function installStyles() {
  const targetDir = join(cwd(), "src", "styles");
  if (!existsSync(targetDir)) {
    await mkdir(targetDir, { recursive: true });
  }
  for (const file of styles) {
    const relativePath = file.location.replace(/^\.\//, "");
    const parentDir = join(targetDir, dirname(relativePath));
    if (!existsSync(parentDir)) {
      await mkdir(parentDir, { recursive: true });
    }
    await writeFile(join(targetDir, relativePath), file.content(), "utf8");
  }
}
