# Step 4 — Sidebar integration contract

Status: Isolated-branch implementation preparation. No production homepage, authentication code, API, or live deployment changed.

## Decision

Do not replace the existing homepage dashboard/authentication implementation yet. The current homepage is a public marketing page with authentication controls injected into `#fs-member-auth` and dashboard cards rendered into `#platform .fs-grid`. The sidebar prototype is a standalone shell. A safe integration needs to adapt the existing render targets rather than transplant the prototype wholesale.

## Existing integration contract

The production integration must preserve these existing elements and behaviours:

| Existing element | Required treatment |
|---|---|
| `#fs-member-auth` | Keep as the existing authentication/action host; retain member login, WhatsApp, welcome, logout and profile action behaviours. |
| `#platform` | Reuse as the dashboard/workspace area only after the current public homepage content is intentionally replaced within the approved presentation scope. |
| `#platform .fs-grid` | Existing Visitor/member card render target; adapt its presentation without changing card definitions or destinations. |
| `#leads-services` | Current member render hides this section; preserve current visibility behaviour unless separately approved. |
| `/api/directory-web-handoff/status` | Keep existing request, credentials, cache behaviour, response interpretation and fallback. |
| `bindProfileLinks()` | Keep original profile modal and secure action handlers; sidebar's first member item must trigger this same handler. |
| `/api/website-member-login/logout` | Keep current POST, credentials, cache behaviour, success/failure handling and website-only logout semantics. |

## Sidebar integration approach

1. Add the sidebar and topbar as a presentation wrapper around the existing dashboard region; do not add a second authentication state store.
2. Render Visitor and Verified Member menu items from the existing card arrays and their exact current URLs.
3. Preserve the existing status endpoint as the single source for whether the Visitor or member navigation is rendered.
4. For the first Verified Member item, reuse the existing profile link element and `bindProfileLinks()` event binding. Do not create a new modal, fetch handler or endpoint.
5. Keep logout in the existing `#fs-member-auth` action host. Do not add another logout control with separate logic.
6. On mobile, drawer open/close is local presentation state only. It must not alter authentication or session state.
7. Do not render fake statistics, demo leads, invented account data, or placeholder production content. Use existing page content and empty states only.

## Explicitly prohibited during this integration

- Changing the Visitor/Verified Member model, memberType allowlist, OTP flow, auth endpoint, session cookies, logout semantics, or WhatsApp/Telegram sessions.
- Changing any menu label, order, URL, query parameter, form, field, validation, posting flow, lead visibility, own-lead exclusion, paid unlock, payment, contact-sharing, or notification behaviour.
- Moving authenticated forms into the homepage, iframes, or a new client-side router.
- Replacing the existing secure profile modal or direct secure-link fetch.
- Merging to `main`, opening a production deployment, or claiming browser tests passed without running them.

## Integration gate

Before editing production-facing files even on the preview branch, the change must be limited to `index.html`, a new isolated dashboard presentation stylesheet/script, and the smallest possible adaptation of `member-auth.js`. The original files must be diffed against `main`; all non-presentation code paths must remain byte-for-byte or behaviourally unchanged. If this cannot be demonstrated, stop and retain the standalone preview.

## Required verification before any merge proposal

- Static checks: exact menu labels/order/routes and no duplicate auth state.
- Browser checks: desktop, tablet and mobile drawer.
- Real test-account checks: Visitor, Verified Member, profile update link, mobile update link, successful and failed logout.
- Regression checks: OTP, post requirement, own-lead exclusion, paid lead unlock, authorized contact display, WhatsApp/Telegram independence.
- Production deployment remains a separate owner-approved step.
