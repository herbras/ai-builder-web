# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |
| `bun run deploy`          | Build + deploy to prod (Worker `ai-builder-web` → sharing.sarbeh.com) |

## 🚀 Deploy

Production runs as a Cloudflare **Worker** (not Pages) named `ai-builder-web`, served at <https://sharing.sarbeh.com>.

```sh
bun run deploy
```

This runs `astro build && wrangler deploy` and uses bindings from `wrangler.jsonc`:

- `ASSETS` — static files in `dist/`
- `AKU_KV` — KV namespace for aku.md drafts
- `AI` — Workers AI (powers `/api/aku/followup`)

After deploy, edge HTML cache may serve stale content for a few minutes; hard-refresh (`Cmd+Shift+R`) to verify changes.

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
