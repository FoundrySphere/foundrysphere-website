# Dashboard sidebar route map — audited against main branch

Branch: `ui-redesign/sidebar-dashboard-preview`
Purpose: presentation prototype only. This file records the existing navigation destinations; it does not authorize production integration or workflow changes.

## Visitor (5 existing options)

| Order | Existing label | Existing destination |
|---:|---|---|
| 1 | Join Free | `https://app.foundrysphere.com/join-membership-type.html` |
| 2 | Search Directory | `/directory.html` |
| 3 | Post Your Requirements | `https://app.foundrysphere.com/guest-requirement-posting.html` |
| 4 | Latest Leads & Opportunities | `https://app.foundrysphere.com/latest-leads-opportunities-visitor.html` |
| 5 | Contact Us | `https://app.foundrysphere.com/help-centre.html` |

## Verified Member (profile action first, then 8 existing services)

| Order | Existing label | Existing destination / action |
|---:|---|---|
| 1 | My Profile & Settings | Existing `#fs-profile-settings` modal action in `member-auth.js`; retains Update Profile and Update Mobile Number actions. |
| 2 | Post Requirements & Manage | `https://app.foundrysphere.com/member-post-requirement.html` |
| 3 | All Leads & Manage My Leads | `https://app.foundrysphere.com/my-posts-updates.html` |
| 4 | Supplier Leads | `https://app.foundrysphere.com/service-details.html?service=supplier-leads` |
| 5 | Buyer-Seller Matching | `https://app.foundrysphere.com/service-details.html?service=buyer-supplier-matching` |
| 6 | Customer Database | `https://app.foundrysphere.com/service-details.html?service=verified-customer-database` |
| 7 | Export & Intelligence Report | `https://app.foundrysphere.com/service-details.html?service=import-export-market-reports` |
| 8 | Advertisement & Promotion | `https://app.foundrysphere.com/service-details.html?service=verified-supplier-promotion` |
| 9 | Help & Support | `https://app.foundrysphere.com/help-centre.html` |

## Verification performed
- Confirmed every listed HTML destination exists in the corresponding repository's `main` branch.
- Confirmed the Visitor list has exactly 5 options.
- Confirmed the Verified Member list has the existing profile action first, followed by the 8 member services.
- The profile action in the standalone preview is intentionally a non-functional placeholder; production integration must retain the original secure modal implementation from `member-auth.js`.
- Existing authentication detection, member eligibility, logout, OTP, form fields, posting rules, lead filtering, payments, contact sharing and APIs are outside this change.

## Important
This route map is an audit artefact, not a production code change. Do not merge or deploy without explicit owner approval.
