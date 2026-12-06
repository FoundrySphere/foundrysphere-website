(function(){ "use strict";
const root=document.getElementById("fs-member-auth");
if(!root)return;
const API="https://foundrysphere-backend.onrender.com";
const LOGIN=API+"/website-member-login.html";
const WA="https://wa.me/919822539394?text=Hi";
function visitor(){root.innerHTML='<a class="fs-btn fs-btn-orange" href="'+LOGIN+'">Member Login</a><a class="fs-btn fs-btn-green" href="'+WA+'" target="_blank" rel="noopener">Say “Hi” on WhatsApp ↗</a>';}
function member(name){const safe=String(name||"Verified Member").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));root.innerHTML='<span style="display:inline-flex;align-items:center;gap:8px;background:#eaf5ef;border:1px solid #c9e6d7;color:#145b43;padding:10px 14px;border-radius:999px;font-weight:800;font-size:14px">👋 Welcome, '+safe+'</span><button id="fs-member-logout" type="button" class="fs-btn" style="background:#fff;border:1px solid #d3dde8;color:#18314f">Log Out</button><a class="fs-btn fs-btn-green" href="'+WA+'" target="_blank" rel="noopener">WhatsApp ↗</a>';const button=document.getElementById("fs-member-logout");button.addEventListener("click",async()=>{button.disabled=true;button.textContent="Logging out…";try{await fetch(API+"/api/website-member-login/logout",{method:"POST",credentials:"include",cache:"no-store"});}finally{visitor();}});}
fetch(API+"/api/directory-web-handoff/status",{credentials:"include",cache:"no-store"}).then(async response=>{const data=await response.json().catch(()=>({}));if(response.ok&&data.authenticated&&["BASIC","PREMIUM","INDIVIDUAL_BASIC","INDIVIDUAL_PREMIUM","JOB_SEEKER","JOB_SEEKER_PREMIUM"].includes(String(data.memberType||"").toUpperCase()))member(data.displayName||"Verified Member");else visitor();}).catch(visitor);
})();