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

## Project architecture
- Keep shared site navigation and footer in focused components rendered around the root Outlet; leaf routes own content and metadata so all public pages remain independently addressable.
- Define navigation destinations once in a browser-safe site module; reuse them in desktop navigation, mobile navigation and footer to prevent divergent links.
- Use semantic theme tokens in the global stylesheet and existing shadcn controls; this keeps the brand appearance and accessible interaction states consistent.
- Keep phase-one pages informational and omit message submission until real contact details and a separately approved sending flow are available; this avoids false delivery promises.
