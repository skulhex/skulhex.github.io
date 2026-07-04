# skulhex.ru

Compact personal developer hub and portfolio site for `skulhex.ru`.

Built with [Astro](https://astro.build/) and deployed to GitHub Pages from the
`skulhex.github.io` repository.

## Stack

- Astro
- TypeScript
- CSS
- GitHub Pages

## Development

```sh
npm install
npm run dev
```

The local dev server defaults to `http://localhost:4321`.

## Build

```sh
npm run build
npm run preview
```

## Deploy

Deployment is handled by GitHub Actions in `.github/workflows/deploy.yml`.

Repository settings should use:

- Pages source: `GitHub Actions`
- Custom domain: `skulhex.ru`

The custom domain is also declared in `public/CNAME`.
