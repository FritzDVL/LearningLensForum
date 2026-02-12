# Git Workflow & CI/CD Strategy

As a developer, Git is your "Save Game" system and "Time Machine." Using branches is localizing your changes so you don't "break the world" while experimenting.

## 1. The Branch-Based Workflow

Always follow the **Feature Branch Pattern**:

1.  **Start from `main`**: Ensure your local `main` is up to date.
2.  **Create a Branch**: `git checkout -b feature/rename-nomenclature`
    - Use prefixes: `feature/`, `bugfix/`, `refactor/`, `docs/`.
3.  **Work and Commit**: Make small, logical changes.
    - `git add .`
    - `git commit -m "Rename community table to sections in migration"`
4.  **Push and Review**: Push your branch to GitHub.
5.  **Merge**: Once happy, merge it back to `main` (usually via a Pull Request).

## 2. CI/CD: The Automated Guardian

**CI (Continuous Integration)**: Automatically runs tests and build checks every time you push code.

- _In our project_: We will set up a GitHub Action to run `npm run lint` and `npm run type-check` to ensure no broken code reaches `main`.

**CD (Continuous Deployment)**: Automatically "ships" the code to production (e.g., Vercel or Netlify) once it's merged to `main`.

- _In our project_: Merging to `main` should trigger a deployment of the forum.

## 3. The "Society Protocol" Git Rules

- **No Direct Commits to Main**: Even for small things, use a branch.
- **Descriptive Commit Messages**: Use "feat:", "fix:", or "chore:" prefixes.
- **Delete Branches After Merging**: Keeps your repo clean.
