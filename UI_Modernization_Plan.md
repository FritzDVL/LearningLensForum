# UI Modernization: From Bitcointalk to Discourse

This document outlines the visual transformation of the Society Protocol Forum from the "Old-School" table-based layout to a modern, high-density Discourse-inspired grid.

## 1. The Design Philosophy: "Sovereign Modernism"

- **High Density**: Keep the information-rich nature of Bitcointalk but remove the rigid table borders.
- **Micro-Styling**: Use thin divider lines, subtle hover states, and premium typography (Inter).
- **Clear Hierarchy**: Sections (Root Categories) are clearly separated by bold headers or card-based grouping.

## 2. Visual Layer Mapping

### The "General" Experience (White/Light Grey Theme)

- Sections: General Discussion, Partner Communities, Functions, Other Topics, Local.
- **Style**: Soft shadows, clean white containers, blue-grey accents.

### The "Researcher" Experience (Technical Section)

- **Visual Distinction**: Deep charcoal or "Protocol Indigo" background.
- **Gating Indicator**: A glowing "Padlock" icon next to the header and each sub-category.
- **Locked State**: Sub-categories are listed but clicking them triggers a "Login/Verify" modal if the Research Token is missing.

## 3. Structural Translation (Category Grid)

| Bitcointalk Section     | Discourse Layout Component     | Visual Color        |
| :---------------------- | :----------------------------- | :------------------ |
| **General Discussion**  | Category Card Group            | Neutral White       |
| **Partner Communities** | Category Card Group            | Neutral White       |
| **Functions**           | Multi-column Grid (Tags style) | Neutral White       |
| **Technical Section**   | **Gated Dashboard Container**  | **Protocol Indigo** |
| **Other Topics**        | List Footer                    | Neutral Light       |
| **Local**               | Language Picker Bar            | Discrete Footer     |

## 4. Google Stitch Prompt (The "Discourse Refactor")

Use this prompt to generate the React components for the home page:

> "Act as a Senior UI/UX Designer. Refactor the provided Bitcointalk forum image into a high-fidelity Discourse UI using Tailwind CSS.
>
> **Layout Requirements**:
>
> 1. Header: Minimal with 'SOCIETY PROTOCOL' wordmark (Left) and 'Connect Wallet' (Right).
> 2. Forum Stats: Integrated as a sleek sidebar or top-summary bar.
> 3. Category Grid: Group categories into the 6 sections from the image.
> 4. The 'Society Protocol Technical Section' MUST be visually unique: Use a dark Indigo background (#1A1B23), a gold padlock icon, and high-contrast text to signal it is premium/locked.
> 5. 'Functions' section: Use a dense multi-column layout (3 columns) to handle the 11 sub-categories without wasting vertical space.
> 6. Tech Stack: Next.js 14, Lucide Icons for icons, and shadcn/ui for core components.
>
> **Data Binding**: Each category must reflect a link to a **Lens Feed** address."

## 5. Visual Specifics (CSS Tokens)

- **Primary Text**: #FFFFFF (on dark) / #111827 (on light)
- **Technical Section Background**: #1E1B4B (Deep Indigo)
- **Padlock Glow**: 0 0 10px rgba(251, 191, 36, 0.4)
- **Divider Lines**: 1px solid rgba(229, 231, 235, 1)
