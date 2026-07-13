# Tasks: [FEATURE NAME]

**Input**: Design documents from `specs/[NNN-short-name]/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md

**Tests**: Include test tasks only where the spec or plan calls for them.

**Organization**: Tasks are grouped by user story so each story can be built and
verified independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on another pending task)
- **[Story]**: Which user story this task serves (US1, US2, ...) or SETUP/FOUND/POLISH

## Phase 1: Setup (Shared Infrastructure)

- [ ] T001 [description] in [path]
- [ ] T002 [P] [description] in [path]

## Phase 2: Foundational (Blocking Prerequisites)

*Must complete before any user story work begins.*

- [ ] T00X [description] in [path]

## Phase 3: User Story 1 - [Title] (Priority: P1) 🎯 MVP

**Goal**: [one line]

**Independent Test**: [how to verify this story alone]

- [ ] T0XX [P] [US1] [description] in [path]

**Checkpoint**: [what should work once this phase is done]

## Phase 4: User Story 2 - [Title] (Priority: P2)

- [ ] T0XX [P] [US2] [description] in [path]

## Phase N: Polish & Cross-Cutting Concerns

- [ ] T0XX [P] [description] in [path]

## Dependencies & Execution Order

- Setup → Foundational → User stories (by priority) → Polish
- [Note any cross-story dependencies.]

## Parallel Example

```
# Tasks marked [P] within a phase touch different files and can run together:
T00X, T00Y, T00Z
```
