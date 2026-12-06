(function(){ "use strict";
const root=document.getElementById("fs-member-auth");
if(!root)return;
const API="https://foundrysphere-backend.onrender.com";
const LOGIN=API+"/website-member-login.html";
const WA="https://wa.me/919822539394?text=Hi";
const platformCards=document.querySelector("#platform .fs-grid");
const visitorCards=platformCards?platformCards.innerHTML:"";
function visitor(){const join=document.getElementById("fs-visitor-join");const login=document.getElementById("fs-visitor-login");if(join)join.style.display="";if(login)login.style.display="";if(platformCards)platformCards.innerHTML=visitorCards;root.innerHTML='<a class="fs-btn fs-btn-orange" href="'+LOGIN+'">Member Login</a><a class="fs-btn fs-btn-green" href="'+WA+'" target="_blank" rel="noopener">Say “Hi” on WhatsApp ↗</a>';}
function member(name){
const join=document.getElementById("fs-visitor-join"),login=document.getElementById("fs-visitor-login");
if(join)join.style.display="none";if(login)login.style.display="none";
const safe=String(name||"Verified Member").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const menus=[
["01","🔎","Search Leads","Explore India and international buyer and supplier leads.","/search-directory.html","Explore Leads ↗"],
["02","📨","Post Requirements","Submit buying, selling and business requirements.","/member-post-requirement.html","Post Requirement ↗"],
["03","🔔","My Leads & Notifications","View received leads, offers, purchased leads and notifications.","/notifications-dashboard.html","Open Notifications ↗"],
["04","🤝","Leads & Services","Explore lead matching and FoundrySphere member services.","/service-details.html","Explore Services ↗"],
["05","📋","Manage My Posts","View, edit and manage your submitted posts.","/manage-my-posts.html","Manage Posts ↗"],
["06","👤","My Profile","Manage your verified company or individual profile securely.","#fs-profile-management","Open My Profile ↗"],
["07","⚙️","Account Settings","Access secure profile and account settings.","#fs-account-settings","Account Settings ↗"],
["08","💳","Payments & Orders","Review lead offers, payment and order status.","/notifications-dashboard.html#leadOrders","View Orders ↗"],
["09","💬","Help & Support","Get help, FAQs and FoundrySphere member support.","/help-centre.html","Get Support ↗"]
];
if(platformCards)platformCards.innerHTML=menus.map(m=>'<article class="fs-card"><div class="fs-icon">'+m[1]+'</div><span class="fs-card-number">'+m[0]+' · VERIFIED MEMBER</span><h3>'+m[2]+'</h3><p>'+m[3]+'</p><a href="'+m[4]+'"'+(m[4].startsWith("#")?' id="'+m[4].slice(1)+'"':'')+'>'+m[5]+'</a></article>').join("");
root.innerHTML='<span style="display:inline-flex;align-items:center;gap:8px;background:#eaf5ef;border:1px solid #c9e6d7;color:#145b43;padding:10px 14px;border-radius:999px;font-weight:800;font-size:14px">👋 Welcome, '+safe+'</span><button id="fs-member-logout" type="button" class="fs-btn" style="background:#fff;border:1px solid #d3dde8;color:#18314f">Log Out</button><a class="fs-btn fs-btn-green" href="'+WA+'" target="_blank" rel="noopener">WhatsApp ↗</a>';
const button=document.getElementById("fs-member-logout");button.addEventListener("click",async()=>{button.disabled=true;button.textContent="Logging out…";try{await fetch(API+"/api/website-member-login/logout",{method:"POST",credentials:"include",cache:"no-store"});}finally{visitor();}});
async function openProfile(e){e.preventDefault();const link=e.currentTarget;link.textContent="Opening secure account…";try{const r=await fetch(API+"/api/website-member-login/profile-link",{credentials:"include",cache:"no-store"});const d=await r.json().catch(()=>({}));if(!r.ok||!d.success)throw new Error(d.message||"Unable to open secure profile.");window.location.href=d.url;}catch(err){link.textContent=err.message;}}
const profile=document.getElementById("fs-profile-management"),settings=document.getElementById("fs-account-settings");if(profile)profile.addEventListener("click",openProfile);if(settings)settings.addEventListener("click",openProfile);
}
fetch(API+"/api/directory-web-handoff/status",{credentials:"include",cache:"no-store"}).then(async response=>{const data=await response.json().catch(()=>({}));if(response.ok&&data.authenticated&&["BASIC","PREMIUM","INDIVIDUAL_BASIC","INDIVIDUAL_PREMIUM","JOB_SEEKER","JOB_SEEKER_PREMIUM","VERIFIED_MEMBER","MEMBER","COMPANY","INDIVIDUAL"].includes(String(data.memberType||"").toUpperCase()))member(data.displayName||"Verified Member");else visitor();}).catch(visitor);
})();