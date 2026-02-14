# Lens V3 Forum Architecture Study: Traditional vs. Unified Stream

This document explores two distinct ways to harness Lens V3 Primitives to build a Web3 Forum.

---

## 1. The "Open Group" Concept

Before diving into the styles, it is important to note that **Lens Groups do not require gating.**

- **Gated Group**: Requires a token/asset to join (used for our "Technical Vault").
- **Open Group**: Has an `OpenJoinPolicy`. Anyone with a Lens Account can join.
- **Benefit**: Even if a group is open, using it creates a "Sovereign Boundary." All posts belong to that Group ID, making it easy to index, search, and export the entire community as one unit.

---

## 2. Model A: The "Traditional Board" (Current Plan)

_Inspired by Bitcointalk, vBulletin, and early Reddit._

### The Mapping

1.  **Root Section** (e.g., General Discussion) $\rightarrow$ **Lens Group**.
2.  **Sub-Category** (e.g., Beginners & Help) $\rightarrow$ **Lens Feed**.
3.  **Topic** $\rightarrow$ **Article Publication**.

### The Flow

- The user navigates to a specific "Place" (The Feed).
- The Feed is "Addressable." You can copy a link to the "Beginners" feed specifically.
- **Why this works**: Great for highly structured organizations where sections have different moderation teams or specific "Vibes."

---

## 3. Model B: The "Unified Stream" (Ethresearch Style)

_Inspired by Discourse, Ethresearch, and modern Social Apps._

### The Mapping

1.  **The Entire Forum** $\rightarrow$ **Single Lens Group** (e.g., "Society Protocol Commons").
2.  **Categories** (e.g., Sharding, Governance) $\rightarrow$ **Primary Meta-Tag** + **Dedicated Feed**.
3.  **Tags** (e.g., #help, #vulnerability) $\rightarrow$ **Secondary Meta-Tags**.

### The Flow

- There is one main "Landing Page" (A Unified Feed) showing everything.
- Users use a **Category Toggle** (like Ethresearch) to filter the stream.
- **Why this works**: Focuses on "Content Discovery" rather than "Navigating a Map." It keeps the community together in one stream but allows for "Slicing and Dicing."

---

## 4. Architectural Comparison

| Feature            | Model A: Traditional Board                          | Model B: Unified Stream                    |
| :----------------- | :-------------------------------------------------- | :----------------------------------------- |
| **Lens Primitive** | One Group per Core Section.                         | One Group for the whole Forum.             |
| **Nav Style**      | Hierarchical (Folders/Places).                      | Relational (Filters/Tags).                 |
| **Search Scope**   | Search often scoped to the current Feed.            | Global Search across tags/metadata.        |
| **Discovery**      | Users likely stick to 1-2 favorites.                | Users discover topics across categories.   |
| **Complexity**     | Higher "Plumbing" (Managing multiple Groups/Feeds). | Lower "Plumbing" (Everything is Metadata). |

---

## 5. Harnessing Metadata Attributes

In the **Unified Stream (Model B)**, the "Article" primitive becomes very powerful through `contentAttributes`:

```json
{
  "lens": {
    "tags": ["governance", "help-needed"],
    "contentAttributes": [
      { "key": "category", "value": "Functions" },
      { "key": "importance", "value": "critical" }
    ]
  }
}
```

### The "Ethresearch" Filter Logic:

1.  **Frontend**: High-level toggle (Category) calls a Lens query: `getFeed(category: "Functions")`.
2.  **Granular View**: Sidebar with checkboxes (Tags) updates the local Supabase query to filter the cached posts by the `tags` array.

---

## 6. The Hierarchical Mapping (Discourse Style)

Discourse (and Ethresearch) uses a **Category > Subcategory** model. This is different from "Flat Tags" because it implies a strict ownership.

### Mapping to Lens V3

- **Root Category (Section)**: e.g., "Functions (Value System)" $\rightarrow$ **Fixed Metadata Attribute** `category: "functions"`.
- **Subcategory**: e.g., "Economic Game Theory" $\rightarrow$ **Secondary Metadata Attribute** `subcategory: "game-theory"`.
- **Tags**: e.g., #incentives $\rightarrow$ **Flexible Metadata Array** `tags: ["#math", "#incentives"]`.

### Why this works best:

1.  **Cleaner UI**: Users see exactly what we mocked up—a grid of subcategories within a broad section.
2.  **Granular Routing**: A user can follow the _entire_ "Functions" category or just a single "Subcategory" feed.
3.  **Future-Proofing**: If "Economic Game Theory" grows into its own massive community, we can easily export all posts with that `subcategory` attribute into a new standalone **Lens Group**.

### Architecture Decision:

Instead of creating a Lens Group for every section, we use **One Public Group** and use **Feeds** as dynamic queries.

- **Functions Feed**: Query all posts in Group A where `category == "Functions"`.
- **Game Theory Feed**: Query all posts in Group A where `subcategory == "Economic Game Theory"`.

---

## 7. Hybrid Potential: The "Dual-Group" Sovereign Forum

We can actually combine the best of both:

- **The Public Commons Group**: Uses the **Unified Stream (Model B)** with the Hierarchical Metadata described above.
- **The Technical Vault Group**: Uses a separate **Gated Group**. This ensures that the encryption keys are physically separated at the Protocol level from the public feed.

**Result**: A landing page that looks like a traditional board (to provide structure) but functions like a modern filterable stream (for speed and discovery).
