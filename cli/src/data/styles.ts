import { FileBuilder } from "../core/helpers/file-builder";

const src_styles_charts_main_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@import \"../colours/index.css\";")
	fb.addLine("")
	fb.addLine("@theme inline {")
	fb.addLine("    --color-chart-1: var(--color-auburn-400);")
	fb.addLine("    --color-chart-2: var(--color-pine-400);")
	fb.addLine("    --color-chart-3: var(--color-lake-400);")
	fb.addLine("    --color-chart-4: var(--color-aurora-400);")
	fb.addLine("    --color-chart-5: var(--color-copper-400);")
	fb.addLine("    --color-chart-6: var(--color-maritime-400);")
	fb.addLine("    --color-chart-7: var(--color-auburn-700);")
	fb.addLine("    --color-chart-8: var(--color-pine-700);")
	fb.addLine("    --color-chart-9: var(--color-lake-700);")
	fb.addLine("    --color-chart-10: var(--color-aurora-700);")
	fb.addLine("    --color-chart-11: var(--color-copper-700);")
	fb.addLine("    --color-chart-12: var(--color-maritime-700);")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_charts_main = {
	location: "src/styles/charts/main.css",
	content: src_styles_charts_main_css
};

const src_styles_charts_sankey_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@import \"../colours/index.css\";")
	fb.addLine("")
	fb.addLine("@theme {")
	fb.addLine("    /* --font-family-sankey: \"Financier Text\", ui-sans-serif, system-ui, sans-serif; */")
	fb.addLine("    --block-inner-padding-sankey: 16px;")
	fb.addLine("    --block-outer-padding-sankey: 16px;")
	fb.addLine("")
	fb.addLine("    /* Base text color for blocks and tooltips */")
	fb.addLine("    --color-text-base-sankey: var(--color-linen-100);")
	fb.addLine("")
	fb.addLine("    /* Negative/Deficit visualization */")
	fb.addLine("")
	fb.addLine("    /* Hover state for negative links */")
	fb.addLine("    --color-neg-hover-sankey: var(--color-lake-900);")
	fb.addLine("")
	fb.addLine("    /* Stripes for negative blocks */")
	fb.addLine("    --color-neg-highlight-sankey: var(--color-lake-900);")
	fb.addLine("    --color-neg-active-sankey: var(--color-pine-400);")
	fb.addLine("    --color-neg-text-active-sankey: var(--color-linen-100);")
	fb.addLine("    --color-neg-base-sankey: var(--color-lake-400);")
	fb.addLine("    --color-neg-text-base-sankey: var(--color-linen-100);")
	fb.addLine("")
	fb.addLine("    /* Helper text colors */")
	fb.addLine("")
	fb.addLine("    /* Text for short/small blocks */")
	fb.addLine("    --color-short-text-sankey: var(--color-linen-100);")
	fb.addLine("    /* Color for difference/deficit blocks */")
	fb.addLine("    --color-difference-sankey: var(--color-nickel-300);")
	fb.addLine("    --color-difference-text-sankey: var(--color-linen-100);")
	fb.addLine("")
	fb.addLine("    /* Chart background */")
	fb.addLine("    --color-background-sankey: var(--color-charcoal-1000);")
	fb.addLine("")
	fb.addLine("    /* Highlighting interactions */")
	fb.addLine("")
	fb.addLine("    /* Undifferentiated - for when you want all the same */")
	fb.addLine("    /*")
	fb.addLine("    To Activate: replace side-chart variants with these values")
	fb.addLine("    To Deactivate: make the side-chart variants unique again")
	fb.addLine("  */")
	fb.addLine("")
	fb.addLine("    /* Highlighted Current Node -- \"Highlight Current Sankey\" => \"hcs\" */")
	fb.addLine("    --color-hcs: var(--color-linen-600);")
	fb.addLine("    /* Highlighted Nodes in Flow -- \"Highlight Block Sankey\" => \"hbs\" */")
	fb.addLine("    --color-hbs: var(--color-linen-500);")
	fb.addLine("    --color-hbs-ds: var(")
	fb.addLine("        --color-linen-500")
	fb.addLine("    ); /* Downstream (further from center) */")
	fb.addLine("    /* Highlighted Differences in Flow -- \"Highlight Difference Sankey\" => \"hds\" */")
	fb.addLine("    --color-hds: var(--color-linen-700);")
	fb.addLine("    /* Highlighted Links in Flow -- \"Highlight Flow Sankey\" => \"hfs\" */")
	fb.addLine("    --color-hfs: var(--color-charcoal-700);")
	fb.addLine("    --color-hfs-ds: var(--color-charcoal-700);")
	fb.addLine("")
	fb.addLine("    /* Spending Use */")
	fb.addLine("    /* Highlighted Current Node */")
	fb.addLine("    --color-hcs-spending: var(--color-auburn-600);")
	fb.addLine("    /* Highlighted Nodes in Flow */")
	fb.addLine("    --color-hbs-spending: var(--color-auburn-500);")
	fb.addLine("    /* Unused - Highlighted \"downstream\" (more right) Nodes in Flow */")
	fb.addLine("    --color-hbs-spending-ds: var(--color-auburn-500);")
	fb.addLine("    /* Highlighted Differences in Flow */")
	fb.addLine("    --color-hds-spending: var(--color-copper-500);")
	fb.addLine("    /* Highlighted Links in Flow */")
	fb.addLine("    --color-hfs-spending: var(--color-copper-700);")
	fb.addLine("    /* Unused - Highlighted \"downstream\" (more right) Links in Flow */")
	fb.addLine("    --color-hfs-spending-ds: var(--color-copper-700);")
	fb.addLine("")
	fb.addLine("    /* Revenue Use */")
	fb.addLine("    /* Selected/Current node highlight */")
	fb.addLine("    --color-hcs-revenue: var(--color-lake-500);")
	fb.addLine("    /* Highlighted Nodes in Flow */")
	fb.addLine("    --color-hbs-revenue: var(--color-lake-400);")
	fb.addLine("    /* Unused - Highlighted \"downstream\" (more left) Nodes in Flow */")
	fb.addLine("    --color-hbs-revenue-ds: var(--color-lake-400);")
	fb.addLine("    /* Highlighted Differences in Flow */")
	fb.addLine("    --color-hds-revenue: var(--color-aurora-700);")
	fb.addLine("    /* Highlighted Links in Flow */")
	fb.addLine("    --color-hfs-revenue: var(--color-aurora-800);")
	fb.addLine("    /* Unused - Highlighted \"downstream\" (more left) Links in Flow */")
	fb.addLine("    --color-hfs-revenue-ds: var(--color-aurora-800);")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_charts_sankey = {
	location: "src/styles/charts/sankey.css",
	content: src_styles_charts_sankey_css
};

const src_styles_colours_auburn_ts = () => {
	const fb = new FileBuilder();
	fb.addLine("export const auburn = {")
	fb.addLine("  \"50\": \"#fcf4f4\",")
	fb.addLine("  \"100\": \"#fae6e6\",")
	fb.addLine("  \"200\": \"#f7d1d1\",")
	fb.addLine("  \"300\": \"#f1b0b0\",")
	fb.addLine("  \"400\": \"#e68383\",")
	fb.addLine("  \"500\": \"#d85b5b\",")
	fb.addLine("  \"600\": \"#c43e3e\",")
	fb.addLine("  \"700\": \"#a43131\",")
	fb.addLine("  \"800\": \"#932f2f\",")
	fb.addLine("  \"900\": \"#722a2a\",")
	fb.addLine("  \"950\": \"#3d1212\",")
	fb.addLine("};")
	fb.addLine("")
	return fb.build();
};

const TS_src_styles_colours_auburn = {
	location: "src/styles/colours/auburn.ts",
	content: src_styles_colours_auburn_ts
};

const src_styles_colours_lake_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@theme {")
	fb.addLine("  --color-lake-50: #f1f8fa;")
	fb.addLine("  --color-lake-100: #dcedf1;")
	fb.addLine("  --color-lake-200: #bedce3;")
	fb.addLine("  --color-lake-300: #91c3cf;")
	fb.addLine("  --color-lake-400: #579eb1;")
	fb.addLine("  --color-lake-500: #418599;")
	fb.addLine("  --color-lake-600: #396d81;")
	fb.addLine("  --color-lake-700: #335b6b;")
	fb.addLine("  --color-lake-800: #314d59;")
	fb.addLine("  --color-lake-900: #2c414d;")
	fb.addLine("  --color-lake-950: #192a33;")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_colours_lake = {
	location: "src/styles/colours/lake.css",
	content: src_styles_colours_lake_css
};

const src_styles_colours_emerald_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@theme {")
	fb.addLine("  --color-emerald-50: #f1fcf3;")
	fb.addLine("  --color-emerald-100: #defae4;")
	fb.addLine("  --color-emerald-200: #bff3ca;")
	fb.addLine("  --color-emerald-300: #8ce9a2;")
	fb.addLine("  --color-emerald-400: #53d571;")
	fb.addLine("  --color-emerald-500: #2ab34b;")
	fb.addLine("  --color-emerald-600: #1f9a3c;")
	fb.addLine("  --color-emerald-700: #1b7a33;")
	fb.addLine("  --color-emerald-800: #1b602c;")
	fb.addLine("  --color-emerald-900: #184f27;")
	fb.addLine("  --color-emerald-950: #072c11;")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_colours_emerald = {
	location: "src/styles/colours/emerald.css",
	content: src_styles_colours_emerald_css
};

const src_styles_colours_amethyst_ts = () => {
	const fb = new FileBuilder();
	fb.addLine("export const amethyst = {")
	fb.addLine("  \"50\": \"#faf5ff\",")
	fb.addLine("  \"100\": \"#f3e8ff\",")
	fb.addLine("  \"200\": \"#e8d5ff\",")
	fb.addLine("  \"300\": \"#d7b5fd\",")
	fb.addLine("  \"400\": \"#be85fb\",")
	fb.addLine("  \"500\": \"#a85cf6\",")
	fb.addLine("  \"600\": \"#9034e9\",")
	fb.addLine("  \"700\": \"#7b23cd\",")
	fb.addLine("  \"800\": \"#6822a7\",")
	fb.addLine("  \"900\": \"#561d86\",")
	fb.addLine("  \"950\": \"#390863\",")
	fb.addLine("};")
	fb.addLine("")
	return fb.build();
};

const TS_src_styles_colours_amethyst = {
	location: "src/styles/colours/amethyst.ts",
	content: src_styles_colours_amethyst_ts
};

const src_styles_colours_index_css = () => {
	const fb = new FileBuilder();
	fb.addLine("/* Build Canada Colours */")
	fb.addLine("@import \"./auburn.css\";")
	fb.addLine("@import \"./charcoal.css\";")
	fb.addLine("@import \"./linen.css\";")
	fb.addLine("")
	fb.addLine("/* Mackenzie's Chart Colours */")
	fb.addLine("@import \"./aurora.css\";")
	fb.addLine("@import \"./copper.css\";")
	fb.addLine("@import \"./lake.css\";")
	fb.addLine("@import \"./maritime.css\";")
	fb.addLine("@import \"./nickel.css\";")
	fb.addLine("@import \"./pine.css\";")
	fb.addLine("@import \"./steel.css\";")
	fb.addLine("")
	fb.addLine("/* Andrew's Vibrant Colours */")
	fb.addLine("@import \"./cerulean.css\";")
	fb.addLine("@import \"./sienna.css\";")
	fb.addLine("@import \"./amethyst.css\";")
	fb.addLine("@import \"./emerald.css\";")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_colours_index = {
	location: "src/styles/colours/index.css",
	content: src_styles_colours_index_css
};

const src_styles_colours_steel_ts = () => {
	const fb = new FileBuilder();
	fb.addLine("export const steel = {")
	fb.addLine("  \"50\": \"#f7f8f7\",")
	fb.addLine("  \"100\": \"#f1f2f1\",")
	fb.addLine("  \"200\": \"#e4e6e6\",")
	fb.addLine("  \"300\": \"#ced3d2\",")
	fb.addLine("  \"400\": \"#afb7b6\",")
	fb.addLine("  \"500\": \"#959f9d\",")
	fb.addLine("  \"600\": \"#7a8483\",")
	fb.addLine("  \"700\": \"#66706f\",")
	fb.addLine("  \"800\": \"#565e5e\",")
	fb.addLine("  \"900\": \"#4b5050\",")
	fb.addLine("  \"950\": \"#292e2e\",")
	fb.addLine("};")
	fb.addLine("")
	return fb.build();
};

const TS_src_styles_colours_steel = {
	location: "src/styles/colours/steel.ts",
	content: src_styles_colours_steel_ts
};

const src_styles_colours_maritime_ts = () => {
	const fb = new FileBuilder();
	fb.addLine("export const maritime = {")
	fb.addLine("  \"50\": \"#f4f7f9\",")
	fb.addLine("  \"100\": \"#eaf0f5\",")
	fb.addLine("  \"200\": \"#d9e3ec\",")
	fb.addLine("  \"300\": \"#c1d0e0\",")
	fb.addLine("  \"400\": \"#a8b8d1\",")
	fb.addLine("  \"500\": \"#91a1c3\",")
	fb.addLine("  \"600\": \"#7a88b1\",")
	fb.addLine("  \"700\": \"#707ba0\",")
	fb.addLine("  \"800\": \"#555e7e\",")
	fb.addLine("  \"900\": \"#495166\",")
	fb.addLine("  \"950\": \"#2b2f3b\",")
	fb.addLine("};")
	fb.addLine("")
	return fb.build();
};

const TS_src_styles_colours_maritime = {
	location: "src/styles/colours/maritime.ts",
	content: src_styles_colours_maritime_ts
};

const src_styles_colours_cerulean_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@theme {")
	fb.addLine("  --color-cerulean-50: #effafc;")
	fb.addLine("  --color-cerulean-100: #d5f1f8;")
	fb.addLine("  --color-cerulean-200: #b1e3f0;")
	fb.addLine("  --color-cerulean-300: #7bcde5;")
	fb.addLine("  --color-cerulean-400: #3daed3;")
	fb.addLine("  --color-cerulean-500: #2397c0;")
	fb.addLine("  --color-cerulean-600: #1f759b;")
	fb.addLine("  --color-cerulean-700: #1f5f7f;")
	fb.addLine("  --color-cerulean-800: #224f68;")
	fb.addLine("  --color-cerulean-900: #204259;")
	fb.addLine("  --color-cerulean-950: #102b3c;")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_colours_cerulean = {
	location: "src/styles/colours/cerulean.css",
	content: src_styles_colours_cerulean_css
};

const src_styles_colours_pine_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@theme {")
	fb.addLine("  --color-pine-50: #f2f7f3;")
	fb.addLine("  --color-pine-100: #dfece0;")
	fb.addLine("  --color-pine-200: #c0dac3;")
	fb.addLine("  --color-pine-300: #86b58f;")
	fb.addLine("  --color-pine-400: #699e75;")
	fb.addLine("  --color-pine-500: #488157;")
	fb.addLine("  --color-pine-600: #356643;")
	fb.addLine("  --color-pine-700: #2a5236;")
	fb.addLine("  --color-pine-800: #24412d;")
	fb.addLine("  --color-pine-900: #1e3626;")
	fb.addLine("  --color-pine-950: #101e15;")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_colours_pine = {
	location: "src/styles/colours/pine.css",
	content: src_styles_colours_pine_css
};

const src_styles_colours_amethyst_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@theme {")
	fb.addLine("  --color-amethyst-50: #faf5ff;")
	fb.addLine("  --color-amethyst-100: #f3e8ff;")
	fb.addLine("  --color-amethyst-200: #e8d5ff;")
	fb.addLine("  --color-amethyst-300: #d7b5fd;")
	fb.addLine("  --color-amethyst-400: #be85fb;")
	fb.addLine("  --color-amethyst-500: #a85cf6;")
	fb.addLine("  --color-amethyst-600: #9034e9;")
	fb.addLine("  --color-amethyst-700: #7b23cd;")
	fb.addLine("  --color-amethyst-800: #6822a7;")
	fb.addLine("  --color-amethyst-900: #561d86;")
	fb.addLine("  --color-amethyst-950: #390863;")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_colours_amethyst = {
	location: "src/styles/colours/amethyst.css",
	content: src_styles_colours_amethyst_css
};

const src_styles_colours_charcoal_ts = () => {
	const fb = new FileBuilder();
	fb.addLine("export const charcoal = {")
	fb.addLine("  \"50\": \"#f6f6f6\",")
	fb.addLine("  \"100\": \"#e7e7e7\",")
	fb.addLine("  \"200\": \"#d1d1d1\",")
	fb.addLine("  \"300\": \"#b0b0b0\",")
	fb.addLine("  \"400\": \"#888888\",")
	fb.addLine("  \"500\": \"#6d6d6d\",")
	fb.addLine("  \"600\": \"#5d5d5d\",")
	fb.addLine("  \"700\": \"#4f4f4f\",")
	fb.addLine("  \"800\": \"#454545\",")
	fb.addLine("  \"900\": \"#3d3d3d\",")
	fb.addLine("  \"1000\": \"#272727\",")
	fb.addLine("  \"1050\": \"#141414\",")
	fb.addLine("};")
	fb.addLine("")
	return fb.build();
};

const TS_src_styles_colours_charcoal = {
	location: "src/styles/colours/charcoal.ts",
	content: src_styles_colours_charcoal_ts
};

const src_styles_colours_nickel_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@theme {")
	fb.addLine("  --color-nickel-50: #f7f7f6;")
	fb.addLine("  --color-nickel-100: #e5e4e2;")
	fb.addLine("  --color-nickel-200: #cbc9c4;")
	fb.addLine("  --color-nickel-300: #a9a79f;")
	fb.addLine("  --color-nickel-400: #8c8b81;")
	fb.addLine("  --color-nickel-500: #6c6a60;")
	fb.addLine("  --color-nickel-600: #55544c;")
	fb.addLine("  --color-nickel-700: #46463f;")
	fb.addLine("  --color-nickel-800: #3a3a35;")
	fb.addLine("  --color-nickel-900: #33322e;")
	fb.addLine("  --color-nickel-950: #1b1b18;")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_colours_nickel = {
	location: "src/styles/colours/nickel.css",
	content: src_styles_colours_nickel_css
};

const src_styles_colours_pine_ts = () => {
	const fb = new FileBuilder();
	fb.addLine("export const pine = {")
	fb.addLine("  \"50\": \"#f2f7f3\",")
	fb.addLine("  \"100\": \"#dfece0\",")
	fb.addLine("  \"200\": \"#c0dac3\",")
	fb.addLine("  \"300\": \"#86b58f\",")
	fb.addLine("  \"400\": \"#699e75\",")
	fb.addLine("  \"500\": \"#488157\",")
	fb.addLine("  \"600\": \"#356643\",")
	fb.addLine("  \"700\": \"#2a5236\",")
	fb.addLine("  \"800\": \"#24412d\",")
	fb.addLine("  \"900\": \"#1e3626\",")
	fb.addLine("  \"950\": \"#101e15\",")
	fb.addLine("};")
	fb.addLine("")
	return fb.build();
};

const TS_src_styles_colours_pine = {
	location: "src/styles/colours/pine.ts",
	content: src_styles_colours_pine_ts
};

const src_styles_colours_copper_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@theme {")
	fb.addLine("  --color-copper-50: #f8f5f2;")
	fb.addLine("  --color-copper-100: #ece1d9;")
	fb.addLine("  --color-copper-200: #d7c1b0;")
	fb.addLine("  --color-copper-300: #c29f87;")
	fb.addLine("  --color-copper-400: #b4856b;")
	fb.addLine("  --color-copper-500: #9f6854;")
	fb.addLine("  --color-copper-600: #93584c;")
	fb.addLine("  --color-copper-700: #7b4642;")
	fb.addLine("  --color-copper-800: #663b3a;")
	fb.addLine("  --color-copper-900: #553232;")
	fb.addLine("  --color-copper-950: #2f1919;")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_colours_copper = {
	location: "src/styles/colours/copper.css",
	content: src_styles_colours_copper_css
};

const src_styles_colours_copper_ts = () => {
	const fb = new FileBuilder();
	fb.addLine("export const copper = {")
	fb.addLine("  \"50\": \"#f8f5f2\",")
	fb.addLine("  \"100\": \"#ece1d9\",")
	fb.addLine("  \"200\": \"#d7c1b0\",")
	fb.addLine("  \"300\": \"#c29f87\",")
	fb.addLine("  \"400\": \"#b4856b\",")
	fb.addLine("  \"500\": \"#9f6854\",")
	fb.addLine("  \"600\": \"#93584c\",")
	fb.addLine("  \"700\": \"#7b4642\",")
	fb.addLine("  \"800\": \"#663b3a\",")
	fb.addLine("  \"900\": \"#553232\",")
	fb.addLine("  \"950\": \"#2f1919\",")
	fb.addLine("};")
	fb.addLine("")
	return fb.build();
};

const TS_src_styles_colours_copper = {
	location: "src/styles/colours/copper.ts",
	content: src_styles_colours_copper_ts
};

const src_styles_colours_index_ts = () => {
	const fb = new FileBuilder();
	fb.addLine("/* Build Canada Colours */")
	fb.addLine("import { charcoal } from \"./charcoal\";")
	fb.addLine("import { linen } from \"./linen\";")
	fb.addLine("")
	fb.addLine("/* Mackenzie's Chart Colours */")
	fb.addLine("import { aurora } from \"./aurora\";")
	fb.addLine("import { copper } from \"./copper\";")
	fb.addLine("import { lake } from \"./lake\";")
	fb.addLine("import { maritime } from \"./maritime\";")
	fb.addLine("import { nickel } from \"./nickel\";")
	fb.addLine("import { pine } from \"./pine\";")
	fb.addLine("import { steel } from \"./steel\";")
	fb.addLine("")
	fb.addLine("/* Andrew's Vibrant Colours */")
	fb.addLine("import { auburn } from \"./auburn\"; /* Parity with Canada Red */")
	fb.addLine("import { cerulean } from \"./cerulean\";")
	fb.addLine("import { sienna } from \"./sienna\";")
	fb.addLine("import { amethyst } from \"./amethyst\";")
	fb.addLine("import { emerald } from \"./emerald\";")
	fb.addLine("export const colours = {")
	fb.addLine("  linen,")
	fb.addLine("  charcoal,")
	fb.addLine("  aurora,")
	fb.addLine("  copper,")
	fb.addLine("  lake,")
	fb.addLine("  pine,")
	fb.addLine("  nickel,")
	fb.addLine("  steel,")
	fb.addLine("  maritime,")
	fb.addLine("  auburn,")
	fb.addLine("  cerulean,")
	fb.addLine("  sienna,")
	fb.addLine("  amethyst,")
	fb.addLine("  emerald,")
	fb.addLine("};")
	fb.addLine("")
	return fb.build();
};

const TS_src_styles_colours_index = {
	location: "src/styles/colours/index.ts",
	content: src_styles_colours_index_ts
};

const src_styles_colours_cerulean_ts = () => {
	const fb = new FileBuilder();
	fb.addLine("export const cerulean = {")
	fb.addLine("  \"50\": \"#effafc\",")
	fb.addLine("  \"100\": \"#d5f1f8\",")
	fb.addLine("  \"200\": \"#b1e3f0\",")
	fb.addLine("  \"300\": \"#7bcde5\",")
	fb.addLine("  \"400\": \"#3daed3\",")
	fb.addLine("  \"500\": \"#2397c0\",")
	fb.addLine("  \"600\": \"#1f759b\",")
	fb.addLine("  \"700\": \"#1f5f7f\",")
	fb.addLine("  \"800\": \"#224f68\",")
	fb.addLine("  \"900\": \"#204259\",")
	fb.addLine("  \"950\": \"#102b3c\",")
	fb.addLine("};")
	fb.addLine("")
	return fb.build();
};

const TS_src_styles_colours_cerulean = {
	location: "src/styles/colours/cerulean.ts",
	content: src_styles_colours_cerulean_ts
};

const src_styles_colours_auburn_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@theme {")
	fb.addLine("  --color-auburn-50: #fcf4f4;")
	fb.addLine("  --color-auburn-100: #fae6e6;")
	fb.addLine("  --color-auburn-200: #f7d1d1;")
	fb.addLine("  --color-auburn-300: #f1b0b0;")
	fb.addLine("  --color-auburn-400: #e68383;")
	fb.addLine("  --color-auburn-500: #d85b5b;")
	fb.addLine("  --color-auburn-600: #c43e3e;")
	fb.addLine("  --color-auburn-700: #a43131;")
	fb.addLine("  --color-auburn-800: #932f2f;")
	fb.addLine("  --color-auburn-900: #722a2a;")
	fb.addLine("  --color-auburn-950: #3d1212;")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_colours_auburn = {
	location: "src/styles/colours/auburn.css",
	content: src_styles_colours_auburn_css
};

const src_styles_colours_aurora_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@theme {")
	fb.addLine("  --color-aurora-50: #fcf7fc;")
	fb.addLine("  --color-aurora-100: #f7eff8;")
	fb.addLine("  --color-aurora-200: #eedef0;")
	fb.addLine("  --color-aurora-300: #debcdf;")
	fb.addLine("  --color-aurora-400: #d1a1d1;")
	fb.addLine("  --color-aurora-500: #ba7abb;")
	fb.addLine("  --color-aurora-600: #9d5c9c;")
	fb.addLine("  --color-aurora-700: #814a7f;")
	fb.addLine("  --color-aurora-800: #6a3e68;")
	fb.addLine("  --color-aurora-900: #593657;")
	fb.addLine("  --color-aurora-950: #371b35;")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_colours_aurora = {
	location: "src/styles/colours/aurora.css",
	content: src_styles_colours_aurora_css
};

const src_styles_colours_emerald_ts = () => {
	const fb = new FileBuilder();
	fb.addLine("export const emerald = {")
	fb.addLine("  \"50\": \"#f1fcf3\",")
	fb.addLine("  \"100\": \"#defae4\",")
	fb.addLine("  \"200\": \"#bff3ca\",")
	fb.addLine("  \"300\": \"#8ce9a2\",")
	fb.addLine("  \"400\": \"#53d571\",")
	fb.addLine("  \"500\": \"#2ab34b\",")
	fb.addLine("  \"600\": \"#1f9a3c\",")
	fb.addLine("  \"700\": \"#1b7a33\",")
	fb.addLine("  \"800\": \"#1b602c\",")
	fb.addLine("  \"900\": \"#184f27\",")
	fb.addLine("  \"950\": \"#072c11\",")
	fb.addLine("};")
	fb.addLine("")
	return fb.build();
};

const TS_src_styles_colours_emerald = {
	location: "src/styles/colours/emerald.ts",
	content: src_styles_colours_emerald_ts
};

const src_styles_colours_nickel_ts = () => {
	const fb = new FileBuilder();
	fb.addLine("export const nickel = {")
	fb.addLine("  \"50\": \"#f7f7f6\",")
	fb.addLine("  \"100\": \"#e5e4e2\",")
	fb.addLine("  \"200\": \"#cbc9c4\",")
	fb.addLine("  \"300\": \"#a9a79f\",")
	fb.addLine("  \"400\": \"#8c8b81\",")
	fb.addLine("  \"500\": \"#6c6a60\",")
	fb.addLine("  \"600\": \"#55544c\",")
	fb.addLine("  \"700\": \"#46463f\",")
	fb.addLine("  \"800\": \"#3a3a35\",")
	fb.addLine("  \"900\": \"#33322e\",")
	fb.addLine("  \"950\": \"#1b1b18\",")
	fb.addLine("};")
	fb.addLine("")
	return fb.build();
};

const TS_src_styles_colours_nickel = {
	location: "src/styles/colours/nickel.ts",
	content: src_styles_colours_nickel_ts
};

const src_styles_colours_lake_ts = () => {
	const fb = new FileBuilder();
	fb.addLine("export const lake = {")
	fb.addLine("  \"50\": \"#f1f8fa\",")
	fb.addLine("  \"100\": \"#dcedf1\",")
	fb.addLine("  \"200\": \"#bedce3\",")
	fb.addLine("  \"300\": \"#91c3cf\",")
	fb.addLine("  \"400\": \"#579eb1\",")
	fb.addLine("  \"500\": \"#418599\",")
	fb.addLine("  \"600\": \"#396d81\",")
	fb.addLine("  \"700\": \"#335b6b\",")
	fb.addLine("  \"800\": \"#314d59\",")
	fb.addLine("  \"900\": \"#2c414d\",")
	fb.addLine("  \"950\": \"#192a33\",")
	fb.addLine("};")
	fb.addLine("")
	return fb.build();
};

const TS_src_styles_colours_lake = {
	location: "src/styles/colours/lake.ts",
	content: src_styles_colours_lake_ts
};

const src_styles_colours_linen_ts = () => {
	const fb = new FileBuilder();
	fb.addLine("export const linen = {")
	fb.addLine("  \"50\": \"#fbf6f1\",")
	fb.addLine("  \"100\": \"#f6ece3\",")
	fb.addLine("  \"200\": \"#ead2be\",")
	fb.addLine("  \"300\": \"#dcb295\",")
	fb.addLine("  \"400\": \"#cd8d6a\",")
	fb.addLine("  \"500\": \"#c2724d\",")
	fb.addLine("  \"600\": \"#b45e42\",")
	fb.addLine("  \"700\": \"#964a38\",")
	fb.addLine("  \"800\": \"#793e33\",")
	fb.addLine("  \"900\": \"#62352c\",")
	fb.addLine("  \"950\": \"#341916\",")
	fb.addLine("};")
	fb.addLine("")
	return fb.build();
};

const TS_src_styles_colours_linen = {
	location: "src/styles/colours/linen.ts",
	content: src_styles_colours_linen_ts
};

const src_styles_colours_linen_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@theme {")
	fb.addLine("  --color-linen-50: #fbf6f1;")
	fb.addLine("  --color-linen-100: #f6ece3;")
	fb.addLine("  --color-linen-200: #ead2be;")
	fb.addLine("  --color-linen-300: #dcb295;")
	fb.addLine("  --color-linen-400: #cd8d6a;")
	fb.addLine("  --color-linen-500: #c2724d;")
	fb.addLine("  --color-linen-600: #b45e42;")
	fb.addLine("  --color-linen-700: #964a38;")
	fb.addLine("  --color-linen-800: #793e33;")
	fb.addLine("  --color-linen-900: #62352c;")
	fb.addLine("  --color-linen-950: #341916;")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_colours_linen = {
	location: "src/styles/colours/linen.css",
	content: src_styles_colours_linen_css
};

const src_styles_colours_maritime_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@theme {")
	fb.addLine("  --color-maritime-50: #f4f7f9;")
	fb.addLine("  --color-maritime-100: #eaf0f5;")
	fb.addLine("  --color-maritime-200: #d9e3ec;")
	fb.addLine("  --color-maritime-300: #c1d0e0;")
	fb.addLine("  --color-maritime-400: #a8b8d1;")
	fb.addLine("  --color-maritime-500: #91a1c3;")
	fb.addLine("  --color-maritime-600: #7a88b1;")
	fb.addLine("  --color-maritime-700: #707ba0;")
	fb.addLine("  --color-maritime-800: #555e7e;")
	fb.addLine("  --color-maritime-900: #495166;")
	fb.addLine("  --color-maritime-950: #2b2f3b;")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_colours_maritime = {
	location: "src/styles/colours/maritime.css",
	content: src_styles_colours_maritime_css
};

const src_styles_colours_aurora_ts = () => {
	const fb = new FileBuilder();
	fb.addLine("export const aurora = {")
	fb.addLine("  \"50\": \"#fcf7fc\",")
	fb.addLine("  \"100\": \"#f7eff8\",")
	fb.addLine("  \"200\": \"#eedef0\",")
	fb.addLine("  \"300\": \"#debcdf\",")
	fb.addLine("  \"400\": \"#d1a1d1\",")
	fb.addLine("  \"500\": \"#ba7abb\",")
	fb.addLine("  \"600\": \"#9d5c9c\",")
	fb.addLine("  \"700\": \"#814a7f\",")
	fb.addLine("  \"800\": \"#6a3e68\",")
	fb.addLine("  \"900\": \"#593657\",")
	fb.addLine("  \"950\": \"#371b35\",")
	fb.addLine("};")
	fb.addLine("")
	return fb.build();
};

const TS_src_styles_colours_aurora = {
	location: "src/styles/colours/aurora.ts",
	content: src_styles_colours_aurora_ts
};

const src_styles_colours_steel_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@theme {")
	fb.addLine("  --color-steel-50: #f7f8f7;")
	fb.addLine("  --color-steel-100: #f1f2f1;")
	fb.addLine("  --color-steel-200: #e4e6e6;")
	fb.addLine("  --color-steel-300: #ced3d2;")
	fb.addLine("  --color-steel-400: #afb7b6;")
	fb.addLine("  --color-steel-500: #959f9d;")
	fb.addLine("  --color-steel-600: #7a8483;")
	fb.addLine("  --color-steel-700: #66706f;")
	fb.addLine("  --color-steel-800: #565e5e;")
	fb.addLine("  --color-steel-900: #4b5050;")
	fb.addLine("  --color-steel-950: #292e2e;")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_colours_steel = {
	location: "src/styles/colours/steel.css",
	content: src_styles_colours_steel_css
};

const src_styles_colours_charcoal_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@theme {")
	fb.addLine("  --color-charcoal-50: #f6f6f6;")
	fb.addLine("  --color-charcoal-100: #e7e7e7;")
	fb.addLine("  --color-charcoal-200: #d1d1d1;")
	fb.addLine("  --color-charcoal-300: #b0b0b0;")
	fb.addLine("  --color-charcoal-400: #888888;")
	fb.addLine("  --color-charcoal-500: #6d6d6d;")
	fb.addLine("  --color-charcoal-600: #5d5d5d;")
	fb.addLine("  --color-charcoal-700: #4f4f4f;")
	fb.addLine("  --color-charcoal-800: #454545;")
	fb.addLine("  --color-charcoal-900: #3d3d3d;")
	fb.addLine("  --color-charcoal-1000: #272727;")
	fb.addLine("  --color-charcoal-1050: #141414;")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_colours_charcoal = {
	location: "src/styles/colours/charcoal.css",
	content: src_styles_colours_charcoal_css
};

const src_styles_colours_sienna_ts = () => {
	const fb = new FileBuilder();
	fb.addLine("export const sienna = {")
	fb.addLine("  \"50\": \"#fff8ed\",")
	fb.addLine("  \"100\": \"#feefd6\",")
	fb.addLine("  \"200\": \"#fcdaac\",")
	fb.addLine("  \"300\": \"#fac077\",")
	fb.addLine("  \"400\": \"#f79a40\",")
	fb.addLine("  \"500\": \"#f5872c\",")
	fb.addLine("  \"600\": \"#e56211\",")
	fb.addLine("  \"700\": \"#be4a10\",")
	fb.addLine("  \"800\": \"#973b15\",")
	fb.addLine("  \"900\": \"#7a3214\",")
	fb.addLine("  \"950\": \"#421708\",")
	fb.addLine("};")
	fb.addLine("")
	return fb.build();
};

const TS_src_styles_colours_sienna = {
	location: "src/styles/colours/sienna.ts",
	content: src_styles_colours_sienna_ts
};

const src_styles_colours_sienna_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@theme {")
	fb.addLine("  --color-sienna-50: #fff8ed;")
	fb.addLine("  --color-sienna-100: #feefd6;")
	fb.addLine("  --color-sienna-200: #fcdaac;")
	fb.addLine("  --color-sienna-300: #fac077;")
	fb.addLine("  --color-sienna-400: #f79a40;")
	fb.addLine("  --color-sienna-500: #f5872c;")
	fb.addLine("  --color-sienna-600: #e56211;")
	fb.addLine("  --color-sienna-700: #be4a10;")
	fb.addLine("  --color-sienna-800: #973b15;")
	fb.addLine("  --color-sienna-900: #7a3214;")
	fb.addLine("  --color-sienna-950: #421708;")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_colours_sienna = {
	location: "src/styles/colours/sienna.css",
	content: src_styles_colours_sienna_css
};

const src_styles_main_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@import \"./themes/main.css\";")
	fb.addLine("@import \"./charts/main.css\";")
	fb.addLine("@import \"./charts/sankey.css\";")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_main = {
	location: "src/styles/main.css",
	content: src_styles_main_css
};

const src_styles_themes_main_css = () => {
	const fb = new FileBuilder();
	fb.addLine("@import \"../colours/index.css\";")
	fb.addLine("")
	fb.addLine("@theme {")
	fb.addLine("    --color-background: var(--color-linen-100);")
	fb.addLine("    --color-foreground: var(--color-charcoal-1000);")
	fb.addLine("    --color-card: var(--color-steel-50);")
	fb.addLine("    --color-card-foreground: var(--color-charcoal-1000);")
	fb.addLine("    --color-popover: var(--color-linen-50);")
	fb.addLine("    --color-popover-foreground: var(--color-charcoal-1000);")
	fb.addLine("    --color-primary: var(--color-auburn-800);")
	fb.addLine("    --color-primary-foreground: var(--color-linen-50);")
	fb.addLine("    --color-secondary: var(--color-nickel-100);")
	fb.addLine("    --color-secondary-foreground: var(--color-charcoal-900);")
	fb.addLine("")
	fb.addLine("    --color-muted: var(--color-linen-200);")
	fb.addLine("    --color-dmuted: var(--color-nickel-200);")
	fb.addLine("    --color-smuted: var(--color-steel-200);")
	fb.addLine("    --color-muted-foreground: var(--color-charcoal-800);")
	fb.addLine("    --color-dmuted-foreground: var(--color-charcoal-700);")
	fb.addLine("    --color-smuted-foreground: var(--color-charcoal-600);")
	fb.addLine("")
	fb.addLine("    --color-accent: var(--color-nickel-100);")
	fb.addLine("    --color-accent-foreground: var(--color-charcoal-1000);")
	fb.addLine("    --color-destructive: var(--color-auburn-500);")
	fb.addLine("    --color-destructive-foreground: var(--color-linen-50);")
	fb.addLine("    --color-border: var(--color-charcoal-200);")
	fb.addLine("    --color-input: var(--color-charcoal-200);")
	fb.addLine("    --color-ring: var(--color-auburn-800);")
	fb.addLine("")
	fb.addLine("    --color-link: var(--color-maritime-700);")
	fb.addLine("    --color-link-hover: var(--color-maritime-800);")
	fb.addLine("    --color-link-visited: var(--color-aurora-600);")
	fb.addLine("    --color-link-visited-hover: var(--color-aurora-700);")
	fb.addLine("")
	fb.addLine("    --color-sidebar: var(--color-nickel-50);")
	fb.addLine("    --color-sidebar-foreground: var(--color-charcoal-1000);")
	fb.addLine("    --color-sidebar-primary: var(--color-auburn-800);")
	fb.addLine("    --color-sidebar-primary-foreground: var(--color-linen-100);")
	fb.addLine("    --color-sidebar-accent: var(--color-charcoal-100);")
	fb.addLine("    --color-sidebar-accent-foreground: var(--color-charcoal-1000);")
	fb.addLine("    --color-sidebar-border: var(--color-charcoal-100);")
	fb.addLine("    --color-sidebar-ring: var(--color-auburn-800);")
	fb.addLine("}")
	fb.addLine("")
	fb.addLine(".link {")
	fb.addLine("    @apply text-link hover:text-link-hover visited:text-link-visited visited:hover:text-link-visited-hover;")
	fb.addLine("}")
	fb.addLine("")
	return fb.build();
};

const CSS_src_styles_themes_main = {
	location: "src/styles/themes/main.css",
	content: src_styles_themes_main_css
};

const styles = [CSS_src_styles_charts_main, CSS_src_styles_charts_sankey, TS_src_styles_colours_auburn, CSS_src_styles_colours_lake, CSS_src_styles_colours_emerald, TS_src_styles_colours_amethyst, CSS_src_styles_colours_index, TS_src_styles_colours_steel, TS_src_styles_colours_maritime, CSS_src_styles_colours_cerulean, CSS_src_styles_colours_pine, CSS_src_styles_colours_amethyst, TS_src_styles_colours_charcoal, CSS_src_styles_colours_nickel, TS_src_styles_colours_pine, CSS_src_styles_colours_copper, TS_src_styles_colours_copper, TS_src_styles_colours_index, TS_src_styles_colours_cerulean, CSS_src_styles_colours_auburn, CSS_src_styles_colours_aurora, TS_src_styles_colours_emerald, TS_src_styles_colours_nickel, TS_src_styles_colours_lake, TS_src_styles_colours_linen, CSS_src_styles_colours_linen, CSS_src_styles_colours_maritime, TS_src_styles_colours_aurora, CSS_src_styles_colours_steel, CSS_src_styles_colours_charcoal, TS_src_styles_colours_sienna, CSS_src_styles_colours_sienna, CSS_src_styles_main, CSS_src_styles_themes_main];
export { styles }