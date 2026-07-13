# CLAUDE.md

Guidance for Claude Code when working in the bundle-builder repository.

## Project

Bundle Builder — a React (Vite + TypeScript + Tailwind) prototype: a four-step accordion
bundle builder with a live review panel. All UI renders from a JSON catalog; a single
Zustand store holds the shopper's configuration as the source of truth; the configuration
persists to localStorage.

## Active plan

<!-- SPECKIT START -->
Current feature plan: `specs/001-bundle-builder/plan.md`
Spec: `specs/001-bundle-builder/spec.md` · Tasks: `specs/001-bundle-builder/tasks.md`
<!-- SPECKIT END -->

## Conventions

- Data-driven: never hardcode per-product markup; edit `src/data/catalog.json`.
- Single source of truth: quantities live only in the store; views derive via selectors.
- Money in integer cents; format only at render.
- Keep components small and feature-foldered (`builder/`, `review/`, `ui/`).
