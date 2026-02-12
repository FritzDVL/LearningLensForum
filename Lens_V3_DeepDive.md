# Lens V3 & Web3 Education Deep Dive

This document addresses the "plumbing" questions from your team's meeting and explains how Lens V3 powers the Society Protocol Forum.

## 1. The Core Infrastructure: ZKsync & Lens Network

**Lens V3** is not just an API; it is a **Blockchain Network** (specifically a ZK-Rollup/L2 on Ethereum using ZKsync technology).

- **Why it matters**: In V2, every post was an Ethereum/Polygon transaction. In V3, transactions are near-instant and cost fractions of a cent.
- **Account Independence**: A "Lens Account" (V3) is a Smart Contract Account. Unlike a simple wallet (EOA), it can have multiple "owners" (managers) and can hold its own tokens (like your ERC-1155).

## 2. Web3 "Plumbing" 101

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

## 3. Encryption & Access Control (The "Padlock" Tech)

To achieve both **Locking** and **Encryption**:

1. **Locking (On-Chain)**: We set a `TokenGatedRule` on the Lens Group. The blockchain itself rejects any "Join" transaction from an account that doesn't hold your Research Token.
2. **Encryption (Client-Side)**:
   - When a researcher writes a post, the app encrypts the text using a symmetric key.
   - This key is encrypted using the **Lit Protocol** (or similar) and tied to the target ERC-1155 token.
   - **The Result**: Anyone can see there is a post, but only those who prove ownership of the token via a signature can decrypt the words. This works seamlessly in Lens V3 through the metadata standards.

## 4. Auditing Smart Contracts

As we build, "Auditing" means checking:

- **Ownership**: Who can change the group rules? (Only you).
- **Permissions**: Can the app post on behalf of the user? (Only with a signed session).
- **Data Integrity**: Does the Supabase "Shadow" record match what's on the blockchain? (This is why we index).
