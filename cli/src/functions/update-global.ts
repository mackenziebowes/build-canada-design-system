import { cwd } from "node:process";
import { join } from "node:path";
import { readdir, stat } from "node:fs/promises";
import { createGlobalsCss as createGlobalsCssData } from "../data/globalCss";
import { writeFile } from "node:fs/promises";

async function searchDirectory(
  dir: string,
  depth: number = 0,
): Promise<{ parentDir: string | null; globalsCss: string | null }> {
  if (depth > 5) return { parentDir: null, globalsCss: null };

  try {
    const files = await readdir(dir);
    let parentDir: string | null = null;
    let globalsCss: string | null = null;
    const subdirs: string[] = [];

    for (const file of files) {
      const fullPath = join(dir, file);

      if (file === "layout.tsx" || file === "layout.js") {
        parentDir = dir;
      } else if (file === "globals.css") {
        globalsCss = fullPath;
      }

      try {
        const fileStat = await stat(fullPath);
        if (fileStat.isDirectory()) {
          subdirs.push(fullPath);
        }
      } catch {
        continue;
      }

      if (parentDir && globalsCss) {
        return { parentDir, globalsCss };
      }
    }

    for (const subdir of subdirs) {
      const result = await searchDirectory(subdir, depth + 1);
      if (result.parentDir || result.globalsCss) {
        return result;
      }
    }

    return { parentDir, globalsCss };
  } catch {
    return { parentDir: null, globalsCss: null };
  }
}

async function createGlobalsCss(path: string, importStatement: string) {
  const content = createGlobalsCssData(importStatement);
  await Bun.write(path, content);
}

async function updateGlobalsCss(path: string, importStatement: string) {
  const content = await Bun.file(path).text();
  const lines = content.split("\n");

  const tailwindIndex = lines.findIndex((line) =>
    line.trim().startsWith("@tailwind")
  );

  if (tailwindIndex === -1) {
    lines.unshift(importStatement);
  } else {
    lines.splice(tailwindIndex + 1, 0, importStatement);
  }

  await writeFile(path, lines.join("\n"), "utf8");
}

async function findGlobalsCss(): Promise<{
  parentDir: string | null;
  globalsCss: string | null;
}> {
  return await searchDirectory(cwd());
}

export async function handleGlobalsCss() {
  const { parentDir, globalsCss } = await findGlobalsCss();
  if (!parentDir) throw new Error("Couldn't find layout.tsx in folder");
  const depth = parentDir.split("/").length;
  const importStatement = () => {
    if (depth == 0) {
      return `@import "./styles/main.css";`;
    }
    return `@import "${Array.from({ length: depth + 1 })
      .map((_) => "")
      .join("../")}styles/main.css"`;
  };
  if (!globalsCss) {
    await createGlobalsCss(join(parentDir, "globals.css"), importStatement());
  } else {
    await updateGlobalsCss(globalsCss, importStatement());
  }
}
