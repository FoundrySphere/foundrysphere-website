import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../design-preview/dashboard-shell.html", import.meta.url), "utf8");
const routeMap = readFileSync(new URL("../docs/dashboard-sidebar-route-map.md", import.meta.url), "utf8");

const visitorLabels = [
  "Join Free",
  "Search Directory",
  "Post Your Requirements",
  "Latest Leads & Opportunities",
  "Contact Us",
];
const memberLabels = [
  "My Profile & Settings",
  "Post Requirements & Manage",
  "All Leads & Manage My Leads",
  "Supplier Leads",
  "Buyer-Seller Matching",
  "Customer Database",
  "Export & Intelligence Report",
  "Advertisement & Promotion",
  "Help & Support",
];

function extractArray(name) {
  const start = html.indexOf(`const ${name}=[`);
  assert.notEqual(start, -1, `Missing ${name} navigation array`);
  const end = html.indexOf("\n];", start);
  assert.notEqual(end, -1, `Could not find end of ${name} navigation array`);
  return html.slice(start, end + 3);
}

const visitor = extractArray("visitor");
const member = extractArray("member");

assert.equal((visitor.match(/\n \[/g) || []).length, 5, "Visitor must have exactly 5 items");
assert.equal((member.match(/\n \[/g) || []).length, 9, "Member must have profile plus 8 services");

for (const label of visitorLabels) assert.ok(visitor.includes(`"${label}"`), `Missing Visitor item: ${label}`);
for (const label of memberLabels) assert.ok(member.includes(`"${label}"`), `Missing Member item: ${label}`);

assert.ok(member.indexOf('"My Profile & Settings"') < member.indexOf('"Post Requirements & Manage"'), "Profile action must be first");
assert.ok(member.includes('["◎","My Profile & Settings",null]'), "Profile must remain a preview placeholder");
assert.ok(html.includes("@media(max-width:680px)"), "Mobile drawer breakpoint is missing");
assert.ok(html.includes('aria-expanded="false"'), "Drawer expanded state is missing");
assert.ok(html.includes("classList.toggle(\"open\")"), "Drawer toggle handler is missing");
assert.ok(html.includes("Preview placeholder only"), "Profile placeholder warning is missing");
assert.ok(html.includes("UI PREVIEW ONLY"), "Preview-only label is missing");
assert.ok(!html.includes("fetch("), "Standalone preview must not call live APIs");

for (const label of [...visitorLabels, ...memberLabels]) {
  assert.ok(routeMap.includes(label), `Route map is missing: ${label}`);
}

console.log("Dashboard preview static checks passed: 5 Visitor items, 9 Verified Member items, profile first, responsive drawer, preview-only safety.");
