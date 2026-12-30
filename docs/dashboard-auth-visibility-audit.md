# Dashboard authentication and visibility audit

Status: Step 3/4 preparation artefact. Read-only audit of `main`; no production code was changed.

## Existing homepage integration points

Source files reviewed:
- `index.html` on `main`
- `member-auth.js` on `main`

The homepage contains the existing `#fs-member-auth` authentication/action container in the top navigation. The platform section is `#platform`, and its card grid is `#platform .fs-grid`. The other services section is `#leads-services`.

The current `member-auth.js` implementation:
1. Fetches `https://app.foundrysphere.com/api/directory-web-handoff/status` with credentials and no-store caching.
2. Reads `authenticated`, `memberType`, and `displayName` from that response.
3. Renders Visitor or member cards into the existing platform grid.
4. Hides the separate `#leads-services` section after dashboard rendering.
5. Shows/hides public registration and login links according to the resolved state.
6. Renders member-only header actions: welcome, My Profile & Settings, Log Out and WhatsApp.
7. On successful website logout, renders the Visitor state. WhatsApp/Telegram handoff state is explicitly not allowed to block website logout.

## Existing eligibility check — record only, do not change

The current front-end check accepts these values when the endpoint also reports authenticated:
`BASIC`, `PREMIUM`, `FREE`, `INDIVIDUAL_BASIC`, `INDIVIDUAL_PREMIUM`, and `VERIFIED_MEMBER`.

This is an observation of existing compatibility logic, not a proposed membership-model change. The approved Visitor / Verified Member model and backend eligibility rules remain authoritative. Do not alter the allowlist, endpoint, or member classification as part of a visual sidebar task. Any required membership-model cleanup must be separately requested and reviewed.

## Profile action — preserve exactly

The existing My Profile & Settings action is generated for the authenticated member state and bound by `bindProfileLinks()`. Its modal provides:
- Update Profile → `/api/website-member-login/profile-link`
- Update Mobile Number → `/api/website-member-login/mobile-link`

Both actions fetch a secure URL with `credentials: "include"`, `cache: "no-store"`, and navigate only after a successful response. Production sidebar integration must retain this existing handler and secure navigation. Do not create replacement endpoints, direct profile links, or a second modal.

## Integration implications

- The current homepage dashboard is a card-based section, not a separate authenticated SPA dashboard.
- The standalone sidebar prototype is not connected to the live auth endpoint and its Visitor / Verified Member switch is only a visual preview control.
- Production integration must use the existing status resolution and existing logout/profile handlers; it must not rely on the preview mode switch.
- Existing destinations and query parameters must remain unchanged.
- The preview's profile placeholder must be replaced by a binding to the existing profile action, not by newly implemented profile functionality.
- No backend, database, OTP, session, posting, lead, payment, contact-sharing, or notification changes are part of this work.

## Current audit outcome

No blocking issue was found that requires changing authentication logic to prepare the presentation design. The integration should be treated as a presentation-layer adaptation around existing controls and destinations. Run the regression checklist before proposing any production integration.
