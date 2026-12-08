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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- This app is front-end only: a single static portfolio page. Keep it that way — no `src/server.ts`, no `src/start.ts`, no hooks, no server functions, no database, and no UI component library. Add backend or extra tooling only if the user explicitly asks for it.
- Project screenshots are imported directly from `src/assets` (the owner's choice), so the images travel with the code instead of pointing at CDN asset JSON files.

## Page organization

- The owner's request for project detail pages extends the original single-page scope; keep every page front-end only.
- Keep route registration in `src/routes`, page composition in `src/pages`, reusable presentation in `src/components`, and portfolio content in `src/data` so content and layout stay separate without replacing the existing router.
- Remount the motion wrapper per project slug so scroll reveals initialize when navigating between project pages.
