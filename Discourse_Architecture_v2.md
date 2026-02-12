# Discourse Architecture V2: The Society Protocol Forum

This architecture transitions the "Lens Forum" from a Reddit-style multi-group app to a structured, sovereign forum for the **Society Protocol**.

## 1. Nomenclature & Domain Mapping

We are retiring the term "Community" to align with Discourse/Forum standards.

| Old Term          | New Term            | Lens Primitive                         |
| :---------------- | :------------------ | :------------------------------------- |
| Old Term          | New Term            | Lens Primitive                         |
| :---------------- | :------------------ | :------------------------------------- |
| **Community**     | **Category (Root)** | `Group` (Root Container)               |
| **Sub-Community** | **Sub-Category**    | `Feed` (Post stream within a Group)    |
| **Thread**        | **Topic**           | `Post` (Article with Article Metadata) |
| **Post/Reply**    | **Reply**           | `Post` (CommentOn Article)             |

## 2. Structural Tiers

### Tier 1: The "General Society" Category (Open)

- **Lens Group**: `SOCIETY_GENERAL_GROUP`
- **Rule**: `TokenGatedGroupRule` (Requires 1 Lens Account NFT).
- **Sub-Categories (Feeds)**:
  - `Society Protocol Discussion`
  - `Beginners & Help`
  - `Web4 Concepts`
  - `Web3 Outpost`
  - `DAO Governance`
  - `Meta` (Forum Discussion)
  - `Other` (Off-topic, Politics, Economics)

### Tier 2: The "Technical Category" (Researcher Gated)

- **Lens Group**: `SOCIETY_RESEARCH_GROUP`
- **Rule**: `TokenGatedGroupRule` (Requires Researcher ERC-1155 Token).
- **Control Strategy**:
  - **Access Control**: Users without the token cannot join or post.
  - **Content Gating (Encryption)**: Discussions in this section are encrypted at rest. Only Research token holders can decrypt and read the full topics.
- **Sub-Categories (Feeds)**:
  - `General Architecture`
  - `State Machine`
  - `Account System`
  - `Consensus (Proof of Hunt)`
  - `Security`
  - `Cryptography`

### Tier 3: Partner Communities (External Links)

- These can be represented as **External Feeds** or **Crossposts** from other Lens Apps (Hey, Soclly) to maintain the "Lens App" ecosystem feel.

## 3. Data Flow & Shadow Indexing (Supabase Refactor)

The Supabase schema no longer needs to hunt for thousands of random user-created groups. It only cares about the **Two Core Categories** and their associated **Sub-Categories**.

- **Supabase Table: `root_categories`**
  - `id` (UUID)
  - `name` ("General" or "Research")
  - `lens_group_address`
  - `is_encrypted` (Boolean)

- **Supabase Table: `sub_categories`**
  - `id` (UUID)
  - `root_category_id` (FK)
  - `name` (e.g., "Cryptography")
  - `lens_feed_address`

## 4. UI Strategy: The "Discourse" Experience

Instead of a side-bar full of groups, the home page will feature two main "Headers" (General & Technical).

1. **The Grid**: Users see a list of categories under each header.
2. **The Test**: Clicking a Technical Category triggers a "Verification" check. If the user doesn't have the Research token, they see a "Protected Content" UI with a prompt to acquire the token or request access.
3. **The Local Section**: A dedicated "Global" group for regional languages, keeping the technical/general sections clean.

## 5. Lens V3 vs V2

We are using the **Lens V3 SDK** (Canary) but interacting with some concepts that originated in V2. Lens V3 is essentially the **Lens Network** (ZKsync-based L2), which provides the speed and low cost needed for a forum. If we find V2 nomenclature in the code, we will refactor it to the V3 "Account-first" model.
