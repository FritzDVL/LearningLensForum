# Annotated Directory (Frontend vs Backend)

This file classifies the existing codebase into **Frontend (F)** and **Backend/Logic (B)** to help with structural analysis.

## Key

- **[F]**: Frontend (React Components, Pages, Styles)
- **[B]**: Backend/Logic (Services, Database, Lens Integration, Server Actions)
- **[C]**: Config/Shared (Types, Configs, Constants)

---

- `app/` **[F/B]** (Next.js App Router)
  - `communities/` -> `sections/` **[F]**
  - `thread/` -> `topic/` **[F]**
  - `actions/` **[B]** (Server Actions)
- `components/` **[F]**
  - `ui/` **[F]** (shadcn base)
  - `editor/` **[F]**
  - `layout/` **[F]**
- `hooks/` **[F]** (React hooks for UI state)
- `lib/` **[B]**
  - `external/lens/` **[B]** (Lens SDK Wrappers)
  - `external/supabase/` **[B]** (Database Queries)
  - `services/` **[B]** (Business Logic "Glue")
  - `domain/` **[C]** (Business Logic Types)
- `supabase/` **[B]**
  - `migrations/` **[B]** (DB Schema)
- `types/` **[C]**
- `stores/` **[F]** (Zustand client-side state)

### Structural Mapping

| File/Folder                   | Current Name      | Proposed Action             | Type  |
| :---------------------------- | :---------------- | :-------------------------- | :---- |
| `app/communities`             | Communities       | Rename to `sections`        | **F** |
| `lib/services/community`      | Community Service | Rename to `section-service` | **B** |
| `lib/external/lens/groups.ts` | groups.ts         | Keep (Primitive Layer)      | **B** |
| `supabase/migrations/...`     | communities       | Refactor to `sections`      | **B** |
