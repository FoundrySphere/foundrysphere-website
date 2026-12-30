(function(){
"use strict";
const section=document.getElementById("platform");
if(!section)return;
const grid=section.querySelector(".fs-grid");
const heading=section.querySelector(".fs-heading");
if(!grid||!heading)return;
function makeShell(){
 const cards=Array.from(grid.querySelectorAll(".fs-card"));
 if(!cards.length)return;
 const previous=section.querySelector(".fs-dashboard-shell");
 if(previous)previous.remove();
 grid.hidden=false;grid.removeAttribute("aria-hidden");
 const member=cards.some(card=>/Post Requirements & Manage/.test(card.textContent||""));
 const shell=document.createElement("div");
 shell.className="fs-dashboard-shell";
 shell.innerHTML='<div class="fs-dashboard-mobilebar"><strong>FoundrySphere Dashboard</strong><button type="button" class="fs-dashboard-toggle" aria-expanded="false">☰ Menu</button></div><aside class="fs-dashboard-sidebar" aria-label="Dashboard navigation"><div class="fs-dashboard-brand"><strong>FoundrySphere</strong><span>CONNECT · SOURCE · GROW</span></div><nav class="fs-dashboard-nav"></nav></aside><main class="fs-dashboard-workspace" aria-live="polite"><h2>Welcome to FoundrySphere</h2><p>Your dashboard brings the approved platform services together. Select an item from the navigation to continue to its existing page.</p><div class="fs-dashboard-welcome"><strong>One connected foundry network</strong><p>Use the menu to search the directory, post requirements, review opportunities and access member services. Existing account verification and service permissions continue to apply.</p></div></main>';
 const nav=shell.querySelector(".fs-dashboard-nav");
 if(member){
  const profile=document.querySelector("#fs-member-auth .fs-profile-settings-link");
  if(profile){profile.classList.add("fs-dashboard-profile");profile.innerHTML='<span class="fs-dashboard-icon">👤</span><span>My Profile &amp; Settings</span>';nav.appendChild(profile);}
 }
 cards.forEach(card=>{
  const source=card.querySelector("a[href]");
  if(!source)return;
  const link=document.createElement("a");
  link.href=source.href;
  const icon=card.querySelector(".fs-icon")?.textContent||"•";
  const label=(card.querySelector("h3")?.textContent||source.textContent).trim();
  const iconNode=document.createElement("span");iconNode.className="fs-dashboard-icon";iconNode.textContent=icon;
  const labelNode=document.createElement("span");labelNode.textContent=label;
  link.append(iconNode,labelNode);nav.appendChild(link);
 });
 heading.insertAdjacentElement("afterend",shell);
 grid.hidden=true;grid.setAttribute("aria-hidden","true");
 const toggle=shell.querySelector(".fs-dashboard-toggle");
 toggle.addEventListener("click",()=>{
  const open=shell.classList.toggle("fs-dashboard-open");
  toggle.setAttribute("aria-expanded",String(open));
  toggle.textContent=open?"✕ Close":"☰ Menu";
 });
 nav.addEventListener("click",event=>{
  const link=event.target.closest("a");
  if(link&&window.matchMedia("(max-width:760px)").matches){
   shell.classList.remove("fs-dashboard-open");
   toggle.setAttribute("aria-expanded","false");
   toggle.textContent="☰ Menu";
  }
 });
}
const observer=new MutationObserver(()=>{
 if(grid.querySelector(".fs-card"))makeShell();
});
observer.observe(grid,{childList:true});
})();