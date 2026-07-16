# Cats & Poop

2D game on Phaser + TypeScript with Vite and Electron packaging.

## Requirements

- Node.js 18+
- Yarn 1.x

## Install

```bash
yarn
```

## Run in Browser (dev)

```bash
yarn dev
```

Default URL: `http://localhost:5173`

## Build Web Version

```bash
yarn build
```

Production files are generated in `dist/`.

## Preview Web Build

```bash
yarn preview
```

## Run in Electron (dev)

```bash
yarn electron:dev
```

This starts Vite and Electron together.

## Build Desktop App (Electron)

### macOS (DMG)

```bash
yarn electron:build:mac
```

### Windows x64 (NSIS installer)

```bash
yarn electron:build:win
```

Build artifacts are generated in `release/`.

## Project Scripts

- `yarn dev` - start Vite dev server
- `yarn build` - type-check and build web app
- `yarn preview` - preview web build
- `yarn electron:dev` - run Electron in development mode
- `yarn electron:build:mac` - build macOS desktop package
- `yarn electron:build:win` - build Windows x64 desktop package

## License

`PolyForm-Noncommercial-1.0.0`
