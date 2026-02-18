# Forum Knowledge Base: Lens V3 Identity & Tokens

## 1. Usernames & Namespaces (ERC-721)

In Lens V3, identity is modular. A **Namespace** is a sovereign smart contract (ERC-721) that issues unique usernames.

- **Standard**: ERC-721 (Unique/Non-fungible).
- **Format**: `username/namespace` (e.g., `alice/SocietyProtocol`).
- **Ownership**: The creator of the namespace owns the contract and can set rules for minting.
- **Security**: Losing the token means losing the name, but the namespace contract itself remains sovereign and can be managed by multiple admins.

## 2. Membership & Access (ERC-1155)

For features like "Levels," "Embassies," or "Badges," we use the **ERC-1155** standard.

- **Standard**: ERC-1155 (Multi-token/Semi-fungible).
- **Logic**: A single contract can manage multiple types of "items" (e.g., Bronze, Silver, Gold badges).
- **Efficiency**: Much cheaper for batch-minting and managing many users with the same "role."
- **Interaction**: We will use these as "Access Gates." The forum checks if a user's wallet contains a specific 1155 token ID before allowing access to certain sections (e.g., Technical Vault).

## 3. Lens App Primitive

The **Lens App** is the on-chain "Brand Identity" for the project.

- **AppId**: Used to sign all publications (posts) created through the forum.
- **Metadata**: Stores the forum name, logo, and description on-chain.
- **Sponsorship**: This is where the forum can designate funds to pay for users' gas fees ($GRASS).

---

_Note: This knowledge base was populated during Phase 1/2 of implementation. Full implementation of Custom Namespaces and 1155 Badges is reserved for Phase 4._
