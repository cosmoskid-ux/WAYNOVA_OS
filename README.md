# WAYNOVA OS

An intelligent personal operating system combining AI reasoning, long-term memory, research, automation, creativity, communication, and advanced digital tools in one unified environment.

## Current foundation

- React + TypeScript + Vite application shell
- Responsive command-centre interface for desktop and Android-sized screens
- Three.js / WebGL animated orbital visual
- Initial navigation entry points for the planned intelligence modules
- Command input UI (execution is not connected yet)

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Architecture direction

- **Interface:** React, TypeScript and CSS
- **3D graphics:** Three.js with WebGL; WebGPU can be evaluated as browser support matures
- **Memory:** Neon PostgreSQL + pgvector (planned; not connected)
- **Object storage:** Cloudflare R2 (planned; not connected)
- **Intelligence and integrations:** provider-agnostic engine interfaces (planned)

The interface is an initial foundation, not a claim that the planned engines or autonomous capabilities are already implemented.