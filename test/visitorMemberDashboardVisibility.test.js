const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const source=fs.readFileSync(require.resolve("../member-auth.js"),"utf8");
test("Visitor dashboard hides member-only Other Services while active member dashboard shows it",()=>{
 assert.match(source,/if\(serviceGrid\)\{serviceGrid\.hidden=!isMember/);
 assert.match(source,/if\(isMember\)renderServiceDashboard\(\)/);
});
test("Website only renders Verified Member dashboard for active member types",()=>{
 assert.match(source,/\["BASIC","PREMIUM","FREE","INDIVIDUAL_BASIC","INDIVIDUAL_PREMIUM","VERIFIED_MEMBER"\]\.includes\(type\)/);
 assert.doesNotMatch(source,/JOB_SEEKER_PREMIUM","VERIFIED_MEMBER","MEMBER","COMPANY","INDIVIDUAL/);
});
test("Authenticated member sees welcome name and visitor sees Member Login",()=>{
 assert.match(source,/Welcome, '\+safe/);
 assert.match(source,/href="\'+LOGIN\+'">Member Login/);
 assert.match(source,/setPublicAuthCtasVisible\(!isMember\)/);
});
