# Society Protocol Forum: Knowledge Base & Theory

This document consolidates the learning, theory, and "plumbing" knowledge acquired during the discovery phase of the project.

---

## 1. Web3 "Plumbing" & Account Systems

### EOA vs. Smart Contract Accounts

- **EOA (Externally Owned Account)**: A public address (like `0x123...`) controlled by a **Private Key**. If you lose the key, you lose the account.
- **Smart Contract Account (Lens Account)**: An account controlled by _code_. An EOA "manages" the Lens Account.
- **Signature vs. Transaction**:
  - **Signature**: Provable consent. "I agree to this post." (Costs 0 gas).
  - **Transaction**: State change on the blockchain. "Publish this post." (Costs gas).
  - _Lens V3 uses "Signatures" for almost everything, then "Sponsors" the transaction for the user._

### Private Keys & Security

- **The Phrase (Seed/Mnemonic)**: Generates the Private Key.
- **The Private Key**: Used to create a **Signature**.
- **The Signature**: Verified by the Network to prove you are the owner.

---

## 2. Lens V3 & ZKsync Technology

**Lens V3** is a **Blockchain Network** (specifically a ZK-Rollup/L2 on Ethereum using ZKsync technology).

- **Speed & Cost**: Transactions are near-instant and cost fractions of a cent, allowing for "Social" frequency.
- **Account Independence**: A "Lens Account" can have multiple "owners" and can hold its own tokens (like your ERC-1155).

---

## 3. Encryption & Gating (The "Padlock" Tech)

To achieve a "Sovereign" private section, we use two layers:

1. **Locking (On-Chain)**: A `TokenGatedRule` on the Lens Group rejects any "Join" transaction from an account that doesn't hold the required Token.
2. **Encryption (Client-Side)**:
   - Content is encrypted before being uploaded to IPFS.
   - The decryption key is tied to the **Research Token**.
   - Only token holders can decrypt and read the full topics.

---

## 4. Nomenclature & Refactoring Standards

| Layer      | Frontend (UI)  | Business Logic | Blockchain (Lens)  |
| :--------- | :------------- | :------------- | :----------------- |
| **Root**   | Category       | `Category`     | `Group`            |
| **Branch** | Sub-Category   | `SubCategory`  | `Feed`             |
| **Leaf**   | Topic / Thread | `Topic`        | `Post` (Article)   |
| **Stem**   | Reply          | `Comment`      | `Post` (CommentOn) |

### Naming Conventions

- **Primitive Suffix**: `category-group-service.ts`
- **Verb-Object-As-Primitive**: `createCategoryAsGroup()`
- **Rule**: Never expose "Group" or "Feed" to the UI.

---

## 5. Deployment & CI/CD

- **CI (Continuous Integration)**: Automated checks (linting, tests) whenever code is pushed to a branch.
- **CD (Continuous Deployment)**: Automated shipping of merged code to Vercel/Production.
- **Git Strategy**: Use **Feature Branches** (e.g., `feature/research-gate`) to keep the `main` branch stable.
