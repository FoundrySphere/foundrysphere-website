(function(){ "use strict";
const root=document.getElementById("fs-member-auth");if(!root)return;
const API="https://foundrysphere-backend.onrender.com",APP="https://app.foundrysphere.com",LOGIN=API+"/website-member-login.html",WA="https://wa.me/919822539394?text=Hi";
const platformCards=document.querySelector("#platform .fs-grid");
const platformHeading=document.querySelector("#platform .fs-heading h2"),platformIntro=document.querySelector("#platform .fs-heading p");
const serviceGrid=document.querySelector("#leads-services .fs-services");
const serviceHeading=document.querySelector("#leads-services .fs-heading h2"),serviceIntro=document.querySelector("#leads-services .fs-heading p");
const guestCards=[
["🆓","Join FoundrySphere Free","Register your company or individual profile and begin verification.",APP+"/join-membership-type.html","Join Free ↗"],
["🔎","Search Foundry Suppliers","Search foundries, casting buyers, suppliers, products and industrial services.",APP+"/search-directory.html","Quick Search ↗"],
["📝","Post Your Requirements","Submit a buying, selling or business requirement through the visitor flow.",APP+"/guest-requirement-posting.html","Post Your Requirement ↗"],
["📣","Leads & Opportunities","Explore latest business leads, opportunities, events and used machinery.",APP+"/latest-leads-opportunities-visitor.html","Explore Latest Leads ↗"],
["💬","Help & Support","Find answers and contact FoundrySphere support.",APP+"/help-centre.html","Help & Support ↗"]
];
const memberCards=[
["📝","Post Req. & Manage","Post and manage buying, selling, business and machinery requirements.",APP+"/member-post-requirement.html","Post Req. & Manage ↗"],
["📊","All Leads & My Leads","Explore available leads and manage your own lead activity.",APP+"/my-posts-updates.html","All Leads & My Leads ↗"],
["🏭","Supplier Leads","Discover verified suppliers for your sourcing needs.",APP+"/service-details.html?service=supplier-leads","Supplier Leads ↗"],
["📚","Customer Database","Explore India and global customer database services.",APP+"/service-details.html?service=verified-customer-database","Customer Database ↗"],
["🤝","Buyer-Supplier Match","Submit and manage targeted buyer-supplier matching requests.",APP+"/buyer-supplier-matching.html","Buyer-Supplier Match ↗"],
["🌐","Import-Export Reports","Request import-export market intelligence and trade reports.",APP+"/import-export-market-report.html","Import-Export Reports ↗"],
["⭐","Supplier Promotion","Request verified supplier promotion to relevant buyers.",APP+"/verified-supplier-promotion.html","Supplier Promotion ↗"],
["👤","Profile & Settings","Manage your company or individual profile and account details.","#fs-profile-management","Profile & Settings ↗"],
["🛟","Help & Support","Get member assistance, FAQs and support.",APP+"/help-centre.html","Help & Support ↗"]
];
function escapeHtml(v){return String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
function renderPlatform(cards){if(!platformCards)return;platformCards.innerHTML=cards.map(c=>'<article class="fs-card"><div class="fs-icon">'+c[0]+'</div><h3>'+c[1]+'</h3><p>'+c[2]+'</p><a href="'+c[3]+'"'+(c[3].startsWith("#")?' class="fs-profile-link"':'')+'>'+c[4]+'</a></article>').join("");}
function renderServiceDashboard(cards){if(!serviceGrid)return;serviceGrid.innerHTML=cards.map(c=>'<div class="fs-service"><span class="fs-icon">'+c[0]+'</span><div><h3>'+c[1]+'</h3><p>'+c[2]+'</p><a href="'+c[3]+'"'+(c[3].startsWith("#")?' class="fs-profile-link"':'')+'>'+c[4]+'</a></div></div>').join("");}
function setStateHeadings(isMember){if(platformHeading)platformHeading.textContent=isMember?"Verified Member Dashboard":"Guest Dashboard";if(platformIntro)platformIntro.textContent=isMember?"Access the same nine menu options available in your FoundrySphere Verified Member WhatsApp dashboard.":"Join free, search the directory, post a requirement, explore latest leads or get help.";if(serviceHeading)serviceHeading.textContent=isMember?"Verified Member Menu — 9 Options":"Guest Menu — 5 Options";if(serviceIntro)serviceIntro.textContent=isMember?"Website dashboard options aligned with the finalized FoundrySphere WhatsApp Verified Member menu.":"Website guest options aligned with the finalized FoundrySphere WhatsApp Guest menu.";}
function setPublicAuthCtasVisible(visible){
 document.querySelectorAll('a[href*="join-membership-type.html"],a[href*="website-member-login.html"]').forEach(link=>{
  link.style.display=visible?"":"none";
  if(visible)link.removeAttribute("aria-hidden");else link.setAttribute("aria-hidden","true");
 });
}
function bindProfileLinks(){document.querySelectorAll(".fs-profile-link").forEach(profile=>{if(profile.dataset.profileBound==="1")return;profile.dataset.profileBound="1";profile.addEventListener("click",async e=>{e.preventDefault();const original=profile.textContent;profile.textContent="Opening secure profile…";try{const r=await fetch(API+"/api/website-member-login/profile-link",{credentials:"include",cache:"no-store"}),d=await r.json().catch(()=>({}));if(!r.ok||!d.success||!d.url)throw new Error(d.message||"Unable to open secure profile.");window.location.href=d.url;}catch(err){profile.textContent=err.message;setTimeout(()=>{profile.textContent=original;},3500);}});});}
function renderDashboard(isMember,name){const cards=isMember?memberCards:guestCards;setStateHeadings(isMember);renderPlatform(cards);renderServiceDashboard(cards);
const safe=escapeHtml(name||"Verified Member");
setPublicAuthCtasVisible(!isMember);
root.innerHTML=isMember?'<span style="display:inline-flex;align-items:center;gap:8px;background:#eaf5ef;border:1px solid #c9e6d7;color:#145b43;padding:10px 14px;border-radius:999px;font-weight:800;font-size:14px">👋 Welcome, '+safe+'</span><a class="fs-btn fs-btn-outline" href="#leads-services">Menu ↓</a><button id="fs-member-logout" type="button" class="fs-btn" style="background:#fff;border:1px solid #d3dde8;color:#18314f">Log Out</button><a class="fs-btn fs-btn-green" href="'+WA+'" target="_blank" rel="noopener">WhatsApp ↗</a>':'<a class="fs-btn fs-btn-orange" href="'+LOGIN+'">Member Login</a><a class="fs-btn fs-btn-green" href="'+WA+'" target="_blank" rel="noopener">Say “Hi” on WhatsApp ↗</a>';
if(isMember){const button=document.getElementById("fs-member-logout");button.addEventListener("click",async()=>{button.disabled=true;button.textContent="Logging out…";try{await fetch(API+"/api/website-member-login/logout",{method:"POST",credentials:"include",cache:"no-store"});}finally{renderDashboard(false,"");}});bindProfileLinks();}}
fetch(API+"/api/directory-web-handoff/status",{credentials:"include",cache:"no-store"}).then(async response=>{const data=await response.json().catch(()=>({}));const type=String(data.memberType||"").toUpperCase();const eligible=response.ok&&data.authenticated&&["BASIC","PREMIUM","INDIVIDUAL_BASIC","INDIVIDUAL_PREMIUM","JOB_SEEKER","JOB_SEEKER_PREMIUM","VERIFIED_MEMBER","MEMBER","COMPANY","INDIVIDUAL"].includes(type);renderDashboard(eligible,data.displayName||"Verified Member");}).catch(()=>renderDashboard(false,""));
})();