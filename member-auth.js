(function(){ "use strict";
const root=document.getElementById("fs-member-auth");if(!root)return;
const API="https://foundrysphere-backend.onrender.com",LOGIN=API+"/website-member-login.html",WA="https://wa.me/919822539394?text=Hi";
const platformCards=document.querySelector("#platform .fs-grid"),visitorCards=platformCards?platformCards.innerHTML:"";
function visitor(){const join=document.getElementById("fs-visitor-join"),login=document.getElementById("fs-visitor-login");if(join)join.style.display="";if(login)login.style.display="";if(platformCards)platformCards.innerHTML=visitorCards;root.innerHTML='<a class="fs-btn fs-btn-orange" href="'+LOGIN+'">Member Login</a><a class="fs-btn fs-btn-green" href="'+WA+'" target="_blank" rel="noopener">Say “Hi” on WhatsApp ↗</a>';}
function member(name){const join=document.getElementById("fs-visitor-join"),login=document.getElementById("fs-visitor-login");if(join)join.style.display="none";if(login)login.style.display="none";
const safe=String(name||"Verified Member").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const cards=[
["🔎","Search Leads","Explore India and international business leads, foundries, casting buyers and suppliers.","/search-directory.html","Search Leads & Directory ↗"],
["📨","Post Requirements","Submit buying, selling and business requirements as a Verified Member.","/member-post-requirement.html","Post Your Requirement ↗"],
["🔔","My Leads & Notifications","Review received leads, purchased leads, lead offers, order status and notifications.","/notifications-dashboard.html","Open My Leads & Notifications ↗"],
["👤","My Profile","Manage your Company or Individual profile using the secure member account workflow.","#fs-profile-management","Open Secure Profile Management ↗"],
["💬","Contact & Help","Get member support, answers to FAQs and assistance with FoundrySphere services.","/help-centre.html","Contact & Help ↗"]
];
if(platformCards)platformCards.innerHTML=cards.map(c=>'<article class="fs-card"><div class="fs-icon">'+c[0]+'</div><h3>'+c[1]+'</h3><p>'+c[2]+'</p><a href="'+c[3]+'"'+(c[3].startsWith("#")?' id="'+c[3].slice(1)+'"':'')+'>'+c[4]+'</a></article>').join("");
root.innerHTML='<span style="display:inline-flex;align-items:center;gap:8px;background:#eaf5ef;border:1px solid #c9e6d7;color:#145b43;padding:10px 14px;border-radius:999px;font-weight:800;font-size:14px">👋 Welcome, '+safe+'</span><button id="fs-member-logout" type="button" class="fs-btn" style="background:#fff;border:1px solid #d3dde8;color:#18314f">Log Out</button><a class="fs-btn fs-btn-green" href="'+WA+'" target="_blank" rel="noopener">WhatsApp ↗</a>';
const button=document.getElementById("fs-member-logout");button.addEventListener("click",async()=>{button.disabled=true;button.textContent="Logging out…";try{await fetch(API+"/api/website-member-login/logout",{method:"POST",credentials:"include",cache:"no-store"});}finally{visitor();}});
const profile=document.getElementById("fs-profile-management");if(profile)profile.addEventListener("click",async e=>{e.preventDefault();profile.textContent="Opening secure profile…";try{const r=await fetch(API+"/api/website-member-login/profile-link",{credentials:"include",cache:"no-store"}),d=await r.json().catch(()=>({}));if(!r.ok||!d.success)throw new Error(d.message||"Unable to open secure profile.");window.location.href=d.url;}catch(err){profile.textContent=err.message;}});
}
fetch(API+"/api/directory-web-handoff/status",{credentials:"include",cache:"no-store"}).then(async response=>{const data=await response.json().catch(()=>({}));if(response.ok&&data.authenticated&&["BASIC","PREMIUM","INDIVIDUAL_BASIC","INDIVIDUAL_PREMIUM","JOB_SEEKER","JOB_SEEKER_PREMIUM","VERIFIED_MEMBER","MEMBER","COMPANY","INDIVIDUAL"].includes(String(data.memberType||"").toUpperCase()))member(data.displayName||"Verified Member");else visitor();}).catch(visitor);
})();