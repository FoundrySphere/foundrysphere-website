# Step 5 — Implementation-ready change plan

Status: Prepared on `ui-redesign/sidebar-dashboard-preview`. This is a controlled plan, not a production implementation. No live files, authentication logic, backend, or deployment changed.

## Change boundary

Candidate files for a future owner-approved implementation:
- `index.html`: add only the dashboard shell containers and the minimum presentation hooks around the existing platform/dashboard section.
- New `dashboard-sidebar.css`: all sidebar, topbar, workspace and responsive styling isolated from the existing homepage styles.
- New `dashboard-sidebar.js`: presentation-only drawer open/close, focus handling and active navigation presentation.
- `member-auth.js`: only the minimum adaptation required to place existing card elements in the sidebar and existing content in the workspace. Keep authentication, eligibility, card definitions, routes, profile modal, logout, API calls and error handling unchanged.

Do not edit the backend repository.

## Proposed DOM ownership

| Region | Owner | Behaviour |
|---|---|---|
| Existing authentication/action host | Existing `member-auth.js` | Keep current login, welcome, profile modal, logout and WhatsApp actions. |
| Sidebar navigation host | Existing menu/card data via minimal adapter | Render only the existing Visitor or member items after current auth resolution. |
| Workspace host | Existing homepage/dashboard content | Preserve current destination navigation; do not invent new dashboard data. |
| Mobile drawer toggle | New presentation-only script | Toggle drawer visibility and accessibility state only; no auth/session effects. |

## Exact menu data source rule

Do not copy or maintain a second menu definition. Use the existing `guestCards` and `memberCards` arrays already declared in `member-auth.js` as the source for labels, icons and URLs. The Verified Member profile action must be represented by the existing profile link and bound by the existing `bindProfileLinks()` function.

## Behavioural invariants

1. The status request remains the existing `/api/directory-web-handoff/status` call with current credentials/cache settings.
2. The current authenticated/memberType eligibility interpretation and Visitor fallback are unchanged.
3. Visitor navigation contains exactly 5 current entries.
4. Verified Member navigation contains the existing profile action first, then the 8 current member services.
5. All current destinations and query strings remain exact.
6. Existing profile modal continues to use `/api/website-member-login/profile-link` and `/api/website-member-login/mobile-link`.
7. Existing website logout remains a POST to `/api/website-member-login/logout`; WhatsApp/Telegram handoff sessions remain independent.
8. No posting form, field, validation, OTP, payment, lead filtering, own-lead exclusion, paid unlock, contact-sharing, notification, or database behaviour changes.
9. Mobile drawer interaction is presentation-only and must not alter navigation destinations or session state.

## Implementation sequence

### Phase A — isolate the layout
- Add the new presentation stylesheet and script.
- Add semantic sidebar, navigation, main and workspace containers.
- Keep existing header auth controls mounted and visible in the new shell.
- Do not move or recreate forms or secure profile controls.

### Phase B — adapt the existing render
- Change only the target container used to display existing menu cards.
- Render existing card data into the sidebar.
- Preserve original links and link targets.
- Keep the profile item as the original secure modal trigger.

### Phase C — responsive behaviour
- Desktop: persistent sidebar and flexible workspace.
- Tablet: compact sidebar without clipping.
- Mobile: accessible slide-in drawer with Escape/close behaviour, focus management and scroll-safe layout.
- No horizontal overflow at 320px viewport width.

### Phase D — verification
- Run static route and label assertions.
- Test Visitor and Verified Member with approved test accounts.
- Test profile actions, successful/failed logout and WhatsApp/Telegram independence.
- Test OTP and existing posting/lead/payment workflows as regression checks only.
- Record screenshots and browser/device details. Do not mark any test passed without actual evidence.

## Stop conditions

Stop and do not merge if:
- Existing card data or routes need to be changed to fit the layout.
- Authentication status or member eligibility must be altered.
- Profile modal or logout logic needs replacement.
- Existing forms or workflows must be moved or embedded.
- A regression test fails or cannot be explained.
- A production-only credential or service is needed.

## Approval boundary

This plan authorizes preparation only. It does not authorize editing `main`, opening a production PR, merging, or deploying. The isolated branch remains the only permitted work area until separate explicit approval.
