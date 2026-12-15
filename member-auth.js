(function(){ "use strict";
const root=document.getElementById("fs-member-auth");if(!root)return;
const API="https://foundrysphere-backend.onrender.com",LOGIN=API+"/website-member-login.html",WA="https://wa.me/919822539394?text=Hi";
const platformCards=document.querySelector("#platform .fs-grid");
const heading=document.querySelector("#platform .fs-heading h2"),intro=document.querySelector("#platform .fs-heading p");
const originalHeading=heading?heading.textContent:"Access the platform services";
const originalIntro=intro?intro.textContent:"Explore services without login.";
const serviceLinks=Array.from(document.querySelectorAll("#leads-services .fs-service a")).map(anchor=>({anchor,original:anchor.cloneNode(true),wrapper:null}));
function showVisitorServiceCtas(){serviceLinks.forEach(record=>{const anchor=record.anchor;if(record.wrapper&&record.wrapper.isConnected)return;const wrap=document.createElement("div");wrap.className="fs-service-visitor-ctas";wrap.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px";const join=document.createElement("a");join.className="fs-btn fs-btn-orange";join.href=API+"/join-membership-type.html?source=leads-services";join.textContent="Join Free";const login=document.createElement("a");login.className="fs-btn fs-btn-outline";login.href=LOGIN;login.textContent="Member Login";wrap.append(join,login);anchor.replaceWith(wrap);record.wrapper=wrap;});}
function restoreMemberServiceCtas(){serviceLinks.forEach(record=>{const wrap=record.wrapper;if(wrap&&wrap.parentElement){wrap.replaceWith(record.original.cloneNode(true));record.wrapper=null;}});}
const guestCards=[
["🆓","Join FoundrySphere Free","Register your company or individual profile and begin the verification process.",API+"/join-membership-type.html","Join Free ↗"],
["🔎","Quick Search","Search foundries, casting buyers, suppliers, products and industrial services.","/search-directory.html","Quick Search ↗"],
["📝","Quick Post Your Requirement","Submit a buying, selling or business requirement through the visitor flow.","/guest-requirement-posting.html","Post Your Requirement ↗"],
["📣","Latest Leads & Opportunity","Explore latest business leads, opportunities, events and used machinery.","/latest-leads-opportunities-visitor.html","Explore Latest Leads ↗"],
["💬","Help & Support","Find answers and contact FoundrySphere support.","/help-centre.html","Help & Support ↗"]
];
const memberCards=[
["📝","Post Req. & Manage","Post and manage buying, selling, business and machinery requirements.","/my-posts-updates.html","Post Req. & Manage ↗"],
["📊","All Leads & My Leads","Explore available leads and manage your own lead activity.","/buyer-leads.html","All Leads & My Leads ↗"],
["🏭","Supplier Leads","Discover verified suppliers for your sourcing needs.",API+"/service-details.html?service=supplier-leads","Supplier Leads ↗"],
["📚","Customer Database","Explore India and global verified customer database services.",API+"/service-details.html?service=verified-customer-database","Customer Database ↗"],
["🤝","Buyer-Supplier Match","Submit and manage targeted buyer-supplier matching requests.","/buyer-supplier-matching.html","Buyer-Supplier Match ↗"],
["🌐","Import-Export Market Reports","Request import-export market intelligence and trade reports.",API+"/service-details.html?service=import-export-market-reports","Import-Export Reports ↗"],
["⭐","Supplier Promotion","Request verified supplier promotion to relevant buyers.",API+"/service-details.html?service=verified-supplier-promotion","Supplier Promotion ↗"],
["👤","Profile & Settings","Manage your company or individual profile and account details.","#fs-profile-management","Profile & Settings ↗"],
["🛟","Help & Support","Get member assistance, FAQs and support.", "/help-centre.html","Help & Support ↗"]
];
function renderCards(cards){if(!platformCards)return;platformCards.innerHTML=cards.map(c=>'<article class="fs-card"><div class="fs-icon">'+c[0]+'</div><h3>'+c[1]+'</h3><p>'+c[2]+'</p><a href="'+c[3]+'"'+(c[3].startsWith("#")?' id="'+c[3].slice(1)+'"':'')+'>'+c[4]+'</a></article>').join("");}
function setHeading(title,description){if(heading)heading.textContent=title;if(intro)intro.textContent=description;}
function visitor(){restoreMemberServiceCtas();setHeading("Guest Dashboard","Choose a FoundrySphere service to continue. You can join free, search, post a requirement or explore recent opportunities.");renderCards(guestCards);showVisitorServiceCtas();root.innerHTML='<a class="fs-btn fs-btn-orange" href="'+LOGIN+'">Member Login</a><a class="fs-btn fs-btn-green" href="'+WA+'" target="_blank" rel="noopener">Say “Hi” on WhatsApp ↗</a>';}
function member(name){restoreMemberServiceCtas();setHeading("Verified Member Dashboard","Welcome to FoundrySphere. Access your nine member menu options below using your website account.");renderCards(memberCards);
const safe=String(name||"Verified Member").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
root.innerHTML='<span style="display:inline-flex;align-items:center;gap:8px;background:#eaf5ef;border:1px solid #c9e6d7;color:#145b43;padding:10px 14px;border-radius:999px;font-weight:800;font-size:14px">👋 Welcome, '+safe+'</span><a class="fs-btn fs-btn-outline" href="#platform">Menu ↓</a><button id="fs-member-logout" type="button" class="fs-btn" style="background:#fff;border:1px solid #d3dde8;color:#18314f">Log Out</button><a class="fs-btn fs-btn-green" href="'+WA+'" target="_blank" rel="noopener">WhatsApp ↗</a>';
const button=document.getElementById("fs-member-logout");button.addEventListener("click",async()=>{button.disabled=true;button.textContent="Logging out…";try{await fetch(API+"/api/website-member-login/logout",{method:"POST",credentials:"include",cache:"no-store"});}finally{visitor();}});
const profile=document.getElementById("fs-profile-management");if(profile)profile.addEventListener("click",async e=>{e.preventDefault();profile.textContent="Opening secure profile…";try{const r=await fetch(API+"/api/website-member-login/profile-link",{credentials:"include",cache:"no-store"}),d=await r.json().catch(()=>({}));if(!r.ok||!d.success)throw new Error(d.message||"Unable to open secure profile.");window.location.href=d.url;}catch(err){profile.textContent=err.message;}});
}
fetch(API+"/api/directory-web-handoff/status",{credentials:"include",cache:"no-store"}).then(async response=>{const data=await response.json().catch(()=>({}));const type=String(data.memberType||"").toUpperCase();const eligible=response.ok&&data.authenticated&&["BASIC","PREMIUM","INDIVIDUAL_BASIC","INDIVIDUAL_PREMIUM","JOB_SEEKER","JOB_SEEKER_PREMIUM","VERIFIED_MEMBER","MEMBER","COMPANY","INDIVIDUAL"].includes(type);if(eligible)member(data.displayName||"Verified Member");else visitor();}).catch(visitor);
})();