(function(){ "use strict";
const root=document.getElementById("fs-member-auth");if(!root)return;
const API="https://foundrysphere-backend.onrender.com",APP="https://app.foundrysphere.com",LOGIN=API+"/website-member-login.html",WA="https://wa.me/919822539394?text=Hi";
const platformCards=document.querySelector("#platform .fs-grid");
const platformHeading=document.querySelector("#platform .fs-heading h2"),platformIntro=document.querySelector("#platform .fs-heading p");
const serviceGrid=document.querySelector("#leads-services .fs-services");
const serviceHeading=document.querySelector("#leads-services .fs-heading h2"),serviceIntro=document.querySelector("#leads-services .fs-heading p");
const guestCards=[
["🆓","Join FoundrySphere – Free","Create your company or individual profile and complete verification.",APP+"/join-membership-type.html","Join Free ↗"],
["📝","Post Your Requirements","Post Products / Services, Business Opportunities, Events or Used Machinery (Buy / Sell). Join free first if you have not registered.",APP+"/member-post-requirement.html","Post Requirement ↗"],
["📣","Latest Leads & Opportunities","Explore published buying requirements, business opportunities, events and used machinery leads.",APP+"/latest-leads-opportunities-visitor.html","Explore Leads ↗"],
["🗂️","Other Services","Access Customer Database and Export & Intelligence Reports.", "#leads-services","View Services ↗"],
["💬","Help & Support","Find answers and contact FoundrySphere support.",APP+"/help-centre.html","Get Help ↗"]
];
const memberCards=[
["👤","Update Profile","Update your registered company or individual profile and contact details.","#fs-profile-management","Update Profile ↗"],
["📝","Post Your Requirements","Post Products / Services, Business Opportunities, Events or Used Machinery (Buy / Sell).",APP+"/member-post-requirement.html","Post Requirement ↗"],
["📣","Latest Leads & Opportunities","Explore available business leads, requirements, events and used machinery opportunities.",APP+"/my-posts-updates.html","Explore Leads ↗"],
["🗂️","Other Services","Access Customer Database and Export & Intelligence Reports.","#leads-services","View Services ↗"],
["🛟","Help & Support","Get member assistance, FAQs and support.",APP+"/help-centre.html","Get Help ↗"]
];
const otherServiceCards=[
["📚","Customer Database","Explore verified India and international customer database services.",APP+"/service-details.html?service=verified-customer-database","Explore Database ↗"],
["🌐","Export & Intelligence Reports","Request import-export market intelligence and trade reports.",APP+"/service-details.html?service=import-export-market-reports","Explore Reports ↗"]
];
function escapeHtml(v){return String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
function renderPlatform(cards){if(!platformCards)return;platformCards.innerHTML=cards.map(c=>'<article class="fs-card"><div class="fs-icon">'+c[0]+'</div><h3>'+c[1]+'</h3><p>'+c[2]+'</p><a href="'+c[3]+'"'+(c[3]==="#fs-profile-management"?' class="fs-profile-link"':'')+'>'+c[4]+'</a></article>').join("");}
function renderServiceDashboard(){if(!serviceGrid)return;serviceGrid.innerHTML=otherServiceCards.map(c=>'<div class="fs-service"><span class="fs-icon">'+c[0]+'</span><div><h3>'+c[1]+'</h3><p>'+c[2]+'</p><a href="'+c[3]+'">'+c[4]+'</a></div></div>').join("");}

function setStateHeadings(isMember){if(platformHeading)platformHeading.textContent="FoundrySphere Dashboard";if(platformIntro)platformIntro.textContent=isMember?"Your member dashboard: update your profile, post requirements, explore leads, use other services and get support.":"Join free, post a requirement, explore latest leads, access other services or get support.";if(serviceHeading)serviceHeading.textContent="Other Services";if(serviceIntro)serviceIntro.textContent="Customer Database and Export & Intelligence Reports are available here.";}
function setPublicAuthCtasVisible(visible){
 document.querySelectorAll('a[href*="join-membership-type.html"],a[href*="website-member-login.html"]').forEach(link=>{
  link.style.display=visible?"":"none";
  if(visible)link.removeAttribute("aria-hidden");else link.setAttribute("aria-hidden","true");
 });
}
function bindProfileLinks(){document.querySelectorAll(".fs-profile-link").forEach(profile=>{if(profile.dataset.profileBound==="1")return;profile.dataset.profileBound="1";profile.addEventListener("click",async e=>{e.preventDefault();const original=profile.textContent;profile.textContent="Opening secure profile…";try{const r=await fetch(API+"/api/website-member-login/profile-link",{credentials:"include",cache:"no-store"}),d=await r.json().catch(()=>({}));if(!r.ok||!d.success||!d.url)throw new Error(d.message||"Unable to open secure profile.");window.location.href=d.url;}catch(err){profile.textContent=err.message;setTimeout(()=>{profile.textContent=original;},3500);}});});}
function renderDashboard(isMember,name){const cards=isMember?memberCards:guestCards;setStateHeadings(isMember);renderPlatform(cards);renderServiceDashboard();
const safe=escapeHtml(name||"Verified Member");
setPublicAuthCtasVisible(!isMember);
root.innerHTML=isMember?'<span style="display:inline-flex;align-items:center;gap:8px;background:#eaf5ef;border:1px solid #c9e6d7;color:#145b43;padding:10px 14px;border-radius:999px;font-weight:800;font-size:14px">👋 Welcome, '+safe+'</span><a class="fs-btn fs-btn-outline fs-profile-link" href="#fs-profile-management">Update Profile</a><button id="fs-member-logout" type="button" class="fs-btn" style="background:#fff;border:1px solid #d3dde8;color:#18314f">Log Out</button><a class="fs-btn fs-btn-green" href="'+WA+'" target="_blank" rel="noopener">WhatsApp ↗</a>':'<a class="fs-btn fs-btn-orange" href="'+LOGIN+'">Member Login</a><a class="fs-btn fs-btn-green" href="'+WA+'" target="_blank" rel="noopener">Say “Hi” on WhatsApp ↗</a>';
if(isMember){const button=document.getElementById("fs-member-logout");button.addEventListener("click",async()=>{button.disabled=true;button.textContent="Logging out…";try{await fetch(API+"/api/website-member-login/logout",{method:"POST",credentials:"include",cache:"no-store"});}finally{renderDashboard(false,"");}});bindProfileLinks();}}
fetch(API+"/api/directory-web-handoff/status",{credentials:"include",cache:"no-store"}).then(async response=>{const data=await response.json().catch(()=>({}));const type=String(data.memberType||"").toUpperCase();const eligible=response.ok&&data.authenticated&&["BASIC","PREMIUM","INDIVIDUAL_BASIC","INDIVIDUAL_PREMIUM","JOB_SEEKER","JOB_SEEKER_PREMIUM","VERIFIED_MEMBER","MEMBER","COMPANY","INDIVIDUAL"].includes(type);renderDashboard(eligible,data.displayName||"Verified Member");}).catch(()=>renderDashboard(false,""));
})();