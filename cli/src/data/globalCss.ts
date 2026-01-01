import { FileBuilder } from "../core/helpers/file-builder";

export const createGlobalsCss = (mainImport: string) => {
  const fb = new FileBuilder();
  fb.addLine(`@import "tailwindcss";`);
  fb.addLine(mainImport);
  fb.addEmptyLine();
  fb.addLine("@custom-variant dark (&:where(.dark, .dark *));");
  fb.addEmptyLine();
  fb.addLine("@layer base {");
  fb.addLine("* {", 1);
  fb.addLine(
    "@apply border-border focus:outline-ring/50 hover:outline-none;",
    2,
  );
  fb.addLine("}", 1);
  fb.addLine("body {", 1);
  fb.addLine("@apply bg-background text-foreground;", 2);
  fb.addLine("font-family: var(--font-sans);", 2);
  fb.addLine("}", 1);
  fb.addLine("h1,", 1);
  fb.addLine("h2,", 1);
  fb.addLine("h3,", 1);
  fb.addLine("h4,", 1);
  fb.addLine("h5,", 1);
  fb.addLine("h6 {", 1);
  fb.addLine("font-family: var(--font-display);", 2);
  fb.addLine("}", 1);
  fb.addLine("code,", 1);
  fb.addLine("pre,", 1);
  fb.addLine("kbd,", 1);
  fb.addLine("samp {", 1);
  fb.addLine("font-family: var(--font-mono);", 2);
  fb.addLine("}", 1);
  fb.addLine("}");
  const out = fb.build();
  return out;
};
