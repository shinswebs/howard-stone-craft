# Howard's Masonry Legacy

I now need to create a website for Howard Curran's J&M Masonry business, this is the father of Matt Curran who owns Curran Concrete & Masonry.  DO a different color scheme but also invokes traditional reliable and trustworthy

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c8d20694-a9a0-464f-862e-5a4f06f3f2bc).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Hosting on GitHub Pages

`.github/workflows/deploy-pages.yml` builds the site as static files and publishes it to GitHub Pages on every push to `main`.

One-time setup on GitHub:

1. Make the repository public (Settings → General → Danger Zone → Change visibility). Free GitHub accounts can only use Pages on public repositories.
2. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
3. Open the Actions tab and run **Deploy to GitHub Pages** (or push any change to `main`).

The workflow builds with `GITHUB_PAGES=true` and `BASE_PATH` set to the repository path, which makes `vite.config.ts` render the page to static HTML. Without those variables the build is the normal Lovable one.

### Using your own domain (jmmasonry.ca)

1. In the repository: **Settings → Pages → Custom domain** → enter `jmmasonry.ca` → **Save**. GitHub writes the `CNAME` file for you.
2. At your domain's DNS provider (WHC.ca), replace the parking records with:
   - **A** records for `@` (the bare domain) → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - **CNAME** record for `www` → `shinswebs.github.io`
   - Leave the existing **MX** and **SPF** records alone — those are what keep your email working.
3. Back in **Settings → Pages**, tick **Enforce HTTPS** once the certificate is ready (a few minutes after the records take effect).
4. Re-run **Deploy to GitHub Pages** in the Actions tab. With a custom domain set, `configure-pages` reports an empty base path, so the build serves from `/` instead of `/howard-stone-craft/`.

