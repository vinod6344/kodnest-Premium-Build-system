# KodNest Premium Build System – Design Shell

This repository contains a calm, opinionated design shell for the **KodNest Premium Build System**.  
It is not a student project: the layout, typography, color, and interaction rules are designed to feel like a serious B2C product surface.

## Structure

- **Top Bar**: Project name (left), progress indicator (center), status badge (right).
- **Context Header**: Large serif headline and a single-line subtext that states purpose without hype.
- **Primary Workspace (70%)**: Quiet card for core interactions. Currently a placeholder; no product features are implemented yet.
- **Secondary Panel (30%)**:
  - Step explanation block
  - Copyable prompt box
  - Actions: Copy, Build in Lovable, It Worked, Error, Add Screenshot
- **Proof Footer**: Persistent checklist:
  - UI Built
  - Logic Working
  - Test Passed
  - Deployed  
  Each checklist item includes a text field for the user to record proof.

## Design System

- **Color system**
  - Background: `#F7F6F3`
  - Primary text: `#111111`
  - Accent: `#8B0000` (deep red)
  - Success: muted green
  - Warning: muted amber  
  No gradients, no neon, and no additional brand colors beyond these utilities.

- **Typography**
  - Headings: Serif (`Georgia` stack), large, confident, with generous spacing.
  - Body: Sans-serif (`system-ui` stack), 16px base with 1.6–1.8 line-height.
  - Max readable text width: 720px.

- **Spacing scale**
  - `8px`, `16px`, `24px`, `40px`, `64px`  
  Only these values are used; whitespace is treated as a core design element.

- **Components**
  - Primary button: solid deep red, shared radius and hover rules.
  - Secondary button: outlined, neutral text, same radius and motion.
  - Inputs: subtle borders, clear focus ring, no heavy shadows.
  - Cards: white background, subtle border, balanced internal padding.
  - Feedback states:
    - Success: calm green border.
    - Error: muted amber border and clear, blame-free copy.

- **Interaction**
  - Transitions: 150–200ms `ease-in-out`.
  - No parallax, bounce, or decorative motion.

## Running the web application

No tooling is required.

1. Open the folder in your file explorer: `kodnest premium build system`.
2. Double-click `index.html` to open it in your browser.
3. Use the secondary panel to copy prompts and mark outcomes.
4. Record proof in the footer checkboxes and text fields as you progress.

This shell is ready for product features to be layered in while preserving a consistent, calm KodNest visual language.

