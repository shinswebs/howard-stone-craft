<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Hosting
- The site is also deployed to GitHub Pages as static files (`.github/workflows/deploy-pages.yml`, build flags in `vite.config.ts`). Why: the owner hosts it there for free. Keep it static-hostable: no server functions or server routes, images as files in `src/assets` (not `.asset.json` CDN pointers, whose URLs only resolve on Lovable hosting), and build root-relative URLs from `import.meta.env.BASE_URL`.
