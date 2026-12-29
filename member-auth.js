(function(){ "use strict";
const root=document.getElementById("fs-member-auth");if(!root)return;
const API="https://app.foundrysphere.com",APP="https://app.foundrysphere.com",LOGIN=APP+"/website-member-login.html",WA="https://wa.me/919822539394?text=Hi";
const platformCards=document.querySelector("#platform .fs-grid");
const platformHeading=document.querySelector("#platform .fs-heading h2"),platformIntro=document.querySelector("#platform .fs-heading p");
const serviceGrid=document.querySelector("#leads-services .fs-services");
const serviceHeading=document.querySelector("#leads-services .fs-heading h2"),serviceIntro=document.querySelector("#leads-services .fs-heading p");
const guestCards=[
["🆓","Join Free","Register as a Company / Business or Individual Member and verify your mobile number.",APP+"/join-membership-type.html","Join Free ↗"],
["🔎","Search Directory","Search companies, casting buyers, products and services across the FoundrySphere directory.","/directory.html","Search Directory ↗"],
["📝","Post Your Requirements","Submit a buying requirement, business opportunity, event or used-machinery post as a visitor.",APP+"/guest-requirement-posting.html","Post Requirement ↗"],
["📣","Latest Leads & Opportunities","Explore visitor-accessible buying requirements, business opportunities, events and used-machinery leads.",APP+"/latest-leads-opportunities-visitor.html","Latest Leads ↗"],
["💬","Contact Us","Contact FoundrySphere and get support.",APP+"/help-centre.html","Contact Us ↗"]
];
const memberCards=[
["📝","Post Requirements & Manage","Post buying requirements, business opportunities, events or used machinery and manage the posting workflow.",APP+"/member-post-requirement.html","Post Requirements ↗"],
["📋","All Leads & Manage My Leads","View available leads and manage your own posted requirements.",APP+"/my-posts-updates.html","Manage My Leads ↗"],
["🏷️","Supplier Leads","Discover supplier leads relevant to your sourcing requirements.",APP+"/service-details.html?service=supplier-leads","Supplier Leads ↗"],
["🤝","Buyer-Seller Matching","Get matched with relevant buyers and suppliers.",APP+"/service-details.html?service=buyer-supplier-matching","Buyer-Seller Matching ↗"],
["📚","Customer Database","Explore verified India and international customer database services.",APP+"/service-details.html?service=verified-customer-database","Customer Database ↗"],
["📈","Export & Intelligence Report","Request import-export market intelligence and trade reports.",APP+"/service-details.html?service=import-export-market-reports","Explore Reports ↗"],
["⭐","Advertisement & Promotion","Promote your verified company and supplier profile.",APP+"/service-details.html?service=verified-supplier-promotion","Advertisement & Promotion ↗"],
["🛟","Help & Support","Get member assistance, FAQs and FoundrySphere support.",APP+"/help-centre.html","Help & Support ↗"]
];
const otherServiceCards=[
["📚","Customer Database","Explore verified India and international customer database services.",APP+"/service-details.html?service=verified-customer-database","Explore Database ↗"],
["📈","Export & Intelligence Report","Request import-export market intelligence and trade reports.",APP+"/service-details.html?service=import-export-market-reports","Explore Reports ↗"],
["🏷️","Supplier Leads","Discover relevant suppliers for your sourcing requirements.",APP+"/service-details.html?service=supplier-leads","Explore Supplier Leads ↗"],
["🤝","Buyer-Seller Matching","Get matched with relevant buyers and suppliers.",APP+"/service-details.html?service=buyer-supplier-matching","Explore Matching ↗"],
["⭐","Advertisement & Promotion","Promote your verified company and supplier profile.",APP+"/service-details.html?service=verified-supplier-promotion","Explore Promotion ↗"]
];
function escapeHtml(v){return String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
function renderPlatform(cards){if(!platformCards)return;platformCards.innerHTML=cards.map(c=>'<article class="fs-card"><div class="fs-icon">'+c[0]+'</div><h3>'+c[1]+'</h3><p>'+c[2]+'</p><a href="'+c[3]+'"'+(c[3]==="#fs-profile-settings"?' class="fs-profile-settings-link"':'')+'>'+c[4]+'</a></article>').join("");}
function renderServiceDashboard(){if(!serviceGrid)return;serviceGrid.innerHTML=otherServiceCards.map(c=>'<div class="fs-service"><span class="fs-icon">'+c[0]+'</span><div><h3>'+c[1]+'</h3><p>'+c[2]+'</p><a href="'+c[3]+'">'+c[4]+'</a></div></div>').join("");}

function setStateHeadings(isMember){if(platformHeading)platformHeading.textContent="FoundrySphere Dashboard";if(platformIntro)platformIntro.textContent=isMember?"Your member dashboard: update your profile, post requirements, explore leads, use other services and get support.":"Join free, search the directory, post requirements, explore latest leads and contact support.";if(serviceHeading)serviceHeading.textContent="Other Services";if(serviceIntro)serviceIntro.textContent="Customer Database, Export & Intelligence Report, Supplier Leads, Buyer-Seller Matching, and Advertisement & Promotion are available here."}
function setPublicAuthCtasVisible(visible){
 const authLink=/^(join free|join us|join free on website|start website registration|member login|login to member dashboard)$/i;
 document.querySelectorAll('a[href*="join-membership-type.html"],a[href*="website-member-login.html"],a').forEach(link=>{
  const label=String(link.textContent||"").replace(/[↗→]/g,"").trim().replace(/\\s+/g," ");
  if(!link.matches('a[href*="join-membership-type.html"],a[href*="website-member-login.html"]')&&!authLink.test(label))return;
  link.hidden=!visible;
  link.style.display=visible?"":"none";
  if(visible){link.removeAttribute("aria-hidden");}else{link.setAttribute("aria-hidden","true");}
  const card=link.closest(".fs-card");
  if(card&&/join free|start website registration|member login/i.test(card.textContent||""))card.hidden=!visible;
 });
}
function bindProfileLinks(){
 document.querySelectorAll(".fs-profile-settings-link").forEach(link=>{
  if(link.dataset.profileBound==="1")return;
  link.dataset.profileBound="1";
  link.addEventListener("click",e=>{
   e.preventDefault();
   const overlay=document.createElement("div");
   overlay.setAttribute("role","dialog");overlay.setAttribute("aria-modal","true");overlay.setAttribute("aria-label","My Profile & Settings");
   overlay.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(7,26,53,.58);display:flex;align-items:center;justify-content:center;padding:18px";
   const panel=document.createElement("section");
   panel.style.cssText="width:min(440px,100%);background:#fff;border:1px solid #e1e8f2;border-radius:18px;padding:24px;box-shadow:0 20px 60px rgba(7,26,53,.22);color:#172943";
   panel.innerHTML='<h2 style="margin:0 0 8px;font-size:22px">My Profile &amp; Settings</h2><p style="color:#60728a;margin:0 0 18px">Choose one option to continue.</p><div style="display:grid;gap:10px"><button type="button" data-profile-update class="fs-btn fs-btn-green" style="width:100%;justify-content:center">Update Profile</button><button type="button" data-mobile-update class="fs-btn fs-btn-outline" style="width:100%;justify-content:center">Update Mobile Number</button><button type="button" data-close style="width:100%;justify-content:center;background:#f3f6fb;color:#30425c;border:1px solid #dfe6ef">Close</button></div><p data-status role="status" style="margin:12px 0 0;color:#60728a;font-size:13px"></p>';
   const close=()=>overlay.remove();
   overlay.addEventListener("click",e=>{if(e.target===overlay)close();});
   panel.querySelector("[data-close]").onclick=close;
   async function openLink(path,button){
    const status=panel.querySelector("[data-status]"),original=button.textContent;
    button.disabled=true;button.textContent="Opening securely…";status.textContent="";
    try{
     const response=await fetch(API+path,{credentials:"include",cache:"no-store"});
     const data=await response.json().catch(()=>({}));
     if(!response.ok||!data.success||!data.url)throw new Error(data.message||"Unable to open this secure page.");
     window.location.href=new URL(data.url,API).href;
    }catch(error){status.textContent=error.message;button.disabled=false;button.textContent=original;}
   }
   panel.querySelector("[data-profile-update]").onclick=e=>openLink("/api/website-member-login/profile-link",e.currentTarget);
   panel.querySelector("[data-mobile-update]").onclick=e=>openLink("/api/website-member-login/mobile-link",e.currentTarget);
   overlay.appendChild(panel);document.body.appendChild(overlay);
  });
 });
}
function renderDashboard(isMember,name){const cards=isMember?memberCards:guestCards;setStateHeadings(isMember);renderPlatform(cards);
if(serviceGrid){serviceGrid.hidden=true;serviceGrid.setAttribute("aria-hidden","true");}
const serviceSection=document.getElementById("leads-services");if(serviceSection){serviceSection.hidden=true;serviceSection.setAttribute("aria-hidden","true");}
const safe=escapeHtml(name||"Verified Member");
setPublicAuthCtasVisible(!isMember);
root.innerHTML=isMember?'<span style="display:inline-flex;align-items:center;gap:8px;background:#eaf5ef;border:1px solid #c9e6d7;color:#145b43;padding:10px 14px;border-radius:999px;font-weight:800;font-size:14px">👋 Welcome, '+safe+'</span><a class="fs-btn fs-btn-outline fs-profile-settings-link" href="#fs-profile-settings">My Profile &amp; Settings</a><button id="fs-member-logout" type="button" class="fs-btn" style="background:#fff;border:1px solid #d3dde8;color:#18314f">Log Out</button><a class="fs-btn fs-btn-green" href="'+WA+'" target="_blank" rel="noopener">WhatsApp ↗</a>':'<a class="fs-btn fs-btn-orange" href="'+LOGIN+'">Member Login</a><a class="fs-btn fs-btn-green" href="'+WA+'" target="_blank" rel="noopener">Say “Hi” on WhatsApp ↗</a>';
if(isMember){const button=document.getElementById("fs-member-logout");button.addEventListener("click",async()=>{button.disabled=true;button.textContent="Logging out…";try{const response=await fetch(API+"/api/website-member-login/logout",{method:"POST",credentials:"include",cache:"no-store",headers:{"Accept":"application/json"}});const result=await response.json().catch(()=>({}));if(!response.ok||result.success!==true)throw new Error(result.message||"Logout could not be completed. Please try again.");const statusResponse=await fetch(API+"/api/directory-web-handoff/status",{credentials:"include",cache:"no-store",headers:{"Accept":"application/json"}});const status=await statusResponse.json().catch(()=>({}));if(statusResponse.ok&&status.authenticated)throw new Error("A previous FoundrySphere session is still active. Please refresh and contact support if this continues.");renderDashboard(false,"");}catch(error){button.disabled=false;button.textContent="Log Out";window.alert(error.message||"Unable to log out. Please try again.");}});bindProfileLinks();}}
fetch(API+"/api/directory-web-handoff/status",{credentials:"include",cache:"no-store"}).then(async response=>{const data=await response.json().catch(()=>({}));const type=String(data.memberType||"").toUpperCase();const eligible=response.ok&&data.authenticated&&["BASIC","PREMIUM","FREE","INDIVIDUAL_BASIC","INDIVIDUAL_PREMIUM","VERIFIED_MEMBER"].includes(type);renderDashboard(eligible,data.displayName||"Verified Member");}).catch(()=>renderDashboard(false,""));
})();