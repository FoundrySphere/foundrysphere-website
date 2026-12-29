(function(){
"use strict";
var type="company",page=0,hasNext=false,lastSearch=null,premiumTools=false,premiumCompanyContactAccess=false,premiumIndividualContactAccess=false;
function $(id){return document.getElementById(id)}
function esc(v){return String(v||"").replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function params(){return new URLSearchParams(window.location.search)}
async function toolsRequest(path,options){var response=await fetch("https://app.foundrysphere.com/api/saved-searches-web"+path,Object.assign({headers:{"Accept":"application/json","Content-Type":"application/json"}},options||{},{credentials:"include"}));var data=await response.json().catch(function(){return {success:false,message:"Unable to complete this action."}});if(!response.ok||data.success===false)throw Error(data.message||"Unable to complete this action.");return data}
async function loadPremiumTools(){try{var sessionResponse=await fetch("https://app.foundrysphere.com/api/directory-web-handoff/status",{headers:{"Accept":"application/json"},cache:"no-store",credentials:"include"});var session=await sessionResponse.json().catch(function(){return {}});var memberType=String(session.memberType||"").toUpperCase();var isPremium=memberType==="PREMIUM"||memberType==="INDIVIDUAL_PREMIUM";var isAuthorized=String(session.organizationRole||"").toUpperCase()==="AUTHORIZED_USER";var permissions=Array.isArray(session.menuPermissions)?session.menuPermissions:[];if(!sessionResponse.ok||!isPremium||(isAuthorized&&!permissions.includes("*")&&!permissions.includes("saved_tools"))){premiumTools=false;return}await toolsRequest("/status");premiumTools=true;["saveSearchBtn"].forEach(function(id){$(id).classList.remove("hidden")})}catch(e){premiumTools=false}}
async function loadPremiumCompanyContactAccess(){try{var r=await fetch("https://app.foundrysphere.com/api/directory-web-handoff/status",{headers:{"Accept":"application/json"},cache:"no-store",credentials:"include"});var d=await r.json().catch(function(){return {}});premiumCompanyContactAccess=!!(r.ok&&["PREMIUM","INDIVIDUAL_PREMIUM"].includes(String(d.memberType||"").toUpperCase()));premiumIndividualContactAccess=!!(r.ok&&String(d.memberType||"").toUpperCase()==="INDIVIDUAL_PREMIUM")}catch(e){premiumCompanyContactAccess=false;premiumIndividualContactAccess=false}}
function safeContactWebsite(value){var raw=String(value||"").trim();if(!raw)return "";if(!raw.toLowerCase().startsWith("https://")&&!raw.toLowerCase().startsWith("http://"))raw="https://"+raw;try{var u=new URL(raw);return u.protocol==="https:"||u.protocol==="http:"?u.href:""}catch(e){return ""}}
function showFeatureNotice(message,isError){var el=$("savedFeatureNotice");el.textContent=message;el.classList.remove("hidden");el.style.color=isError?"#a12d2d":""}
function filtersFromSearch(search){return {type:search.type,q:search.q,category:search.category||"",subcategory:search.subcategory||"",country:search.country||"",state:search.state||"",city:search.city||""}}
async function saveCurrentSearch(){if(!premiumTools||!lastSearch)return;var name=window.prompt("Name this Saved Search:",lastSearch.q);if(name===null)return;name=name.trim();if(!name){showFeatureNotice("Please enter a name for this Saved Search.",true);return}try{await toolsRequest("/saved-searches",{method:"POST",body:JSON.stringify(Object.assign(filtersFromSearch(lastSearch),{name:name}))});var saveBtn=$("saveSearchBtn");if(saveBtn){saveBtn.textContent="✓ Search Saved";saveBtn.classList.add("is-saved");}showFeatureNotice("✓ Saved Search saved successfully.");}catch(e){showFeatureNotice(e.message,true)}}
function openSavedPanel(title,message){$("savedItemsTitle").textContent=title;$("savedItemsMessage").textContent=message||"";$("savedItemsList").innerHTML="";$("resultsPanel").classList.add("hidden");$("savedItemsPanel").classList.remove("hidden")}
async function showSavedSearches(){try{var d=await toolsRequest("/saved-searches");openSavedPanel("My Saved Searches",d.items.length+" saved search(es). Select Run to reuse the exact saved filters, or Delete to remove one.");if(!d.items.length){$("savedItemsList").textContent="No saved searches yet. Run a Search Directory search, then select Save Search.";return}d.items.forEach(function(item){var card=document.createElement("article");card.className="saved-item";var h=document.createElement("h3");h.textContent=item.name||"Saved Search";var summary=document.createElement("p");summary.className="muted";var f=item.search_filters||{};summary.textContent=[f.query||f.q,f.category,f.subcategory,f.city,f.state,f.country].filter(Boolean).join(" · ");var actions=document.createElement("div");actions.className="result-actions";var run=document.createElement("button");run.className="btn primary";run.textContent="Run Search";run.addEventListener("click",function(){var s={type:f.searchType||f.type||"company",q:f.query||f.q||"",category:f.category||"",subcategory:f.subcategory||"",country:f.country||"",state:f.state||"",city:f.city||""};if(!s.q){showFeatureNotice("This saved search has no keyword. Delete it and save the search again.",true);return}window.location.href=buildSearchUrl(s,0)});var del=document.createElement("button");del.className="btn";del.textContent="Delete";del.addEventListener("click",async function(){if(!window.confirm("Delete Saved Search “"+(item.name||"Saved Search")+"”?"))return;try{await toolsRequest("/saved-searches/"+encodeURIComponent(item.id),{method:"DELETE"});await showSavedSearches()}catch(e){$("savedItemsMessage").textContent=e.message}});actions.appendChild(run);actions.appendChild(del);card.appendChild(h);card.appendChild(summary);card.appendChild(actions);$("savedItemsList").appendChild(card)})}catch(e){showFeatureNotice(e.message,true)}}
async function showShortlistedCompanies(){try{var d=await toolsRequest("/shortlisted-companies");openSavedPanel("My Shortlisted Companies",d.items.length+" shortlisted company(ies). Remove any company you no longer need.");if(!d.items.length){$("savedItemsList").textContent="No shortlisted companies yet. Use Shortlist Company on a Search Directory result.";return}d.items.forEach(function(item){var card=document.createElement("article");card.className="saved-item";var h=document.createElement("h3");h.textContent=item.company_name||"Company";var summary=document.createElement("p");summary.className="muted";summary.textContent=[item.member_code,[item.city,item.state_province].filter(Boolean).join(", ")].filter(Boolean).join(" · ");var actions=document.createElement("div");actions.className="result-actions";var view=document.createElement("button");view.className="btn primary";view.textContent="View in Directory";view.addEventListener("click",function(){if(item.source==="master"){window.location.href="/directory-company-details.html?"+new URLSearchParams({id:String(item.id),source:"master"}).toString();return}var s={type:"company",q:item.company_name||item.member_code,category:"",subcategory:"",country:"",state:item.state_province||"",city:item.city||""};window.location.href=buildSearchUrl(s,0)});var remove=document.createElement("button");remove.className="btn";remove.textContent="Remove";remove.addEventListener("click",async function(){if(!window.confirm("Remove "+(item.company_name||"this company")+" from your shortlist?"))return;try{await toolsRequest("/shortlisted-companies/"+encodeURIComponent(item.id)+"?source="+encodeURIComponent(item.source||"member"),{method:"DELETE"});await showShortlistedCompanies()}catch(e){$("savedItemsMessage").textContent=e.message}});actions.appendChild(view);actions.appendChild(remove);card.appendChild(h);card.appendChild(summary);card.appendChild(actions);$("savedItemsList").appendChild(card)})}catch(e){showFeatureNotice(e.message,true)}}
async function shortlistResult(x,button){if(!premiumTools)return;if(button&&button.dataset.saved==="true")return; if(button)button.disabled=true;try{await toolsRequest("/shortlisted-companies",{method:"POST",body:JSON.stringify({companyId:String(x.id||""),source:String(x.source||"member")})});if(button){button.dataset.saved="true";button.textContent="✓ Shortlisted";button.classList.add("is-saved");}showFeatureNotice((x.companyName||"Company")+" added to My Shortlisted Companies.");}catch(e){showFeatureNotice(e.message,true);if(button)button.disabled=false}}
async function api(url){var r=await fetch("https://app.foundrysphere.com"+url,{headers:{"Accept":"application/json"},credentials:"include"});var d=await r.json();if(!r.ok||d.success===false)throw Error(d.message||"Could not load data. Please try again.");return d}
function setType(value){type=value==="product"?"product":"company";document.querySelectorAll(".choice").forEach(function(b){var active=b.dataset.type===type;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active))});$("qLabel").textContent=type==="company"?"Company Name":"Product / Service Keyword";$("q").placeholder=type==="company"?"Enter company name (e.g. ABC Foundry)":"Enter product/service keyword (e.g. Foundry Resin)"}
document.querySelectorAll(".choice").forEach(function(b){b.addEventListener("click",function(){setType(b.dataset.type);$("q").value="";$("q").focus()})});
async function loadCountries(){var sel=$("country");try{var d=await api("/api/register/locations/countries");var list=d.countries||[];sel.innerHTML="";list.forEach(function(x){var o=document.createElement("option");o.value=x.name;o.textContent=x.name;o.dataset.code=x.isoCode;sel.appendChild(o)});var india=Array.from(sel.options).find(function(o){return o.value.toLowerCase()==="india"});if(india)sel.value=india.value}catch(e){console.error("Country list unavailable",e)}await loadStates()}
async function loadStates(){var c=$("country").options[$("country").selectedIndex],s=$("state"),city=$("city");s.innerHTML='<option value="">All States</option>';city.innerHTML='<option value="">All Cities</option>';if(!c)return;try{var d=await api("/api/register/locations/states?countryCode="+encodeURIComponent(c.dataset.code||"IN"));(d.states||[]).forEach(function(x){var o=document.createElement("option");o.value=x.name;o.textContent=x.name;o.dataset.code=x.isoCode;s.appendChild(o)})}catch(e){console.error("State list unavailable",e)}}
async function loadCities(){var s=$("state"),o=s.options[s.selectedIndex],c=$("country").options[$("country").selectedIndex],city=$("city");city.innerHTML='<option value="">All Cities</option>';if(!s.value||!o||!c)return;try{var d=await api("/api/register/locations/cities?countryCode="+encodeURIComponent(c.dataset.code||"IN")+"&stateCode="+encodeURIComponent(o.dataset.code||""));(d.cities||[]).forEach(function(x){var n=document.createElement("option");n.value=x.name;n.textContent=x.name;city.appendChild(n)})}catch(e){console.error("City list unavailable",e)}}
$("country").addEventListener("change",async function(){await loadStates()});$("state").addEventListener("change",loadCities);
function categoryImageKey(category){var c=String(category||"").toLowerCase();if(/casting user|casting buyer/.test(c))return "casting_users";if(/consumable|chemical|resin|coating|flux|sand|ferro|refractory|alloy/.test(c))return "foundry_consumables";if(/machinery|equipment|machine|plant|accessor/.test(c))return "foundry_machinery_equipment";if(/pattern|die|mold|mould|tooling/.test(c))return "pattern_die_mold";if(/laborator|testing|metallurg|inspection/.test(c))return "testing_metallurgical_laboratories";if(/consult|technical service|engineering service/.test(c))return "technical_consultants_services";if(/software|digital|erp|automation software/.test(c))return "software_providers";if(/job work|industrial service|maintenance|repair/.test(c))return "job_work_industrial_services";if(/certification|compliance|management system|iso/.test(c))return "certification_compliance";if(/training|education|institution/.test(c))return "training_education_publications";if(/publication|journal|textbook|technical paper/.test(c))return "foundry_publications";if(/other product|other service|service provider/.test(c))return "other_products_service_providers";if(/casting manufacturer|foundry manufacturer|foundry|casting|manufacturer/.test(c))return "casting_manufacturers";return "other_products_service_providers"}
function stableVariant(value){var s=String(value||"");var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)%12}
function buildSearchUrl(search,p){var current=params();var u=new URLSearchParams({results:"1",type:search.type,q:search.q,category:search.category||"",subcategory:search.subcategory||"",country:search.country||"",state:search.state||"",city:search.city||"",page:String(p)});["lang","source","whatsappReturn"].forEach(function(k){if(current.get(k))u.set(k,current.get(k))});return "/directory.html?"+u.toString()}
$("form").addEventListener("submit",function(e){e.preventDefault();var q=$("q").value.trim();if(q.length<2){$("q").focus();return}var search={type:type,q:q,category:$("category").value,subcategory:$("subcategory").value,country:$("country").value,state:$("state").value,city:$("city").value};window.location.href=buildSearchUrl(search,0)});
function productServiceNames(details){
 var keys=/(product|service|material|chemical|equipment|machinery|consumable|flux|resin|coating|offering|solution|specialt|casting|molding|moulding|component|trade.?name)/i;
 var ignored=/(description|about|website|email|phone|address|image|photo|logo|document|certificate|profile)/i;
 var found=[];
 function add(value){
  if(value===null||value===undefined)return;
  if(typeof value==="string"){var s=value.trim();if(s.length>=2&&s.length<=90&&!/^https?:\/\//i.test(s)&&!ignored.test(s)&&!found.some(function(v){return v.toLowerCase()===s.toLowerCase()}))found.push(s);return}
  if(typeof value==="number")return;
  if(Array.isArray(value)){value.forEach(add);return}
  if(typeof value==="object"){Object.keys(value).forEach(function(k){if(keys.test(k)&&!ignored.test(k))add(value[k])})}
 }
 [details&&details.categoryDetails,details&&details.productServiceDetails].forEach(function(source){if(typeof source==="string"){try{source=JSON.parse(source)}catch(e){return}}add(source)});
 return found.slice(0,5);
}
async function runSearch(){if(!lastSearch)return;var panel=$("resultsPanel");panel.classList.remove("hidden");$("results").textContent="Searching FoundrySphere directory…";var selectedCategory=$("category").options[$("category").selectedIndex];$("summary").textContent=(lastSearch.type==="company"?"Company: ":"Product / Services: ")+lastSearch.q+(lastSearch.category?" · Category: "+(selectedCategory?selectedCategory.textContent:lastSearch.category):" · All Categories")+" · "+[lastSearch.city,lastSearch.state,lastSearch.country].filter(Boolean).join(", ");$("pager").classList.add("hidden");hasNext=false;
var p=new URLSearchParams({type:lastSearch.type,q:lastSearch.q,page:String(page),allIndia:"false"});if(lastSearch.category)p.set("category",lastSearch.category);if(lastSearch.subcategory)p.set("subcategory",lastSearch.subcategory);if(lastSearch.country)p.set("country",lastSearch.country);if(lastSearch.state)p.set("state",lastSearch.state);if(lastSearch.city)p.set("city",lastSearch.city);
try{var d=await api("/api/members/directory-search?"+p.toString()),items=d.results||[];$("results").innerHTML="";hasNext=!!d.hasNext;if(!items.length){$("results").textContent="No results found. Try another keyword or location.";$("count").textContent="";$("pager").classList.add("hidden");return}
items.forEach(function(x){
 var isProduct=lastSearch.type==="product";
 var productName=String(x.productServiceMatch||"").trim();
 var resultTitle=isProduct?(productName||"Matching Product / Service"):String(x.companyName||"FoundrySphere Member");
 var el=document.createElement("article");
 el.className="card result-card"+(isProduct?" product-result-card":" company-result-card");
 var key=categoryImageKey(x.category);
 var variant=stableVariant(x.id+"|"+x.category);
 var imageUrl=isProduct&&x.organizationId?("https://app.foundrysphere.com/api/members/"+encodeURIComponent(x.organizationId)+"/product-photo?v=20261107-product-search-image"):x.organizationId?("https://app.foundrysphere.com/api/members/"+encodeURIComponent(x.organizationId)+"/logo?v=20261104-company-image-priority"):("https://app.foundrysphere.com/directory-images/category/"+key+"/"+variant+".png?v=20261106-active-member-image-fix");
 var offeringLine=isProduct?'<p class="result-company-name"><strong>Company:</strong> '+esc(x.companyName)+'</p>':'';
 var categoryLine=x.category?'<p class="result-category">'+esc(x.category)+'</p>':"";
 var offerings= !isProduct?productServiceNames(x):[];
 var aboutParts=[];
 function addAboutValue(label,value){if(value===null||value===undefined)return;var text=String(value).trim();if(!text||/^(n\/?a|none|null|not applicable|unknown|nil|no|false|0|-)$/i.test(text))return;var entry=label+": "+text;if(!aboutParts.some(function(v){return v.toLowerCase()===entry.toLowerCase()}))aboutParts.push(entry)}
 function collectAboutDetails(source){if(typeof source==="string"){try{source=JSON.parse(source)}catch(e){return}}if(!source||typeof source!=="object"||Array.isArray(source))return;Object.keys(source).forEach(function(key){if(/mobile|phone|whatsapp|email|contact|website|linkedin|fax/i.test(key))return;var value=source[key];if(value&&typeof value==="object")value=JSON.stringify(value);addAboutValue(key.replace(/[_-]+/g," ").replace(/\b\w/g,function(c){return c.toUpperCase()}),value)})}
 addAboutValue("Company",x.aboutCompany||"");collectAboutDetails(x.productServiceDetails);collectAboutDetails(x.categoryDetails);
 [ ["Established Year",x.establishedYear],["Employees",x.employeeCount],["Annual Turnover",x.annualTurnover],["Capacity",x.capacity],["Casting Weight Range",x.castingWeightRange],["Certifications",x.certifications] ].forEach(function(item){addAboutValue(item[0],item[1])});
 var aboutLine=""; // Keep all company details on View Details page only.
 var locationLine='<p class="result-location">'+esc(x.location||[x.city,x.state,x.country].filter(Boolean).join(", ")||"Location not specified")+'</p>';
 el.innerHTML='<img class="result-image" loading="lazy" alt="" src="'+esc(imageUrl)+'"><div class="result-content"><h3>'+esc(resultTitle)+'</h3>'+(isProduct?offeringLine+locationLine+categoryLine:categoryLine+aboutLine+locationLine)+'<div class="result-actions"><button class="btn" type="button" data-a="view">View Details</button><button class="btn primary" type="button" data-a="msg">Message</button>'+(premiumTools&&["member","master"].includes(String(x.source||""))?'<button class="btn" type="button" data-a="shortlist">☆ Shortlist Company</button>':"")+'</div></div>';
 var img=el.querySelector(".result-image");
 img.addEventListener("error",function(){if(!img.dataset.fallback){img.dataset.fallback="1";img.src="https://app.foundrysphere.com/directory-images/category/"+key+"/"+variant+".png?v=20261106-active-member-image-fix"}});
 el.querySelector('[data-a="view"]').addEventListener("click",function(){view(x)});
 el.querySelector('[data-a="msg"]').addEventListener("click",function(){message(x)});
 var shortlistButton=el.querySelector('[data-a="shortlist"]');
 if(shortlistButton)shortlistButton.addEventListener("click",function(){shortlistResult(x,shortlistButton)});
 $("results").appendChild(el)
});;
$("count").textContent="Showing "+(d.showingFrom||page*5+1)+"–"+(d.showingTo||page*5+items.length);$("prev").disabled=page===0;$("next").disabled=!hasNext;$("pager").classList.toggle("hidden",!hasNext&&page===0);if(page>0||hasNext)$("pager").classList.remove("hidden");$("next").classList.toggle("hidden",!hasNext);$("prev").classList.toggle("hidden",page===0)
}catch(e){$("results").textContent=e.message;$("pager").classList.add("hidden")}}
$("prev").addEventListener("click",function(){if(page>0)window.location.href=buildSearchUrl(lastSearch,page-1)});
$("next").addEventListener("click",function(){if(hasNext)window.location.href=buildSearchUrl(lastSearch,page+1)});
$("newSearch").addEventListener("click",function(){window.location.href="/directory.html"});
$("saveSearchBtn").addEventListener("click",saveCurrentSearch);
$("mySavedSearchesBtn").addEventListener("click",showSavedSearches);
$("myShortlistedCompaniesBtn").addEventListener("click",showShortlistedCompanies);
$("mySavedSearchesStartBtn").addEventListener("click",showSavedSearches);
$("myShortlistedCompaniesStartBtn").addEventListener("click",showShortlistedCompanies);
$("closeSavedItemsBtn").addEventListener("click",function(){$("savedItemsPanel").classList.add("hidden");$("resultsPanel").classList.remove("hidden")});
$("backToForm").addEventListener("click",function(){window.location.href="/directory.html"});
function view(x){var current=new URL(window.location.href);current.searchParams.delete("restoreScroll");var whatsappReturn="";try{var ref=new URL(document.referrer);if(ref.protocol==="https:"&&/(^|\.)whatsapp\.com$/i.test(ref.hostname))whatsappReturn=ref.href}catch(e){}var u=new URLSearchParams({id:String(x.id||""),source:String(x.source||""),returnTo:current.pathname+current.search,returnScroll:String(window.scrollY||0),whatsappReturn:whatsappReturn,type:lastSearch?lastSearch.type:"company",q:lastSearch?lastSearch.q:"",category:lastSearch?lastSearch.category||"":"",match:lastSearch&&lastSearch.type==="product"?String(x.productServiceMatch||""):""});window.location.href="/directory-company-details.html?"+u.toString()}
function message(x){
 // Every Search Results Message action opens the same FoundrySphere inquiry page,
 // regardless of whether the target is a member or a master-directory listing.
 var currentParams=params();var sourceChannel=currentParams.get("source")==="telegram"?"telegram":"whatsapp";var whatsappReturn=currentParams.get("whatsappReturn")||(sourceChannel==="telegram"?"https://t.me/FoundrySphereBot":"https://wa.me/919822539394");
 var inquiryParams=new URLSearchParams({
  targetId:String(x.id||""),
  targetSource:String(x.source||"member"),
  targetName:String(x.companyName||"Selected company"),
  backTo:window.location.pathname+window.location.search,
  whatsappReturn:whatsappReturn,
  source:sourceChannel,
  lang:currentParams.get("lang")||"en"
 });
 window.location.assign("/directory-message-inquiry.html?"+inquiryParams.toString());
}
function showMessagePopupNotice(){
 var notice=document.getElementById("savedFeatureNotice");
 if(notice){notice.textContent="Your browser blocked the WhatsApp tab. Allow pop-ups for FoundrySphere, then click Send Message again.";notice.classList.remove("hidden");notice.style.color="#a12d2d";return}
 window.alert("Your browser blocked the WhatsApp tab. Allow pop-ups for FoundrySphere, then click Send Message again.");
}
function isWhatsAppReferrer(){
 try{var ref=new URL(document.referrer);return ref.protocol==="https:"&&/(^|\.)whatsapp\.com$|(^|\.)wa\.me$/i.test(ref.hostname)}catch(e){return false}
}
function showCloseNotice(){
 var notice=document.getElementById("closePageNotice");
 if(!notice){
  notice=document.createElement("div");
  notice.id="closePageNotice";
  notice.className="close-notice";
  notice.setAttribute("role","status");
  notice.textContent="This page cannot close automatically. Please return to WhatsApp using your open tabs or your phone's app switcher.";
  document.body.appendChild(notice);
 }
}
$("closePageBtn").addEventListener("click",async function(){
 var button=$("closePageBtn");
 var currentParams=params();
 var returnUrl=currentParams.get("whatsappReturn")||(currentParams.get("source")==="telegram"?"https://t.me/FoundrySphereBot":"https://wa.me/919822539394");
 button.disabled=true;
 button.setAttribute("aria-label","Returning to FoundrySphere chat");
 button.title="Returning to FoundrySphere chat";
 try{
  var response=await fetch("https://app.foundrysphere.com/api/notifications-dashboard/return-to-whatsapp",{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"Accept":"application/json","Content-Type":"application/json"},body:"{}"});
  var data=await response.json().catch(function(){return {}});
  if(!response.ok||data.success!==true||data.sent!==true)console.warn("[FoundrySphere] Dashboard return message was not confirmed; opening chat anyway.",data.message||response.status);
 }catch(error){console.warn("[FoundrySphere] Dashboard return request failed; opening chat anyway.",error)}
 window.location.assign(returnUrl);
});
function updateSubcategoryVisibility(){var show=$("category").value==="FOUNDRY_CONSUMABLES";$("subcategoryWrap").classList.toggle("hidden",!show);if(!show)$("subcategory").value="";}
$("category").addEventListener("change",updateSubcategoryVisibility);
async function init(){var p=params();await Promise.all([loadPremiumTools(),loadPremiumCompanyContactAccess()]);await loadCountries();if(p.get("results")!=="1"||!p.get("q"))return;
setType(p.get("type"));$("q").value=p.get("q");if(p.get("country")){$("country").value=p.get("country");await loadStates()}if(p.get("state")){$("state").value=p.get("state");await loadCities()}if(p.get("city"))$("city").value=p.get("city");
if(p.get("category"))$("category").value=p.get("category");updateSubcategoryVisibility();if(p.get("subcategory"))$("subcategory").value=p.get("subcategory");lastSearch={type:type,q:p.get("q"),category:$("category").value,subcategory:$("subcategory").value,country:$("country").value,state:$("state").value,city:$("city").value};page=Math.max(0,parseInt(p.get("page")||"0",10)||0);$("formPanel").classList.add("hidden");$("hero").classList.add("compact-hero");await runSearch();var restore=p.get("restoreScroll");window.scrollTo(0,restore!==null?Math.max(0,Number(restore)||0):0)}
init();
})();