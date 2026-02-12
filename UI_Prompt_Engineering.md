# UI Conceptualization & Google Stitch Prompts

Mapping the complex "Society Protocol" hierarchy from `ExampleUI.md` into a modern Discourse-like interface requires a smart "Grouping" strategy.

## 1. UI Layout Concepts

### Concept A: The "Modern Grid" (Discourse Standard)

- **Top Level**: Two large "Entrance" cards: "Society Commons" and "Researcher Academy."
- **Home View**: A split-pane or multi-category grid where categories are grouped under these two headers.
- **Visuals**: Use subtle glow or different primary colors (e.g., Green for Commons, Tech-Blue for Technical) to differentiate.

### Concept B: The "Layered Forum" (Hybrid)

- **Top Level**: A side-navigation bar showing only the 5-6 Main Sections.
- **Content View**: Selecting a section opens a "Topic List" with a Sub-Category filter at the top.
- **Visuals**: Very minimal, focusing on high-density information (like ethresearch.ch).

## 2. Google Stitch / Reverse Engineering Prompts

If you are using **Google Stitch** to reverse engineer or generate UI components, use these highly specific prompts. They connect the **UI component** to the **Lens Primitive**.

### Prompt 1: The Category Landing Page

> "Generate a Discourse-style Category Landing Page using Tailwind CSS and React. The design must accommodate a hierarchical list from 'ExampleUI.md'. Key sections: 'General Society', 'Technical Section', 'Levels (Value System)'.
>
> Technical constraint: Categories map to **Lens Feeds**. Include a 'Locked' state (Padlock icon) for the Technical Section. When a category is clicked, it should call `fetchCategoryAsFeed(feedAddress)`. The layout should be high-density, using Inter fonts and a blue-grey neutral palette."

### Prompt 2: The Topic Card (Article Primitive)

> "Create a Topic List Item component for a Web3 forum.
>
> - Left: Title and Summary (Extracted from **Lens Article Metadata**).
> - Right: Meta-stats (Comments count, timestamp).
> - Special Feature: If the topic is in the 'Technical' section, add a 'Gated/Encrypted' badge.
> - Logic: Clicking must route to `/topic/[slug]`. Use shadcn/ui Card components as a base."

### Prompt 3: The Restricted Access View

> "Design a 'Restricted Access' landing state for a token-gated forum category.
>
> - Visuals: Blurred content background, centered glassmorphism card.
> - Message: 'This section is encrypted for Researcher Protocol members only.'
> - Action: A large 'Verify Token' button that triggers a wallet signature.
> - Requirement: Reference the **Lens TokenGatedGroupRule** for the specific ERC-1155 token."

## 3. Handling the "Levels" section

The "Levels" section (Hunting, Parenting, Property, etc.) is very specific. I suggest displaying this as a **Horizontal Tag bar** or a **Grid of Icons** on the home page, rather than just another text list. It represents the "Value System" of the protocol and should be visually distinct.
