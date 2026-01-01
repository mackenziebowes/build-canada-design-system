# BCDS CLI

A CLI tool for installing the Build Canada Design System to a Next.js project.

## Version

v0.0.1

## Prerequisites

- Bun runtime
- Next.js project with Tailwind CSS

## Installation

```bash
bun install
```

## Usage

Run from within your Next.js project directory (same folder as `package.json`):

```bash
bun run index.ts init
```

## Commands

### `init`

Installs the Build Canada Design System to your project.

**Requirements:**
- Must be run in the same directory as your `package.json`
- Project must have `next` and `tailwindcss` in dependencies

**What it does:**
1. Confirms the project is a valid Next.js + Tailwind setup
2. Installs design system styles to `src/styles/`
3. Adds the import statement to your `globals.css` (creating it if needed)

### `-h, --help`

Displays available commands and usage information.

### `-v, --version`

Displays the CLI version.

## Development

This project was created using `bun init` in bun v1.2.13. [Bun](https://bun.sh) is a fast all-in-one JavaScript runtime.
