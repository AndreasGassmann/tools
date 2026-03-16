# Tools

A collection of handy developer utilities at [tools.andycodes.dev](https://tools.andycodes.dev).

## Available Tools

- **Hex ↔ UTF-8** — Decode hex-encoded bytes to UTF-8 text or encode UTF-8 to hex

## Adding a New Tool

1. Create a component in `src/tools/`
2. Add an entry to the `tools` array in `src/App.tsx`

The sidebar and home page grid update automatically. Routing is hash-based (e.g. `#hex-to-utf8`).

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Deployed to GitHub Pages via GitHub Actions on push to `main`.
