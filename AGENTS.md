# AGENTS.md

This project is a Netlify-deployed TanStack Start website for Look Sharp Music, a Malawian music chart and downloads experience.

## Architecture

- `src/routes/__root.tsx` defines the root HTML shell, document metadata, and global stylesheet import.
- `src/routes/index.tsx` is the primary public page. It renders the hero, Top 10 chart, latest downloads, and footer from local song data.
- `src/styles.css` contains Tailwind CSS setup plus the custom visual system for the site.
- `public/` contains static assets available at the site root.
- `netlify.toml` configures Netlify build output and local dev settings.

## Key Decisions

The site was adapted from the original marketing starter into a single-page music website. The user's supplied `index.html`, `style.css`, and `script.js` concept was implemented inside the existing TanStack Start app instead of adding standalone static files, preserving the framework and Netlify deployment path.

Song data is currently local, static data inside `src/routes/index.tsx`. If downloads, chart positions, or uploads need to persist between requests, use Netlify platform storage primitives and read the relevant database skill before implementing persistence.

## Coding Conventions

- Use TypeScript and React function components.
- Keep route components in `src/routes/`.
- Prefer `@/` imports for project modules when importing across directories.
- Use Tailwind utilities where they fit, and keep broad visual theme rules in `src/styles.css`.
- Keep UI responsive at mobile and desktop widths.
- Use Lucide icons when adding interface icons.
- Do not add build artifacts to the repository.

## Development

Use `npm run dev` for Vite development. Do not run production build commands during automated editing sessions unless explicitly requested, because validation is handled separately.
