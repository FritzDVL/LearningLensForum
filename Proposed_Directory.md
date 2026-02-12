# Proposed Directory Structure (Refactored)

This represents the target state of the `Directory.md` file after our nomenclature refactor.

└── society-protocol-forum/
├── next.config.mjs
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── app/
│ ├── layout.tsx
│ ├── page.tsx
│ ├── sections/ <-- (Was communities/)
│ │ ├── [address]/
│ │ │ ├── page.tsx
│ │ │ └── categories/ <-- (Sub-feeds within section)
│ │ │ ├── [feedId]/
│ │ │ └── page.tsx
│ ├── topic/ <-- (Was thread/)
│ │ └── [slug]/
│ │ └── page.tsx
│ └── u/
│ └── [username]/
├── components/
│ ├── sections/ <-- (Was communities/)
│ │ ├── section-card.tsx
│ │ └── section-header.tsx
│ ├── categories/ <-- (Was communities/list/...)
│ │ ├── category-list.tsx
│ │ └── category-nav.tsx
│ ├── topics/ <-- (Was thread/)
│ │ ├── topic-card.tsx
│ │ └── topic-composer.tsx
├── lib/
│ ├── services/
│ │ ├── section-service.ts <-- (Was community-service.ts)
│ │ ├── category-service.ts <-- (New: Handle feeds as categories)
│ │ └── topic-service.ts <-- (Was thread-service.ts)
│ ├── external/
│ │ ├── lens/ <-- (Primitive Layer: Keep as Groups/Feeds)
│ │ └── supabase/ <-- (Shadow Indexer Layer)
├── supabase/
│ └── migrations/
│ ├── 001_initial_sections.sql <-- (Refactored Migration)
│ └── 002_categories_as_feeds.sql
