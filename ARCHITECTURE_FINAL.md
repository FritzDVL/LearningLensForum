# Society Protocol Forum: Final Architecture & Master Plan

This document serves as the high-level technical blueprint for building the forum, utilizing a hybrid model of Lens Primitives.

---

## 1. Structural Blueprint: The Three-Tier Model

We use a hybrid of **Unified Streams** for discovery and **Isolated Groups** for security and sovereignty.

### Tier 1: The Public Commons (Sovereign Feed Model)

- **Target Sections**: General Discussion, Functions (Value System), Partner Communities, Others.
- **Mapping**:
  - **Primitive**: **One Single Lens Group** (OpenJoinPolicy).
  - **Segmentation**: **Lens Feeds** for every sub-category.
- **Advantage**: Each sub-category (e.g., "Beginners & Help") has its own addressable feed. Clicking a topic section sends the user to a dedicated stream for that sub-category, providing clear separation while sharing the security of the main project group.

### Tier 2: The Technical Vault (Isolated & Gated - Model A)

- **Target Section**: Society Protocol Technical Section.
- **Mapping**:
  - **Primitive**: **One Dedicated Lens Group** (TokenGatedJoinPolicy).
  - **Security**: ERC-1155 gated access + Lit Protocol encryption.
- **Advantage**: Hard protocol-level separation. Content is encrypted and physically distinct from the public stream.

### Tier 3: The Local Embassies (Sovereign Groups - Model A)

- **Target Section**: LOCAL.
- **Mapping**:
  - **Primitive**: **Multiple Lens Groups** (One per Language, e.g., Arabic, Spanish, Chinese).
  - **Management**: Each group can have its own local moderators and rules.
- **Advantage**: True sovereignty for local communities while appearing in the main forum UI as a "Local" directory.

---

## 2. Technical Stack

- **Frontend**: Next.js 14 (App Router), Tailwind CSS, Lucide Icons.
- **Protocol**: Lens Protocol V3 (ZKsync).
- **Indexing**: Supabase (Shadow Indexer) for metadata full-text search.
- **Gating/Encryption**: Lit Protocol.

---

## 3. The "Meta-Data First" Architecture

For Tier 1, every publication is an **Article** with the following standardized metadata:

```json
{
  "lens": {
    "attributes": [
      { "key": "category", "value": "Functions" },
      { "key": "subcategory", "value": "Game Theory" }
    ],
    "tags": ["#economics", "#math"]
  }
}
```

---

## 4. Proposed Layout Evolution (Ethresearch + Traditional)

To solve the "weirdness" of mixing different primitives:

1.  **Top Header**: Global search + Category Toggle (Ethresearch style).
2.  **Hero Area**: The colored "Category Tiles" (Ethresearch style) for quick navigation.
3.  **Main Body**: The "Activity Table" (Current Mockup) which dynamically updates based on the selected Category or Subcategory.
4.  **Bottom/Sidebar**: The "Technical Vault" and "Local Embassies" are clearly marked with different UI treatments (Dark mode for Technical, Globe icons for Local) to signal they are "Different Spaces."

---

## 6. Unstoppable Redundancy Plan (Asset Resilience)

To ensure the forum is impossible to take down and resilient to centralized server failure:

- **Triple-Layer Media Strategy**:
  - **Cache**: Supabase stores media metadata for performance.
  - **Primary**: **Lens Grove** (On-chain controlled IPFS) for decentralized storage.
  - **Redundancy**: Automated **Multi-Pinning** (e.g., Lighthouse.storage) for every asset.
- **Social Graph Media Registry**:
  - Store asset CIDs within Lens Publication Metadata V3 attributes.
  - Enables "Self-Healing" recovery of the media library directly from the blockchain if Supabase is wiped.
- **Local-First Workspace**:
  - Use **IndexedDB** in the browser to store drafts and CIDs locally, ensuring zero data loss during connectivity issues.

---

## 7. Implementation Roadmap

1.  **Phase 1: Foundation**: Database Schema for Shadow Indexing Categories/Subcategories.
2.  **Phase 2: Editor 2.0**: Implementation of ProseKit Essay Composer with Markdown sync and Media handling.
3.  **Phase 3: Commons Service**: Logic for publishing to the Commons Group with correct Metadata.
4.  **Phase 4: Vault Service**: Token-gating and Encryption logic for the Technical Group.
5.  **Phase 5: Embassy Service**: Directory logic to list and link separate Language Groups.
6.  **Phase 6: Redundancy & Recovery**: Multi-pinning utilities and self-healing indexer logic.
7.  **Phase 7: Unified UI**: The Ethresearch-style filtering interface.
