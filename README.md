# Lodestar

Know exactly what to study next.

Lodestar is a developer roadmap site. It lists what to study, topic by topic, and links each practice problem to LeetCode. It does not teach the topics, because good explanations are easy to find online. It shows the order and lets you track your progress.

## Roadmaps

| Roadmap                        | Status      |
| ------------------------------ | ----------- |
| Programming Fundamentals       | Planned     |
| Data Structures and Algorithms | Planned     |
| System Design                  | Coming soon |
| Frontend Engineering           | Coming soon |
| Backend Engineering            | Coming soon |
| AI Engineering                 | Coming soon |
| Databases                      | Coming soon |

## Tech stack

- [Next.js](https://nextjs.org) (App Router) with React and TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4
- [shadcn/ui](https://ui.shadcn.com) (Radix base, neutral base colour)
- [next-themes](https://github.com/pacocoursey/next-themes) for light and dark mode

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

## Project structure

```text
src/
├── app/
│   ├── layout.tsx          # root layout and theme provider
│   ├── page.tsx            # home page
│   ├── globals.css         # Tailwind and the purple theme variables
│   └── roadmaps/[slug]/    # one page for every roadmap
├── components/
│   ├── ui/                 # shadcn/ui components (generated)
│   ├── layout/             # sidebar, topbar, theme provider
│   ├── roadmap/            # topic groups, problem rows, progress
│   └── home/               # hero, stats, roadmap cards
├── data/                   # roadmap content, one typed file per roadmap
├── hooks/                  # for example progress tracking
├── lib/                    # helpers such as cn()
└── types/                  # shared TypeScript types
```

## Theme

The theme is defined in `src/app/globals.css` with shadcn CSS variables.

- **Surfaces:** neutral. Light mode is a plain light grey with white cards. Dark mode is a soft charcoal grey.
- **Accent:** purple, used for primary buttons, checkmarks, progress bars, focus rings and charts.
- **Switching:** `next-themes` adds the `.dark` class, follows the system setting by default and remembers the choice.

## Progress tracking

There is no login. Progress is meant to be saved in the browser's local storage, on the device being used. Clearing site data, or opening the site in another browser or on another device, starts from zero.

## Adding shadcn components

```bash
npx shadcn@latest add card tabs checkbox
```

Components are added to `src/components/ui/`.
