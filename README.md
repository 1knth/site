# knthyang.xyz

My personal site. Svelte 5 and Vite, built with bun.

```sh
bun install
bun run dev
bun run build
```

## Projects

Every project on the projects page comes from `src/projects.js`. To add one, add an entry to a folder's `projects` list. `slug` becomes the address (`#/projects/<slug>`). `icon` is optional and points at an image in `public/icons/`.

## Deploying

Caddy on norilsk serves `/srv/www/knthyang.xyz/site/dist`. Push to `main`, then on norilsk:

```sh
cd /srv/www/knthyang.xyz/site
git pull --ff-only
~/.bun/bin/bun install
~/.bun/bin/bun run build
```
