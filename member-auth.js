(function(){ "use strict";
const root=document.getElementById("fs-member-auth");
if(!root)return;
const API="https://foundrysphere-backend.onrender.com";
const LOGIN=API+"/website-member-login.html";
const WA="https://wa.me/919822539394?text=Hi";
const platformCards=document.querySelector("#platform .fs-grid");
const visitorCards=platformCards?platformCards.innerHTML:"";
function visitor(){const join=document.getElementById("fs-visitor-join");const login=document.getElementById("fs-visitor-login");if(join)join.style.display="";if(login)login.style.display="";if(platformCards)platformCards.innerHTML=visitorCards;root.innerHTML='<a class="fs-btn fs-btn-orange" href="'+LOGIN+'">Member Login</a><a class="fs-btn fs-btn-green" href="'+WA+'" target="_blank" rel="noopener">Say “Hi” on WhatsApp ↗</a>';}
function member(name){const join=document.getElementById("fs-visitor-join");const login=document.getElementById("fs-visitor-login");if(join)join.style.display="none";if(login)login.style.display="none";root.innerHTML='<span style="display:inline-flex;align-items:center;gap:8px;background:#eaf5ef;border:1px solid #c9e6d7;color:#145b43;padding:10px 14px;border-radius:999px;font-weight:800;font-size:14px">👋 Welcome, Verified Member</span><a class="fs-btn fs-btn-green" href="'+API+'/website-member-dashboard.html">Open Verified Member Dashboard ↗</a>';window.location.replace(API+"/website-member-dashboard.html");}
fetch(API+"/api/directory-web-handoff/status",{credentials:"include",cache:"no-store"}).then(async response=>{const data=await response.json().catch(()=>({}));if(response.ok&&data.authenticated&&["BASIC","PREMIUM","INDIVIDUAL_BASIC","INDIVIDUAL_PREMIUM","JOB_SEEKER","JOB_SEEKER_PREMIUM"].includes(String(data.memberType||"").toUpperCase()))member(data.displayName||"Verified Member");else visitor();}).catch(visitor);
})();