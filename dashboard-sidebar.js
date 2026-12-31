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
 shell.innerHTML='<div class="fs-dashboard-mobilebar"><strong>FoundrySphere Dashboard</strong><button type="button" class="fs-dashboard-toggle" aria-expanded="false">☰ Menu</button></div><aside class="fs-dashboard-sidebar" aria-label="Dashboard navigation"><div class="fs-dashboard-brand"><strong>FoundrySphere</strong><span>CONNECT · SOURCE · GROW</span></div><nav class="fs-dashboard-nav"></nav></aside><main class="fs-dashboard-workspace" aria-live="polite"><div class="fs-dashboard-workspace-empty"><h2>Welcome to FoundrySphere</h2><p>Select a service from the menu. The selected page will open here without leaving this browser tab.</p><div class="fs-dashboard-welcome"><strong>One connected foundry network</strong><p>Your existing account verification, service permissions and workflows continue to apply.</p></div></div><iframe class="fs-dashboard-frame" hidden title="FoundrySphere dashboard content" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="payment"></iframe></main>';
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
 const frame=shell.querySelector(".fs-dashboard-frame");
 const empty=shell.querySelector(".fs-dashboard-workspace-empty");
 frame.addEventListener("load",()=>{
  try{
   const target=frame.contentWindow;
   if(target)target.postMessage({type:"FS_DASHBOARD_REQUEST_HEIGHT"},"https://app.foundrysphere.com");
  }catch(_){}
 });
 window.addEventListener("message",event=>{
  if(event.origin!=="https://app.foundrysphere.com"||event.source!==frame.contentWindow)return;
  const data=event.data||{};
  if(data.type!=="FS_DASHBOARD_CONTENT_HEIGHT")return;
  const height=Number(data.height);
  if(!Number.isFinite(height)||height<300||height>20000)return;
  frame.style.height=height+"px";
  frame.style.minHeight=height+"px";
  frame.style.flexBasis=height+"px";
 });

 function allowedDashboardUrl(value){
  try{
   const url=new URL(value,window.location.href);
   const host=url.hostname.toLowerCase();
   if(url.protocol!=="https:"||!(host==="foundrysphere.com"||host.endsWith(".foundrysphere.com")))return null;
   return url;
  }catch(_){return null;}
 }
 function showPage(value,writeHistory){
  const url=allowedDashboardUrl(value);if(!url)return;
  // sessionStorage is origin-scoped: the public website and app subdomain do not share it.
  // Explicitly mark every app iframe navigation as website-origin so app pages never
  // fall back to WhatsApp menus, messages, or return links.
  if(url.hostname.toLowerCase()==="app.foundrysphere.com")url.searchParams.set("channel","website");
  frame.src=url.href;frame.hidden=false;empty.hidden=true;
  nav.querySelectorAll("a").forEach(item=>item.classList.toggle("is-active",item.href===url.href));
  if(writeHistory){
   const route="#dashboard="+encodeURIComponent(url.href);
   if(window.location.hash!==route)window.history.pushState({dashboardUrl:url.href},"",route);
  }
 }
 function restoreFromLocation(){
  const match=window.location.hash.match(/^#dashboard=(.+)$/);
  if(!match)return;
  try{showPage(decodeURIComponent(match[1]),false);}catch(_){}
 }
 nav.addEventListener("click",event=>{
  const link=event.target.closest("a");
  if(!link)return;
  if(link.classList.contains("fs-profile-settings-link"))return;
  event.preventDefault();
  showPage(link.href,true);
  if(window.matchMedia("(max-width:760px)").matches){
   shell.classList.remove("fs-dashboard-open");
   toggle.setAttribute("aria-expanded","false");
   toggle.textContent="☰ Menu";
  }
 });
 window.addEventListener("popstate",()=>{
  if(!shell.isConnected)return;
  const match=window.location.hash.match(/^#dashboard=(.+)$/);
  if(match){try{showPage(decodeURIComponent(match[1]),false);}catch(_){}}
  else{frame.removeAttribute("src");frame.hidden=true;empty.hidden=false;nav.querySelectorAll("a").forEach(item=>item.classList.remove("is-active"));}
 });
 restoreFromLocation();
}
const observer=new MutationObserver(()=>{
 if(grid.querySelector(".fs-card"))makeShell();
});
observer.observe(grid,{childList:true});
})();