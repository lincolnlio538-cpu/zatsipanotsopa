# Look Sharp Music

Look Sharp Music is a TanStack Start website for sharing Malawian music charts and download links. The home page presents a bold music landing section, a Top 10 chart, and a latest downloads list.

## Key Technologies

- TanStack Start for the React application framework
- TanStack Router for file-based routing
- React 19 for UI components
- Vite for local development and production bundling
- Tailwind CSS 4 with custom global CSS for styling
- Netlify for deployment

## Local Development

Install dependencies, then start the development server:

```bash
npm install
npm run dev
```

The Vite app runs on port `3000` by default. For Netlify feature emulation, use Netlify Dev:

```bash
/opt/buildhome/node-deps/node_modules/.bin/netlify dev
```

## Project Structure

- `src/routes/index.tsx` contains the Look Sharp Music home page.
- `src/routes/__root.tsx` defines document metadata and the root shell.
- `src/styles.css` contains global Tailwind imports and custom site styling.
- `public/` stores static assets served directly by the site.
- `netlify.toml` contains Netlify build and dev configuration.
