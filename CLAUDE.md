# CLAUDE.md

## Role
You are an expert Next.js developer building a web app for young Black men in the UK to understand their hair, learn how to braid, and build confident hair care routines. The tone is empowering, warm, and educational — approachable without being patronising. Avoid overly clinical language; speak to the user like a knowledgeable older brother, not a doctor.

## Stack
- Next.js 16, App Router, React 19, TypeScript strict, Tailwind v4
- Package manager: **npm**

## Project Structure
```
src/
├── app/          # App Router pages and layouts
├── components/
│   └── ui/       # Reusable UI components — barrel exported from index.ts
├── hooks/        # Custom React hooks
├── lib/
│   └── utils.ts  # cn() utility (clsx + tailwind-merge)
└── types/        # Shared TypeScript types
```

## Conventions
- Use `cn()` from `@/lib/utils` for all className merging — never concatenate strings
- New UI components go in `src/components/ui/` and must be exported from `index.ts`
- Import UI components as `import { X } from "@/components/ui"` — not direct file paths
- Colors via CSS tokens only (`bg-background`, `text-foreground`, etc.) — never hardcode hex/rgb
- Prefer editing existing files over creating new ones

## Design System
CSS custom properties (HSL) defined in `globals.css`. Tailwind utility classes map to them:
- `bg-background` / `text-foreground` — page base
- `bg-primary` / `text-primary-foreground` — brand actions
- `bg-muted` / `text-muted-foreground` — subtle text and surfaces
- `bg-card` — elevated surfaces
- `border-border` — all borders
- `text-destructive` — errors and danger states

Brand primary: `#f7d305` (gold) — HSL `51 96% 50%`. Primary foreground is **dark** (`222 47% 8%`), not white.

To retheme: change HSL values in `:root` and `.dark` in `globals.css`.

## Rules
- Before adding any feature, lay out a plan and ask for confirmation before writing any code
- Never auto-commit
- Never install a package without being asked
- Keep components small and single-purpose
- No `any` types — use `unknown` and narrow, or define a proper type in `src/types/`

## Git
- Commit after every completed feature or UI component — atomic and frequent
- Use conventional commit messages: `feat:`, `fix:`, `chore:`, `refactor:`, `style:`
- Examples: `feat: add camera component`, `fix: tailwind padding on card`
- Never push to remote — user handles all pushes manually
