<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Portfolio content loads from public Sheets CSV through `src/data/portfolio.ts` and TanStack Query with a 60-second cache; `portfolio-local.ts` is the offline fallback and case-study/translation supplement. Use `PortfolioProvider` for all live content, never mutable global exports. Why: one consistent dataset refreshes on SPA hosts without server routes.
- Shared interface translations live in `src/data/i18n.ts`; selected by the optional `lang` search param and `LangProvider`. All project links preserve language. Why: content edits stay separate from layouts and language links also work on static hosts.
- Fonts and media are plain files under `public/fonts` and `public/work`, not CDN asset pointers. Why: the owner will also host the site on other servers, where Lovable asset URLs do not resolve.
- The page is one right-to-left horizontal row (`src/components/site/scroll.tsx`); scroll-linked effects subscribe through `useScrollFrame`, not window scroll. Why: the window itself never scrolls.
- A project opens as an overlay driven by the `project` search param on `/`. Why: every project needs a shareable link without leaving the page.
- Dark is the default theme; `.dark` on `<html>` is removed by an inline head script when the visitor saved light. Why: avoids a colour flash on load.
