# Project Master Plan: Society Protocol Forum

This is the high-level engineering blueprint for the Society Protocol Forum. It follows professional standards for complex software projects.

## 1. Phased Implementation Strategy

| Phase                   | Goal                         | Key Deliverables                              |
| :---------------------- | :--------------------------- | :-------------------------------------------- |
| **Phase 0: Blueprints** | Conceptual design & planning | Architecture docs, Nomenclature, UI Mockups   |
| **Phase 1: Foundation** | Infra & Data Layer           | Git Setup, Supabase Schema, Lens Client Setup |
| **Phase 2: Core Logic** | Business Services            | Category, Topic, and Reply services           |
| **Phase 3: Frontend**   | UI & User Experience         | Category Lists, Topic View, Composer          |
| **Phase 4: Security+**  | Gating & Encryption          | ERC-1155 Integration, Content Encryption      |
| **Phase 5: Release**    | Deployment & SEO             | CI/CD Pipeline, Vercel Deploy, SEO Meta Tags  |

## 2. Technical Dependency Graph (High Level)

To build **Topics**, we first need **Categories**. To build **Categories**, we first need the **Database & Lens Client**.

```text
[Supabase Schema] ----> [Lens Protocol Client]
       |                      |
       +----------+-----------+
                  |
        [Category Service] <-----+ (Root Primitives)
                  |
          [Topic Service] <------+ (Article Metadata)
                  |
          [Reply Service] <------+ (CommentOn)
                  |
          [UI Components] <------+ (Google Stitch Designs)
                  |
          [Auth & Gating] <------+ (Lit Protocol / Lit Rules)
```

## 3. Data Flow Architecture

1.  **Interaction**: User writes a Topic in the **Composer**.
2.  **Blockchain**: `topic-service` broadcasts an **Article** to the Lens Network Category Feed.
3.  **Confirmation**: Lens returns a `PostId`.
4.  **Shadowing**: `topic-service` immediately writes the metadata + `PostId` to **Supabase**.
5.  **Rendering**: The **UI** fetches the list of topics from **Supabase** (fast) and hydrates specific real-time data from **Lens** (sovereign).

## 4. Why we don't need CI/CD yet

CI/CD is for **Code Execution**. Since we are in the "Blueprint" phase, the "CI" is currently **you and me reviewing these documents**. Once we create the actual `package.json` and start installing dependencies, we will add a GitHub Action to ensure the "Blueprints" (our code) stay valid.

## 5. Risk Assessment

- **Nomenclature Confusion**: Fixed by `Refactoring_Guide.md`.
- **UI Mismatch**: We will mitigate this by using the Google Stitch designs as the absolute source of truth for the Frontend.
- **Encryption Complexity**: Saved for Phase 4 to ensure the basic forum is functional first.
