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
- Keep direction-aware navbar visibility in a tested browser-safe scroll helper, with menu and keyboard-focus overrides; this prevents jitter while preserving the homepage entrance conditions.
- Render selected factual emphasis semantically before hydration and let parent text reveals animate it; this preserves approved copy without a competing motion system.
- Use semantic theme tokens in the global stylesheet and existing shadcn controls; this keeps the brand appearance and accessible interaction states consistent.
- Keep lead intake in a schema-validated public server function with service-only private storage; require the supplied privacy policy before enabling collection to avoid false delivery or consent promises.
- Keep approved content and local media references in browser-safe modules and compose the homepage from focused sections; this preserves source fidelity and reuse of the contact form.

- Render supplied privacy markdown with a safe GFM renderer, omitting internal HTML comments and keeping draft terms visibly unconfirmed; this prevents invented legal commitments.
- Overlay browser-safe delivery hub interactions on the supplied map bitmap and reuse selected delivery locations in the existing form; this avoids map-service tracking and divergent city flows.
- Deliver the homepage scroll film as balanced responsive public sprite sheets, retaining compressed blobs but decoding only the current sheet and its neighbors as explicitly closed ImageBitmaps; use capped-DPR Canvas interpolation and time-based easing to bound GPU memory and preserve smooth scrubbing.
- Gate the full-viewport homepage loader on asset preparation and a paced displayed percentage, with bounded failure recovery; this prevents cache-speed flashes while keeping navigation covered until reveal.
- Keep the farm gallery as a homepage-only scroll-driven Coverflow with an unpinned swipe track on mobile and a static reduced-motion fallback; this preserves the cinematic flow without trapping touch scrolling.
- Motion: shared typography/image reveal lives in src/components/motion/motion-system.tsx, mounted once in root after the router confirms rendered content, with route-scoped GSAP cleanup and resize-safe SplitText; exclude cinematic intro and gallery chapter titles to prevent hydration conflicts and preserve independent scroll controllers.
- Keep the About film in an isolated component, stylesheet and public sprite assets with bounded bitmap decoding and manual video fallback; this preserves the frozen homepage and avoids competing scroll controllers.
- Keep the Products fullscreen scroll film and weight-class data isolated from existing films, using aspect-preserving cover rendering, frame-synchronized weight highlights and a locally scoped heading reveal with separate mobile labels; this avoids regressions in the frozen intro and competing motion controllers.
- Keep the Distribution cold-storage film in its own fullscreen cover-rendered component and public sprite set, with bounded bitmap decoding, shared heading reveal and manual reduced-motion playback; this preserves the existing map and frozen films.
- Serve runtime media and fonts from content-hashed files in public/media, using a checksummed local manifest and explicit film-sheet ordering; this preserves original bytes and removes host-specific asset proxy dependencies.
- Target Vercel through the existing Nitro adapter, retaining the Lovable preview override; this keeps SSR, server functions and deep links on the existing TanStack stack.
