const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");

test("member dashboard opens the independent website posting workflow", () => {
  const auth = read("member-auth.js");
  assert.match(auth, /website-service-menu\.html\?type=post&role=member&channel=website/);
  assert.doesNotMatch(auth, /APP\+"\/member-post-requirement\.html"/);
});

test("every embedded app page is explicitly marked as website-origin", () => {
  const sidebar = read("dashboard-sidebar.js");
  assert.match(sidebar, /url\.hostname\.toLowerCase\(\)==="app\.foundrysphere\.com"/);
  assert.match(sidebar, /url\.searchParams\.set\("channel","website"\)/);
});
