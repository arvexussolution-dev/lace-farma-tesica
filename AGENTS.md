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
- Keep lead intake in a schema-validated public server function with service-only private storage; require the supplied privacy policy before enabling collection to avoid false delivery or consent promises.
- Keep approved content and media pointers in a browser-safe module and compose the homepage from focused sections; this preserves source fidelity and reuse of the contact form.

- Render supplied privacy markdown with a safe GFM renderer, omitting internal HTML comments and keeping draft terms visibly unconfirmed; this prevents invented legal commitments.
- Overlay browser-safe delivery hub interactions on the supplied map bitmap and reuse selected delivery locations in the existing form; this avoids map-service tracking and divergent city flows.
- Deliver the homepage scroll film as native-resolution desktop and lightweight mobile CDN sprite sheets rendered through one DPR-mapped Canvas with high-quality interpolation and a reduced-motion poster fallback; this preserves source detail and smooth scrubbing without shipping hundreds of repository files.
- Gate the full-viewport homepage loader on asset preparation and a paced displayed percentage, with bounded failure recovery; this prevents cache-speed flashes while keeping navigation covered until reveal.
