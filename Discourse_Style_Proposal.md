# Proposed Discourse-Style Architecture

To transform the app into a self-hosted forum like Discourse, we need to shift from a "Multi-Group" model to a "Single-Forum/Multi-Category" model.

## 1. Structural Changes

### From Communities to Categories

Instead of allowing users to create new "Communities" (independent Groups), the Forum Admin defines **Categories**.

| Discourse Concept | Lens Implementation (Proposed)                                        |
| :---------------- | :-------------------------------------------------------------------- |
| **Site/Forum**    | **One Main Lens Group** or **Account**.                               |
| **Category**      | **Specific Feeds** or **Sub-Groups** within the main Forum namespace. |
| **Thread**        | A `Post` (Article) broadcast to a Category’s `Feed`.                  |
| **Membership**    | Managed site-wide (Join the Forum once).                              |

## 2. Leveraging Primitives Differently

### 1. The Main Forum Container

Use **One Primary Lens Group** to represent the entire Forum instance.

- Users "Join" the Forum once to become members.
- This group is owned by the `ADMIN_USER_ADDRESS` (the forum owner).

### 2. Categories as Multi-Feeds

Instead of every "Community" having its own group, use multiple **Feeds** under the main group.

- `Category A` -> `Feed A`
- `Category B` -> `Feed B`
- All feeds are managed by the Forum Admin.
- The UI replaces the "Create Community" button with an "Admin Panel" where only the owner can add new Categories.

### 3. Namespace/Username Focus

Ensure users have a **Lens Account** (Profile) to participate.

- The Forum can serve as the primary gateway for users to interact with their Lens content.
- Use the `Namespace` primitive to ensure a consistent naming convention if needed.

## 3. Implementation Steps

### Phase 1: Lock Down Creation

- Remove the `communities/new` page.
- Disable the `createCommunity` service for non-admin wallets.
- Update the UI to stop treating "Communities" as user-owned subreddits.

### Phase 2: Structural Refactor

- Define a `FORUM_GROUP_ADDRESS` in `.env`.
- Modify `createThread` to accept a `CategoryId` (which maps to a specific Feed ID) instead of a Community Address.
- Update the Sidebar to list "Categories" (pre-defined Feeds) instead of "Joined Communities".

### Phase 3: Enhanced Admin Controls

- Create an Admin Dashboard where the owner can:
  - Add/Edit Categories (create new Lens Feeds).
  - Manage "Lounge" or "Staff-only" feeds using Group Rules (e.g., specific NFT gating for a category).

## 4. Benefits

- **Consistent Branding**: It's "Your Forum," not a collection of other people's groups.
- **Lower Friction**: Users don't need to join 10 groups to see all categories.
- **SEO/Discovery**: All threads belong to one domain/instance, improving indexing in Supabase.
- **Sovereignty**: Users still own their posts on-chain, but the organizational structure is centralized for excellence.
