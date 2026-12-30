# FoundrySphere Dashboard UI Redesign — Step 1 Specification

Status: Preparation only. Not deployed. No existing workflow or production code changed.

## Objective
Introduce an international B2B SaaS-style dashboard presentation using a persistent left navigation sidebar, a top utility header, and a right-side content workspace. This is a presentation-layer redesign only.

## Visual direction
- Brand palette: FoundrySphere navy, industrial blue, orange accent, white/light neutral workspace.
- Use the existing approved FoundrySphere logo and existing brand assets; do not redraw or replace the logo.
- Desktop: fixed/collapsible left sidebar; top utility header; responsive content workspace.
- Tablet/mobile: sidebar becomes an accessible slide-in navigation drawer; content remains readable without horizontal overflow.
- Consistent typography, spacing, active navigation state, focus states, and accessible labels.
- Avoid invented dashboard statistics or sample leads in production UI. Display only existing real data or existing empty states.

## Existing Visitor navigation (preserve labels, destinations and access)
1. Join Free
2. Search Directory
3. Post Your Requirements
4. Latest Leads & Opportunities
5. Contact Us

## Existing Verified Member navigation (preserve labels, destinations and access)
1. Post Requirements & Manage
2. All Leads & Manage My Leads
3. Supplier Leads
4. Buyer-Seller Matching
5. Customer Database
6. Export & Intelligence Report
7. Advertisement & Promotion
8. Help & Support

The existing My Profile & Settings action must appear first for Verified Members, followed by the 8 existing member services. Preserve its current eligibility/priority rules and the original secure modal with Update Profile and Update Mobile Number actions. The standalone prototype uses a clearly documented non-functional placeholder for this secure action.

## Navigation and content behaviour
- Keep every existing href, route, query parameter, API call, form action, and auth guard unchanged.
- The sidebar is a navigation presentation of existing destinations, not a new workflow.
- Do not embed or proxy authenticated forms in iframes, and do not replace existing route transitions with new client-side routing unless separately approved.
- The right workspace may show the selected existing page/content only where this can be done without changing authentication, submission, validation, payment, or back-navigation behaviour.
- Keep visitor and verified-member navigation sets separate and use the existing membership detection.

## Explicitly out of scope
- Backend, database, schema, migrations, API contracts, authentication/OTP, member eligibility, posting, lead visibility, paid unlock, payment, contact sharing, notification, and logout/session logic.
- Adding/removing/renaming menu items, submenu items, forms, fields, or links.
- Changing business rules, copy that defines policy, or data displayed by existing workflows.
- Production deployment.

## Implementation sequence
1. Audit current public platform section and backend page destinations.
2. Prepare visual shell and sidebar prototype on this isolated branch.
3. Compare Visitor and Verified Member navigation against the existing implementation.
4. Test all existing links, auth visibility, responsive layout, and regression tests.
5. Request owner approval before merge or deployment.

## Safety checks before any code changes
- Capture the current main-branch baseline.
- Work only on `ui-redesign/sidebar-dashboard-preview`.
- Limit changes to presentation files.
- Review diffs to confirm no route, href, API, form, field, or business-logic changes.
- Never merge or deploy without explicit owner approval.
\n\n## Audited route map\nSee `docs/dashboard-sidebar-route-map.md` for the exact existing destinations and repository existence checks.\n