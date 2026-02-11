# Current Lens Primitives Usage Analysis

This document explains how the current codebase leverages Lens Protocol V2/V3 primitives to achieve a "Reddit-like" multi-community architecture.

## 1. The Mapping

Currently, the codebase maps application concepts to Lens primitives as follows:

| Forum Concept      | Lens Primitive   | Purpose                                                 |
| :----------------- | :--------------- | :------------------------------------------------------ |
| **Community**      | `Group`          | A sovereign container for members, rules, and content.  |
| **Community Feed** | `Feed`           | The stream of content associated with a specific Group. |
| **Thread**         | `Post` (Article) | A root post with a title and summary.                   |
| **Post/Reply**     | `Post` (Comment) | A response to a root post, linked via `COMMENT_ON`.     |
| **Moderator**      | `Admin`          | An address with administrative rights over a Group.     |
| **Membership**     | `Group Rule`     | Criteria (Free, Paid, Gated) to join a Community.       |

## 2. Deep Dive: Primitives in Action

### `Group` (The Container)

Used in `lib/external/lens/primitives/groups.ts`.

- **Creation**: When a user creates a "Community", the app calls `createGroup`.
- **Identity**: Every Community has a unique `lens_group_address`.
- **Sovereignty**: The creator of the Community is the `owner` of the Lens Group.

### `Feed` (The Content Stream)

Used in `lib/external/lens/primitives/feeds.ts`.

- Every Community (Group) has a primary Feed.
- All threads created within that community are broadcast to this Feed's address.
- **Gating**: The Feed is usually "Group Gated", meaning only members of the Lens Group can post to it.

### `Article` (The Thread Metadata)

Used in `lib/external/lens/primitives/articles.ts`.

- The app uses the `article` metadata standard from `@lens-protocol/metadata`.
- It includes: `title`, `content`, `tags`, and custom attributes like `author` and `subtitle` (summary).
- This is what makes a Post look like a "Thread" instead of just a "Tweet".

### `Rules` (The Gatekeeper)

Used in `lib/components/communities/forms/rules/`.

- The app supports complex Lens Rules:
  - `SimplePaymentGroupRule`: Pay a fee to join.
  - `TokenGatedGroupRule`: Hold an NFT/Token to join.
  - `MembershipApprovalGroupRule`: Manual approval by moderators.

## 3. Why it feels like Reddit

- **Decentralized Creation**: Any user can call `createCommunity`, which spins up a new Lens Group.
- **Flat Discovery**: The `Home` page lists all Communities, similar to how Reddit lists Subreddits.
- **Isolation**: Each Community is a silo. Rules and moderators in "Community A" do not affect "Community B".
- **User-Centric**: The "Owner" of the community is the user who created it, not the app administrator.

## 4. Current Limitations for a Discourse Model

- **Fragmentation**: There is no "Global" structure.
- **Owner Overhead**: Every user who wants to start a discussion "space" must manage a Lens Group.
- **Navigation**: In Discourse, "Categories" are structural parts of a single site. Here, they are entirely independent on-chain entities.
