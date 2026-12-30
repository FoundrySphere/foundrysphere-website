# Dashboard sidebar regression checklist

Status: Preparation checklist for `ui-redesign/sidebar-dashboard-preview`. These checks are not evidence of live production testing.

## A. Navigation content and order

### Visitor
- [ ] Exactly 5 navigation options appear, in the approved order:
  1. Join Free
  2. Search Directory
  3. Post Your Requirements
  4. Latest Leads & Opportunities
  5. Contact Us
- [ ] Each option retains its audited destination and existing access behaviour.
- [ ] No Verified Member-only options appear.

### Verified Member
- [ ] My Profile & Settings is first.
- [ ] The 8 existing services follow in the approved order:
  1. Post Requirements & Manage
  2. All Leads & Manage My Leads
  3. Supplier Leads
  4. Buyer-Seller Matching
  5. Customer Database
  6. Export & Intelligence Report
  7. Advertisement & Promotion
  8. Help & Support
- [ ] All existing hrefs and service query parameters are unchanged.
- [ ] No Visitor-only Join Free option appears in the member sidebar.

## B. Authentication and visibility

- [ ] Unauthenticated / Visitor status shows only the Visitor navigation.
- [ ] Authenticated Verified Member status shows only the Verified Member navigation.
- [ ] A failed or unavailable status request falls back to Visitor, matching current behaviour.
- [ ] Production navigation uses the existing status endpoint and eligibility logic; preview mode controls are not used in production.
- [ ] Public registration/login CTA visibility remains unchanged outside the dashboard shell.

## C. Profile and logout — critical regression checks

- [ ] My Profile & Settings opens the original existing modal.
- [ ] Update Profile continues through `/api/website-member-login/profile-link`.
- [ ] Update Mobile Number continues through `/api/website-member-login/mobile-link`.
- [ ] Secure URL fetches retain credentials and no-store behaviour.
- [ ] Successful website logout returns the website UI to Visitor state.
- [ ] Failed website logout keeps the member state and shows the existing error feedback.
- [ ] Website logout does not clear or depend on WhatsApp/Telegram handoff sessions.

## D. Destination and workflow safety

- [ ] Every menu item opens the exact existing route.
- [ ] Existing query parameters remain unchanged.
- [ ] No forms are embedded, recreated, or proxied in the dashboard shell.
- [ ] Posting, OTP, validation, payment, lead filtering, own-lead exclusion, paid unlock, and contact-sharing behaviour are untouched.
- [ ] Existing page back-navigation and session behaviour remain unchanged.

## E. Responsive and accessibility checks

- [ ] Desktop: sidebar and workspace fit without horizontal overflow.
- [ ] Tablet: sidebar remains usable and workspace content does not clip.
- [ ] Mobile: drawer opens and closes; content remains readable at narrow widths.
- [ ] Drawer button exposes the correct expanded state.
- [ ] Navigation can be operated with keyboard only.
- [ ] Focus indicators are visible.
- [ ] Active navigation state is visually distinct and conveyed accessibly.
- [ ] Menu labels wrap without truncation or overlap.
- [ ] Reduced-motion preference is respected if animated drawer transitions are retained.

## F. Preview-only static checks

- [ ] Visitor / Verified Member preview switch is clearly marked as preview-only.
- [ ] Preview contains no live API calls, member data, payment actions, or form submissions.
- [ ] Profile action remains a non-functional placeholder in the standalone preview.
- [ ] Prototype links match the audited route map.

## Test evidence status

Only static source inspection and route-map comparison have been performed so far. Browser-level responsive, keyboard, real authentication, profile, logout, and destination tests remain pending until an approved integration environment is available. Do not describe these as passed or tested.
