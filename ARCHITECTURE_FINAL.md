# Society Protocol Forum: Final Architecture & Master Plan

This document serves as the high-level technical blueprint for building the forum.

## 1. Structural Blueprint

We have transitioned from a "Multi-Group" model to a **"Dual-Group Hierarchy"**.

### Group A: The Public Commons (Open)

- **Maps to**: All categories like General Discussion, Partners, Functions, etc.
- **Access**: Requires only a Lens Account to comment.
- **UI**: White/Blue-grey "Open" theme.

### Group B: The Technical Vault (Gated & Encrypted)

- **Maps to**: Society Protocol Technical Section.
- **Access**: Requires specific **ERC-1155 Research Token**.
- **Security**: Content is encrypted.
- **UI**: Dark "Protocol Indigo" theme with Padlocks.

## 2. Technical Stack

- **Frontend**: Next.js 14 (App Router), Tailwind CSS, shadcn/ui.
- **Blockchain**: Lens Protocol V3 (ZKsync-based).
- **Caching/Indexing**: Supabase (Shadow Indexer).
- **Encryption**: Lit Protocol (integrated with Lens).

## 3. Implementation Phasing

1. **Foundation**: Build Database Schema & Lens Client.
2. **Category Service**: The bridge between DB/Lens and the Landing Page.
3. **Topic Service**: Handling publishing (Article primitive) and shadowing to DB.
4. **UI Integration**: Converting the `ForumUI.md` mockup into React components.
5. **Gating/Encryption**: The final layer for the Technical Section.

## 4. The "Category Service" Role

This service is the "Traffic Controller":

- It fetches the list of Categories from Supabase.
- It asks Lens: "Is there any new activity on these Feed addresses?"
- It asks Lens: "Is the current user a member of Group B?"
- It serves this data to the Home Page so the rows display correctly.
