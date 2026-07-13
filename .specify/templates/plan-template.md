# Implementation Plan: [FEATURE NAME]

**Branch**: `[NNN-short-name]` | **Date**: [DATE] | **Spec**: [link to spec.md]
**Input**: Feature specification from `specs/[NNN-short-name]/spec.md`

## Summary

[Primary requirement + high-level technical approach, distilled from the spec and
the research below.]

## Technical Context

**Language/Version**: [e.g. TypeScript 5.x]
**Primary Dependencies**: [e.g. React 18, Vite, Tailwind CSS]
**Storage**: [e.g. localStorage / local JSON]
**Testing**: [e.g. Vitest + React Testing Library, or NEEDS CLARIFICATION]
**Target Platform**: [e.g. modern evergreen browsers, desktop + mobile web]
**Project Type**: [single web frontend / etc.]
**Performance Goals**: [e.g. instant UI feedback on selection changes]
**Constraints**: [e.g. data-driven from JSON, must restore from persistence]
**Scale/Scope**: [screens, components, entities]

## Constitution Check

*GATE: Must pass before Phase 0. Re-check after Phase 1 design.*

[List each constitution principle and confirm the plan complies, or record a
justified exception in Complexity Tracking.]

## Project Structure

### Documentation (this feature)

```
specs/[NNN-short-name]/
├── spec.md
├── plan.md              # this file
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
└── tasks.md             # created by /speckit-tasks
```

### Source Code (repository root)

```
[Describe the concrete directory layout to be created, e.g. src/components,
src/state, src/data, src/lib, plus entry points.]
```

**Structure Decision**: [Explain the chosen layout.]

## Phase 0: Outline & Research

[Unknowns extracted from Technical Context, decisions made, and alternatives
considered. Output → research.md.]

## Phase 1: Design & Contracts

[Entities → data-model.md. Any API/data contracts → contracts/. A short manual
validation walkthrough → quickstart.md.]

## Complexity Tracking

*Fill ONLY if the Constitution Check flags a justified deviation.*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|-----------|--------------------------------------|
| [item]    | [reason]  | [reason]                             |
