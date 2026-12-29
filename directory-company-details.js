(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
var params=new URLSearchParams(window.location.search);
function text(value){return value===null||value===undefined?"":String(value).trim()}
function normalizeKey(value){return String(value||"").toLowerCase().replace(/[^a-z0-9]+/g,"")}
function escText(value){return text(value)}
function api(url){var controller=typeof AbortController!=="undefined"?new AbortController():null;var timer=controller?setTimeout(function(){controller.abort()},12000):null;return fetch("https://app.foundrysphere.com"+url,{headers:{"Accept":"application/json"},credentials:"include",signal:controller?controller.signal:undefined}).then(async function(response){var data=await response.json().catch(function(){return {success:false,message:"The directory returned an invalid response."}});if(!response.ok||data.success===false)throw new Error(data.message||"Unable to load company details.");return data}).catch(function(error){if(error&&error.name==="AbortError")throw new Error("Company details took too long to load. Please select New Search and try again.");throw error}).finally(function(){if(timer)clearTimeout(timer)})}
function categoryImageKey(category){var c=text(category).toLowerCase();if(/casting user|casting buyer/.test(c))return "casting_users";if(/consumable|chemical|resin|coating|flux|sand|ferro|refractory|alloy/.test(c))return "foundry_consumables";if(/machinery|equipment|machine|plant|accessor/.test(c))return "foundry_machinery_equipment";if(/pattern|die|mold|mould|tooling/.test(c))return "pattern_die_mold";if(/laborator|testing|metallurg|inspection/.test(c))return "testing_metallurgical_laboratories";if(/consult|technical service|engineering service/.test(c))return "technical_consultants_services";if(/software|digital|erp|automation software/.test(c))return "software_providers";if(/job work|industrial service|maintenance|repair/.test(c))return "job_work_industrial_services";if(/certification|compliance|management system|iso/.test(c))return "certification_compliance";if(/training|education|institution/.test(c))return "training_education_publications";if(/publication|journal|textbook|technical paper/.test(c))return "foundry_publications";if(/other product|other service|service provider/.test(c))return "other_products_service_providers";if(/casting manufacturer|foundry manufacturer|foundry|casting|manufacturer/.test(c))return "casting_manufacturers";return "other_products_service_providers"}
function stableVariant(value){var s=String(value||"");var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)%12}
var labels={
 products:"Products / Foundry Consumables",product:"Product",services:"Services",service:"Service",materials:"Materials",material:"Material",
 productname:"Product Name",productnametradename:"Product / Trade Name",productservicename:"Product / Service Name",productservice:"Product / Service",
 productcategory:"Product Category",productservicecategory:"Product / Service Category",productgradespecification:"Grade / Specification",
 productspecification:"Product Specification",productdetails:"Product Details",servicedetails:"Service Details",productsfoundryconsumableschemicals:"Products / Foundry Consumables / Chemicals",
 brand:"Brand / Make",brandsmake:"Brands / Make",businesstype:"Business Type",suppliertype:"Supplier Type",
 castingtype:"Casting Type",castingmoldingprocess:"Casting / Molding Process",moldingprocess:"Molding Process",sector:"Industry / Sector Served",
 jobworkservice:"Job Work Services",servicejobworktype:"Job Work / Service Type",processes:"Processes",processexpertise:"Process Expertise",processexpertise:"Process Expertise",
 materialexpertise:"Material Expertise",industrycomponentexpertise:"Industry / Component Expertise",specialcapabilities:"Special Capabilities",
 machineryequipmentcategory:"Machinery / Equipment Category",machineequipmentname:"Machinery / Equipment Name",modeltechnicalspecification:"Model / Technical Specification",
 applicationuse:"Application / Use",compatiblecastingmaterialprocess:"Compatible Casting Material / Process",consultancyservicesprovided:"Consultancy Services Provided",
 technicalexpertise:"Technical Expertise",castingprocessexpertise:"Casting Process Expertise",softwarecategory:"Software Category",softwareproductname:"Software Product",
 mainfeaturesmodules:"Features / Modules",trainingcategory:"Training Category",courseprogramname:"Course / Program",trainingtopicssubjects:"Training Topics / Subjects",
 testingservicecategory:"Testing Service Category",testservicename:"Testing Service",materialcomponenttested:"Materials / Components Tested",teststandardmethod:"Test Standard / Method",
 materialcomponenthandlingexpertise:"Material / Component Handling Expertise",certificationstandardname:"Certification / Standard",servicecertificationdetails:"Certification / Service Details",
 providerType:"Provider Type",providertype:"Provider Type",servicefocus:"Service Focus",foundryindustryexperience:"Foundry Industry Experience",
 companyfacilities:"Company Facilities",nablaccredited:"NABL Accredited",nablcertificate:"NABL Certificate / CAB No",isoiec17025:"ISO / IEC 17025",
 companydescription:"Company Description",companyintroduction:"Company Introduction",aboutcompany:"About the Company",aboutcompanydetails:"About the Company",
 briefintroduction:"Company Introduction",industryservedsector:"Industry / Sector Served",industrycustomersectorsserved:"Industries / Customer Sectors Served",
 majorcustomers:"Major Customers",customersegmentsmajorcustomers:"Customer Segments / Major Customers",supplycapabilityservicecapability:"Supply / Service Capability",
 capacity:"Capacity",annualormonthlycapacity:"Annual / Monthly Capacity",castingweightrange:"Casting Weight Range",certifications:"Certifications",
 industrysector:"Industry / Sector",
 castingcomponentsused:"Casting Components Used",
 castingmaterialgrade:"Casting Material / Grade",
 castingprocesstyperequired:"Casting Process Type Required",
 applicationendproduct:"Application / End Product",
 estimatedcastingrequirement:"Estimated Casting Requirement",
 suppliervendortype:"Supplier / Vendor Type",
 companyfacilitiesmanufacturingdetails:"Company Facilities / Manufacturing Details",
 materialgrade:"Material / Grade",
 mainproductscomponents:"Main Products / Components",
 companyinfrastructure:"Company Infrastructure",
 packagingsupplyunit:"Packaging / Supply Unit",
 supplycapabilityavailability:"Supply Capability / Availability",
 technicaldocumentscertifications:"Technical Documents / Certifications",
 capacityperformance:"Capacity / Performance",
 supplytypeavailability:"Supply Type / Availability",
 installationservicesupport:"Installation / Service Support",
 patterndiemoldtype:"Pattern / Die / Mold Type",
 designmanufacturingfacility:"Design / Manufacturing Facility",
 industrysectorserved:"Industry / Sector Served",
 supplyarea:"Supply Area",
 standardsaccreditation:"Standards / Accreditation",
 metallurgicaltestingtypes:"Metallurgical Testing Types",
 testingcapabilityrange:"Testing Capability / Range",
 testingequipmentfacility:"Testing Equipment / Facility",
 samplerequirements:"Sample Requirements",
 reportcertification:"Report / Certification",
 servicearea:"Service Area",
 publicationtype:"Publication Type",
 publicationtitle:"Publication Title",
 author:"Author",
 subject:"Subject",
 productspecificationservicedetails:"Product Specification / Service Details",
 noofemployees:"Number of Employees",registrationidentifier:"GST / PAN No. / Company Registration No.",gstnumber:"GST / PAN No. / Company Registration No.",gstno:"GST / PAN No. / Company Registration No.",gstin:"GST / PAN No. / Company Registration No.",yearsofexperience:"Years of Experience"
};
var offerKeys=new Set([
"products","product","services","service","materials","material","productname","productnametradename","productservicename","productservice",
"productcategory","productservicecategory","productgradespecification","productsfoundryconsumableschemicals","mainproductscomponents","jobworkservice","servicejobworktype",
"servicefocus","testservicename","testingservicecategory","consultancyservicesprovided","softwareproductname","courseprogramname",
"machineryequipmentcategory","machineequipmentname","materialcomponenttested","productspecification","productdetails","servicedetails",
"briefintroduction","companydescription","companyintroduction","aboutcompany","aboutcompanydetails"
]);
function displayValue(value){
 if(value===null||value===undefined)return "";
 if(Array.isArray(value))return value.map(displayValue).filter(Boolean).join(", ");
 if(typeof value==="object")return Object.entries(value).map(function(entry){return text(entry[0])+": "+displayValue(entry[1])}).filter(Boolean).join("\n");
 return String(value).trim();
}
function fieldEntries(value){
 if(typeof value==="string"&&value.trim())return [{key:"services",value:value.trim()}];
 if(Array.isArray(value))return value.length?[{key:"products",value:value}]:[];
 if(!value||typeof value!=="object")return [];
 return Object.entries(value).map(function(entry){return {key:entry[0],value:entry[1]}}).filter(function(entry){return entry.value!==null&&entry.value!==undefined&&displayValue(entry.value)!==""});
}
var categoryFieldOrder={
 castingusercastingbuyers:["industrysector","sector","castingcomponentsused","castingmaterialgrade","castingprocesstyperequired","applicationendproduct","estimatedcastingrequirement","suppliervendortype","companyfacilitiesmanufacturingdetails","briefintroduction"],
 castingmanufacturers:["castingtype","castingmoldingprocess","moldingprocess","materialgrade","mainproductscomponents","industryservedsector","sector","specialcapabilities","annualormonthlycapacity","castingweightrange","companyinfrastructure","certifications","briefintroduction"],
 castingmanufacturerfoundry:["castingtype","castingmoldingprocess","moldingprocess","materialgrade","mainproductscomponents","industryservedsector","sector","specialcapabilities","annualormonthlycapacity","castingweightrange","companyinfrastructure","certifications","briefintroduction"],
 foundryconsumables:["businesstype","suppliertype","productcategory","products","productname","productnametradename","productgradespecification","applicationuse","compatiblecastingmaterialprocess","packagingsupplyunit","brandsmake","supplycapabilityavailability","industrycustomersectorsserved","technicaldocumentscertifications","majorcustomers"],
 foundrymachineryequipment:["businesstype","machineryequipmentcategory","machineequipmentname","brandsmake","modeltechnicalspecification","applicationuse","compatiblecastingmaterialprocess","capacityperformance","supplytypeavailability","installationservicesupport","industrycustomersectorsserved","briefintroduction","majorcustomers"],
 patterndiemold:["businesstype","patterndiemoldtype","productservicename","material","designmanufacturingfacility","industrysectorserved","supplyarea","briefintroduction","customersegmentsmajorcustomers"],
 testingmetallurgicallaboratories:["standardsaccreditation","nablaccredited","nablcertificate","isoiec17025","testingservicecategory","testservicename","metallurgicaltestingtypes","materialcomponenttested","teststandardmethod","testingcapabilityrange","testingequipmentfacility","samplerequirements","reportcertification","industrycustomersectorsserved","servicearea","briefintroduction"],
 technicalconsultantsservices:["consultancyservicesprovided","technicalexpertise","castingprocessexpertise","materialexpertise","industrycomponentexpertise","servicefocus","foundryindustryexperience","briefintroduction"],
 softwareproviders:["softwarecategory","softwareproductname","mainfeaturesmodules","applicationuse","industrycustomersectorsserved","briefintroduction"],
 jobworkindustrialservices:["jobworkservice","servicejobworktype","processexpertise","materialexpertise","industrycomponentexpertise","supplycapabilityservicecapability","briefintroduction"],
 traininginstitutioneducationpublications:["trainingcategory","courseprogramname","trainingtopicssubjects","briefintroduction"],
 foundrypublicationstextbookjournaltechnicalpaper:["publicationtype","publicationtitle","author","subject","briefintroduction"],
 certificationcompliancemanagementsystemservices:["providertype","certificationstandardname","servicecertificationdetails","servicefocus","foundryindustryexperience","briefintroduction"],
 otherproductsserviceproviders:["productservicecategory","productservicename","productspecificationservicedetails","applicationuse","brandsmake","supplycapabilityservicecapability","briefintroduction"]
};
function categoryOrderKey(category){
 var c=normalizeKey(category);
 if(c.indexOf("castinguser")>=0||c.indexOf("castingbuyer")>=0)return "castingusercastingbuyers";
 if(c.indexOf("castingmanufacturer")>=0)return "castingmanufacturers";
 if(c.indexOf("foundryconsumable")>=0)return "foundryconsumables";
 if(c.indexOf("machineryequipment")>=0)return "foundrymachineryequipment";
 if(c.indexOf("patterndiemold")>=0)return "patterndiemold";
 if(c.indexOf("testingmetallurgical")>=0)return "testingmetallurgicallaboratories";
 if(c.indexOf("technicalconsultant")>=0)return "technicalconsultantsservices";
 if(c.indexOf("softwareprovider")>=0)return "softwareproviders";
 if(c.indexOf("jobworkindustrial")>=0)return "jobworkindustrialservices";
 if(c.indexOf("traininginstitution")>=0)return "traininginstitutioneducationpublications";
 if(c.indexOf("foundrypublication")>=0)return "foundrypublicationstextbookjournaltechnicalpaper";
 if(c.indexOf("certificationcompliance")>=0)return "certificationcompliancemanagementsystemservices";
 return "otherproductsserviceproviders";
}
function sortCategoryEntries(entries,category){
 var order=categoryFieldOrder[categoryOrderKey(category)]||[];
 return entries.slice().sort(function(a,b){
  var ai=order.indexOf(normalizeKey(a.key)),bi=order.indexOf(normalizeKey(b.key));
  if(ai<0)ai=1000;if(bi<0)bi=1000;
  return ai-bi;
 });
}
function productRecords(entries){
 var out=[];
 var productKeys=new Set(["products","product","services","service","materials","material","productname","productnametradename","productservicename","productservice","machineequipmentname","softwareproductname","courseprogramname","testservicename","jobworkservice","mainproductscomponents","productsfoundryconsumableschemicals","productsfoundryconsumables","productsservices","productservicedetails","productservicesoffered","productserviceoffered"]);
 function productNameOf(item,fallback){return text(item.product_name_service||item.productNameService||item.product_name||item.productName||item.productNameTradeName||item.product_name_trade_name||item.mainProductsComponents||item.main_products_components||item.castingComponentsUsed||item.casting_components_used||item.machineEquipmentName||item.machine_equipment_name||item.productServiceName||item.product_service_name||item.product_service||item.service_name||item.name||item.title||fallback)||""}
 function listingIndexOf(item,fallback){
  var raw=item&&(item.listingIndex??item.listing_index);
  var parsed=Number(raw);
  return raw!==undefined&&raw!==null&&raw!==""&&Number.isInteger(parsed)&&parsed>=0?parsed:fallback;
 }
 function isProductGroupKey(key){return /^(?:(?:product|service|productservice|productsservice|serviceproduct|productservicedetails|productserviceentry|offeredproduct|offeredservice|productlisting|servicelisting))\d+$/.test(normalizeKey(key))}
 entries.forEach(function(entry){
  var key=normalizeKey(entry.key);
  var value=entry.value;
  if(isProductGroupKey(entry.key)&&value&&typeof value==="object"&&!Array.isArray(value)){
   var groupIndex=Math.max(0,(Number(String(entry.key).match(/(\d+)$/)?.[1])||1)-1);
   out.push({name:productNameOf(value,entry.key),details:value,structured:true,listingIndex:listingIndexOf(value,groupIndex)});
   return;
  }
  if(!productKeys.has(key))return;
  if(Array.isArray(value)){
   value.forEach(function(item,itemIndex){
    if(item&&typeof item==="object"&&!Array.isArray(item)){
     var rawName=productNameOf(item,"");
     var parts=rawName.split(/\r?\n|[,;|]+/).map(function(part){return part.trim()}).filter(Boolean);
     var baseIndex=listingIndexOf(item,itemIndex);
     parts.forEach(function(part,partIndex){out.push({name:part,details:item,structured:true,listingIndex:baseIndex+partIndex})});
    }else if(text(item))out.push({name:text(item),details:{},structured:false,listingIndex:itemIndex});
   });
   return;
  }
  if(value&&typeof value==="object"){
   Object.entries(value).forEach(function(pair,pairIndex){
    if(pair[1]&&typeof pair[1]==="object"&&!Array.isArray(pair[1]))out.push({name:productNameOf(pair[1],pair[0]),details:pair[1],structured:true,listingIndex:listingIndexOf(pair[1],pairIndex)});
    else if(text(pair[1]))out.push({name:text(pair[0])||"",details:{details:pair[1]},structured:true,listingIndex:pairIndex});
   });
   return;
  }
  var raw=text(value);if(!raw)return;
  var parts=raw.split(/\r?\n|[,;|]+/).map(function(part){return part.trim()}).filter(Boolean);
  if(parts.length>1)parts.forEach(function(part,partIndex){out.push({name:part,details:{},structured:false,listingIndex:partIndex})});
  else out.push({name:raw,details:{},structured:false,listingIndex:0});
 });
 // Do not deduplicate by product name: each saved listing is a separate offer,
 // even when two or more listings intentionally share the same display name.
 return out.filter(function(item){return !!normalizeKey(item.name)});
}
function renderProductCards(sidebar,container,products,organizationId,categoryImageUrl){
 sidebar.innerHTML="";
 container.innerHTML="";
 var cards=[];
 var imageKeys=new Set(["images","image","imageurl","imageurls","productimage","productimages","productphoto","productphotos","productphotourl","productphotourls","photo","photourl","photourls","photos","gallery","imagepath","imagepaths","productimageurl","productimageurls"]);
 var descriptionKeys=new Set(["description","productdescription","servicedescription","briefdescription","briefintroduction","aboutproduct","aboutservice","productsummary","serviceoverview","productoverview","details","productbriefintroduction","servicebriefintroduction","productdescriptionservice","productservicebriefdescription","productservicedescription","productintroduction","serviceintroduction"]);
 var productIdentityKeys=new Set(["productname","productnametradename","productservicename","productservice","name","title","servicename","product_name","productname"]);
 function productImages(product,index){
  var found=[];
  fieldEntries(product.details).forEach(function(entry){
   if(!imageKeys.has(normalizeKey(entry.key)))return;
   var value=entry.value;
   (Array.isArray(value)?value:[value]).forEach(function(item){
    var src=text(item&&typeof item==="object"?(item.url||item.src||item.image_url):item);
    if(src&&(/^(https?:\/\/|\/)/i).test(src)&&found.indexOf(src)<0)found.push(src);
   });
  });
  if(!found.length&&organizationId){var listingIndex=Number.isInteger(product.listingIndex)?product.listingIndex:index;found.push("https://app.foundrysphere.com/api/members/"+encodeURIComponent(organizationId)+"/product-photos/"+listingIndex+"?v=20261107-product-service-entry-images");}
  return found;
 }
 function productDescription(product){
  var entries=fieldEntries(product.details);
  for(var i=0;i<entries.length;i++){
   if(descriptionKeys.has(normalizeKey(entries[i].key))){
    var value=displayValue(entries[i].value);
    if(value)return value;
   }
  }
  return "";
 }
 function selectProduct(index){
  cards.forEach(function(card,i){card.hidden=i!==index});
  Array.prototype.forEach.call(sidebar.querySelectorAll(".product-nav-link"),function(link,i){
   var active=i===index;
   link.classList.toggle("active",active);
   link.setAttribute("aria-current",active?"true":"false");
  });
 }
 products.forEach(function(product,index){
  var navLink=document.createElement("button");
  navLink.type="button";
  navLink.className="product-nav-link";
  navLink.textContent=product.name;
  navLink.setAttribute("aria-controls","directory-product-"+index);
  navLink.addEventListener("click",function(){selectProduct(index)});
  sidebar.appendChild(navLink);

  var card=document.createElement("article");
  card.className="product-card";
  card.id="directory-product-"+index;
  card.hidden=true;
  card.setAttribute("aria-label",product.name);

  var gallery=document.createElement("div");
  gallery.className="product-gallery";
  productImages(product,index).forEach(function(src,imageIndex){
   var photo=document.createElement("img");
   photo.className="product-photo";
   photo.alt=product.name+" image "+(imageIndex+1);
   photo.loading=index===0?"eager":"lazy";
   photo.src=src;
   photo.addEventListener("error",function(){photo.remove();if(!gallery.querySelector("img"))gallery.remove()});
   gallery.appendChild(photo);
  });
  if(gallery.childElementCount)card.appendChild(gallery);

  var name=document.createElement("h4");
  name.className="product-name";
  name.textContent=product.name;
  card.appendChild(name);

  var description=productDescription(product);
  if(description){
   var descriptionHeading=document.createElement("h5");
   descriptionHeading.className="info-label";
   descriptionHeading.textContent="Product Description";
   card.appendChild(descriptionHeading);
   var summary=document.createElement("p");
   summary.className="product-description";
   summary.textContent=description;
   card.appendChild(summary);
  }

  var specificationEntries=fieldEntries(product.details).filter(function(entry){var key=normalizeKey(entry.key);return !imageKeys.has(key)&&!descriptionKeys.has(key)&&!productIdentityKeys.has(key)&&fieldLabel(entry.key)&&displayValue(entry.value)});
  if(specificationEntries.length){
   var specifications=document.createElement("section");specifications.className="product-specifications";
   var specificationsHeading=document.createElement("h5");specificationsHeading.className="info-label";specificationsHeading.textContent="Product / Service Specifications";specifications.appendChild(specificationsHeading);
   var specificationsList=document.createElement("div");specificationsList.className="info-list";
   specificationEntries.forEach(function(entry){specificationsList.appendChild(createInfoItem(fieldLabel(entry.key),entry.value))});
   specifications.appendChild(specificationsList);card.appendChild(specifications);
  }
  container.appendChild(card);
  cards.push(card);
 });
 var hasProducts=products.length>0;
 if(hasProducts){
  var requestedMatch=normalizeKey(params.get("match"));
  var initialIndex=requestedMatch?products.findIndex(function(product){
   var candidate=normalizeKey(product.name);
   return candidate===requestedMatch||candidate.includes(requestedMatch)||requestedMatch.includes(candidate);
  }):-1;
  selectProduct(initialIndex>=0?initialIndex:0);
 }
 sidebar.classList.toggle("hidden",!hasProducts);
 container.classList.toggle("single-column",!hasProducts);
}

function fieldLabel(key){
 var normalized=normalizeKey(key);
 return labels[normalized]||labels[key]||null;
}
function createInfoItem(label,value){
 var outer=document.createElement("div");outer.className="info-item";
 var heading=document.createElement("div");heading.className="info-label";heading.textContent=label;
 var body=document.createElement("div");body.className="info-value";body.textContent=displayValue(value);
 outer.appendChild(heading);outer.appendChild(body);return outer;
}
function fillList(element,entries,filter){
 element.innerHTML="";
 var count=0;
 entries.forEach(function(entry){
  var normalized=normalizeKey(entry.key),label=fieldLabel(entry.key);
  if(!label||!filter(normalized)||!displayValue(entry.value))return;
  element.appendChild(createInfoItem(label,entry.value));count++;
 });
 return count;
}
function safeReturnTo(){
 var raw=params.get("returnTo")||"/directory.html";
 try{var url=new URL(raw,window.location.origin);if(url.origin===window.location.origin&&url.pathname==="/directory.html")return url.pathname+url.search; }catch(e){}
 return "/directory.html";
}
function navigateBackToResults(){
 var url=new URL(safeReturnTo(),window.location.origin);
 var scroll=params.get("returnScroll");
 if(scroll!==null&&scroll!=="")url.searchParams.set("restoreScroll",String(Math.max(0,Number(scroll)||0)));
 window.location.href=url.pathname+url.search;
}
function returnToWhatsApp(){
 var raw=params.get("whatsappReturn")||"";
 try{var u=new URL(raw);if(u.protocol==="https:"&&/(^|\\.)whatsapp\\.com$/i.test(u.hostname)){window.location.href=u.href;return}}catch(e){}
 window.location.href="https://web.whatsapp.com/";
}
var contactState={premium:false,whatsappUrl:"",inquiryUrl:"",loaded:false};
function inquiryUrlFor(id,source){
 var q=new URLSearchParams({targetId:String(id||""),targetSource:String(source||""),targetName:text($("companyName").textContent)||"Selected company",backTo:safeReturnTo(),whatsappReturn:params.get("whatsappReturn")||"https://web.whatsapp.com/"});
 return "/directory-message-inquiry.html?"+q.toString();
}
function digits(value){return String(value||"").replace(/[^0-9]/g,"")}
function safeWebUrl(value){var raw=text(value).trim();if(!raw)return "";if(!/^https?:\/\//i.test(raw))raw="https://"+raw;try{var u=new URL(raw);if(u.protocol==="https:"||u.protocol==="http:")return u.href}catch(e){}return ""}
function showContactMessage(message,isError){$("contactSection").classList.remove("hidden");var notice=$("contactAccessMessage");notice.textContent=message||"";notice.classList.toggle("hidden",!message);notice.classList.toggle("error-message",!!isError)}
async function loadDirectoryContact(id,source){
 $("contactSection").classList.remove("hidden");
 $("contactActions").classList.add("hidden");
 $("whatsappCompanyBtn").classList.add("hidden");
 contactState.inquiryUrl=inquiryUrlFor(id,source);
 try{
  var statusResponse=await fetch("https://app.foundrysphere.com/api/directory-web-handoff/status",{credentials:"include",headers:{"Accept":"application/json"},cache:"no-store"});
  var statusData=await statusResponse.json().catch(function(){return {memberType:"VISITOR"}});
  var memberType=String(statusData.memberType||"VISITOR").toUpperCase();
  var teamPermissions=Array.isArray(statusData.menuPermissions)?statusData.menuPermissions:[];
  if(String(statusData.organizationRole||"").toUpperCase()==="AUTHORIZED_USER" &&
     !teamPermissions.includes("*") && !teamPermissions.includes("module_directory") && !teamPermissions.includes("directory")){
   showContactMessage("Your Company Admin has not granted Search Directory access. Please contact your Company Admin.");
   $("messageBtn").classList.add("hidden");
   $("upgradeContactBtn").classList.add("hidden");
   return;
  }
  if(statusResponse.status===401||memberType==="VISITOR"){
   showContactMessage("Join FoundrySphere as a Verified Member to send an inquiry to this company.");
   $("messageBtn").textContent="Message";
   $("messageBtn").classList.remove("hidden");
   $("upgradeContactBtn").classList.add("hidden");
   return;
  }
  if(memberType==="PENDING"){
   showContactMessage("Your membership is pending or inactive. Please return to WhatsApp and contact Help & Support.");
   $("messageBtn").textContent="Help & Support";
   $("messageBtn").classList.remove("hidden");
   $("upgradeContactBtn").classList.add("hidden");
   contactState.actionMode="support";
   return;
  }
  // Master-directory records use the same Basic inquiry flow; Premium users
  // can resolve their protected contact details through the premium-only endpoint.
  if(source!=="member"&&["VERIFIED_MEMBER","BASIC","INDIVIDUAL_BASIC"].includes(memberType)){
   showContactMessage("This directory listing is not linked to an active member contact profile. You can send an inquiry through FoundrySphere.");
   $("messageBtn").textContent="Message";
   $("messageBtn").classList.remove("hidden");
   $("upgradeContactBtn").classList.add("hidden");
   return;
  }
  if(memberType==="NOT_ELIGIBLE"||!["VERIFIED_MEMBER","BASIC","PREMIUM","INDIVIDUAL_BASIC","INDIVIDUAL_PREMIUM"].includes(memberType)){
   showContactMessage("Your current FoundrySphere profile cannot send directory inquiries. Please return to WhatsApp and use Help & Support.");
   $("messageBtn").textContent="Help & Support";
   $("messageBtn").classList.remove("hidden");
   $("upgradeContactBtn").classList.add("hidden");
   contactState.actionMode="support";
   return;
  }
  if(["VERIFIED_MEMBER","BASIC","INDIVIDUAL_BASIC"].includes(memberType)){
   showContactMessage("");
   $("messageBtn").textContent="Message";
   $("messageBtn").classList.remove("hidden");
   $("upgradeContactBtn").classList.add("hidden");
   return;
  }
  var response=await fetch("https://app.foundrysphere.com/api/directory-web-handoff/directory-contact/"+encodeURIComponent(id)+"?source="+encodeURIComponent(source),{headers:{"Accept":"application/json"},cache:"no-store",credentials:"include"});
  var data=await response.json().catch(function(){return {success:false,message:"Unable to load company contact details."}});
  if(!response.ok||data.success===false)throw new Error(data.message||"Unable to load company contact details.");
  var companyPremium=["PREMIUM","INDIVIDUAL_PREMIUM"].includes(memberType);
  $("whatsappCompanyBtn").textContent="Message";
  $("whatsappCompanyBtn").href=contactState.inquiryUrl;
  $("whatsappCompanyBtn").target="_self";
  $("whatsappCompanyBtn").classList.remove("hidden");
  contactState.premium=true;
  var actions=$("contactActions");
  actions.classList.toggle("hidden",!contactState.inquiryUrl);
  // Basic members use the footer Message button; Contact Company is reserved for premium contact actions.
  if(companyPremium){
   var contact=data.contact||{};
   // Clearing the placeholder link removes whatsappCompanyBtn from the DOM.
   // Do not access its classList after this point.
   actions.innerHTML="";
   actions.classList.remove("hidden");
   var phones=Array.isArray(contact.phoneNumbers)&&contact.phoneNumbers.length?contact.phoneNumbers:[contact.phone||""];
   var whatsappNumbers=Array.isArray(contact.whatsappNumbers)&&contact.whatsappNumbers.length?contact.whatsappNumbers:[contact.whatsappNumber||""];
   var email=text(contact.email),website=safeWebUrl(contact.website);
   var links=[];
   var validPhones=phones.filter(Boolean),validWhatsApp=whatsappNumbers.filter(Boolean);
   validPhones.forEach(function(value,index){var phone=digits(value);if(phone)links.push({label:validPhones.length>1?"Call Company "+(index+1):"Call Company",href:"tel:"+phone})});
   validWhatsApp.forEach(function(value,index){var wa=digits(value);if(wa.length>=10)links.push({label:validWhatsApp.length>1?"WhatsApp Message "+(index+1):"WhatsApp Message",href:"https://wa.me/"+wa,external:true})});
   links.push({label:"Email Company",href:email?"mailto:"+email:""});
   links.push({label:"Company Website",href:website,external:true});
   links.forEach(function(item){
    if(!item.href)return;
    var link=document.createElement("a");
    link.className="btn";
    link.textContent=item.label;
    link.href=item.href;
    if(item.external){link.target="_blank";link.rel="noopener noreferrer"}
    actions.appendChild(link);
   });
   actions.classList.toggle("hidden",actions.childElementCount===0);
   $("messageBtn").classList.add("hidden");
  }else{
   $("messageBtn").textContent="Message";
   $("messageBtn").classList.remove("hidden");
  }
  showContactMessage("");
  contactState.loaded=true;
 }catch(error){
  showContactMessage(error.message||"Unable to load company contact details right now.",true);
  $("messageBtn").textContent="Message";
  $("messageBtn").classList.remove("hidden");
 }
}
function message(){
 if(contactState.actionMode==="support"){returnToWhatsApp();return}
 if(contactState.inquiryUrl){window.location.href=contactState.inquiryUrl;return}
 if(contactState.whatsappUrl){
  // Keep messaging in the current tab: WhatsApp Web may isolate popups and break
  // named-window reuse, so window.open can create another tab on each company.
  window.location.assign(contactState.whatsappUrl);
  return
 }
 if($("upgradeContactBtn")&&!$("upgradeContactBtn").classList.contains("hidden")){returnToWhatsApp();return}
 showContactMessage("Direct WhatsApp contact is available to active Premium Company or Premium Individual Members when the company has a valid WhatsApp number.");
}
function showError(error){
 console.error("[Search Directory] Company details failed to load:",error);
 $("loadingPanel").classList.add("hidden");$("detailPanel").classList.add("hidden");$("errorPanel").classList.remove("hidden");
 $("errorMessage").textContent=error&&error.message?error.message:"We could not load this directory record.";
}
async function enableShortlistButton(id,source){
 if(source!=="member"&&source!=="master")return;
 try{var status=await fetch("https://app.foundrysphere.com/api/saved-searches-web/status",{credentials:"include",headers:{"Accept":"application/json"}});if(!status.ok)return;var data=await status.json();if(data.success&&data.premiumActive){$("shortlistCompanyBtn").classList.remove("hidden");$("shortlistCompanyBtn").addEventListener("click",async function(){var button=$("shortlistCompanyBtn");button.disabled=true;try{var response=await fetch("https://app.foundrysphere.com/api/saved-searches-web/shortlisted-companies",{credentials:"include",method:"POST",headers:{"Accept":"application/json","Content-Type":"application/json"},body:JSON.stringify({companyId:id,source:source})});var result=await response.json();if(!response.ok||result.success===false)throw new Error(result.message||"Unable to shortlist this company.");button.textContent="✓ Shortlisted";button.disabled=true;}catch(error){showContactMessage(error.message||"Unable to shortlist this company.",true);button.disabled=false}})}}catch(e){}
}
async function init(){
 var id=text(params.get("id")),source=text(params.get("source"));
 if(!id){showError(new Error("The selected company record is missing."));return}
 try{
  var response=await api("/api/members/directory-search/"+encodeURIComponent(id)+"?source="+encodeURIComponent(source));
  var detail=response.details||{};
  if(source==="member")contactState.inquiryUrl=inquiryUrlFor(id,source);
  if(detail.message)throw new Error(detail.message);
  $("companyName").textContent=text(detail.companyName);
  $("companyCategory").textContent=text(detail.category);
  $("companyLocation").textContent=[detail.city,detail.state,detail.country].map(text).filter(Boolean).join(", ");
  document.title=($("companyName").textContent||"Company")+" | FoundrySphere";
  var catKey=categoryImageKey(detail.category),variant=stableVariant(id+"|"+detail.category);
  var fallback="https://app.foundrysphere.com/directory-images/category/"+catKey+"/"+variant+".png?v=20261106-active-member-image-fix";
  var img=$("companyImage"),logoUrl=detail.organizationId?"https://app.foundrysphere.com/api/members/"+encodeURIComponent(detail.organizationId)+"/logo?v=20261106-active-member-image-fix":fallback;
  img.src=logoUrl;img.alt=text(detail.companyName)?text(detail.companyName)+" image":"Company image";
  img.addEventListener("error",function(){if(img.dataset.fallback!=="used"){img.dataset.fallback="used";img.src=fallback}else{img.style.visibility="hidden"}});
  var entries=fieldEntries(detail.productsServices);
  var introEntry=entries.find(function(entry){return ["companyintroduction","briefintroduction","aboutcompany","aboutcompanydetails","companydescription"].includes(normalizeKey(entry.key))});
  var catalogueEntries=entries.filter(function(entry){return !["companyintroduction","briefintroduction","aboutcompany","aboutcompanydetails","companydescription"].includes(normalizeKey(entry.key))});
  var products=productRecords(catalogueEntries);
  if(products.length){
   renderProductCards($("productSidebar"),$("offersList"),products,detail.organizationId,fallback);
   $("offersSection").classList.remove("hidden");
  }
  var commonList=$("companyCommonList");
  commonList.innerHTML="";
  if(source==="master"){
  // Show every meaningful, labelled non-contact company attribute in the
  // About Company section. Legacy master-directory records store many of
  // these fields (Sector, Casting Type, Molding Process, etc.) in the
  // product_service_details JSONB object rather than in introduction fields.
  var introText=text(detail.introduction)||displayValue(introEntry&&introEntry.value);
  var introKeys=["companyintroduction","briefintroduction","aboutcompany","aboutcompanydetails","companydescription","description","aboutus"];
  var contactKeyPattern=/(mobile|phone|whatsapp|email|contact|website|linkedin|fax)/i;
  var aboutDetailFields=entries.filter(function(entry){
   var key=normalizeKey(entry.key),value=displayValue(entry.value);
   return !!fieldLabel(entry.key)&&!contactKeyPattern.test(key)&&!introKeys.includes(key)&&!offerKeys.has(key)&&!!value&&!/^(n\/?a|none|null|not applicable|unknown|nil|no|false|0|-)$/i.test(value.trim());
  }).map(function(entry){return {label:fieldLabel(entry.key),value:displayValue(entry.value)}});
  var commonFields=[
   {label:"About the Company",value:introText,wide:true}
  ].concat(aboutDetailFields,[
   {label:"Year of Establishment",value:detail.establishedYear},
   {label:"No. of Employees",value:detail.employeeCount},
   {label:"Annual Turnover",value:detail.annualTurnover},
   {label:String(detail.country||"").trim().toLowerCase()==="india"?"GST / PAN No.":"Company Registration No.",value:detail.registrationIdentifier||detail.gstNumber}
  ]);
  commonFields.forEach(function(field){
   var value=displayValue(field.value);if(!value)return;
   var item=document.createElement("div");item.className="info-item"+(field.wide?" company-common-wide":"");
   var label=document.createElement("div");label.className="info-label";label.textContent=field.label;
   var content=document.createElement("div");content.className="info-value";content.textContent=value;
   item.appendChild(label);item.appendChild(content);commonList.appendChild(item);
  });
  if(commonList.childElementCount)$("overviewSection").classList.remove("hidden");
  // All descriptive company attributes are now grouped under About Company;
  // keep the legacy secondary information panel empty to avoid duplicate fields.
  $("additionalList").innerHTML="";
  $("additionalSection").classList.add("hidden");
  }else{
   // Newly registered members retain the original member profile layout.
   var memberFields=[
    {label:"About the Company",value:text(detail.introduction)||displayValue(introEntry&&introEntry.value),wide:true},
    {label:"Year of Establishment",value:detail.establishedYear},
    {label:"No. of Employees",value:detail.employeeCount},
    {label:"Annual Turnover",value:detail.annualTurnover},
    {label:String(detail.country||"").trim().toLowerCase()==="india"?"GST / PAN No.":"Company Registration No.",value:detail.registrationIdentifier||detail.gstNumber}
   ];
   memberFields.forEach(function(field){
    var value=displayValue(field.value);if(!value)return;
    var item=document.createElement("div");item.className="info-item"+(field.wide?" company-common-wide":"");
    var label=document.createElement("div");label.className="info-label";label.textContent=field.label;
    var content=document.createElement("div");content.className="info-value";content.textContent=value;
    item.appendChild(label);item.appendChild(content);commonList.appendChild(item);
   });
   var productSpecificationKeys=new Set(["castingtype","castingmoldingprocess","moldingprocess","materialgrade","castingmaterialgrade","industryservedsector","industrysectorserved","industrysector","sector","specialcapabilities","castingweightrange","companyinfrastructure","companyfacilities","annualormonthlycapacity","capacity","infrastructure"]);
   var additional=sortCategoryEntries(entries.filter(function(entry){var key=normalizeKey(entry.key);var label=fieldLabel(entry.key);return !!label&&!offerKeys.has(key)&&!productSpecificationKeys.has(key)&&!["companyintroduction","briefintroduction","aboutcompany","aboutcompanydetails","companydescription"].includes(key)}),detail.category);
   var extraCount=fillList($("additionalList"),additional,function(){return true});
   if(extraCount)$("additionalSection").classList.remove("hidden");
  }
  if(commonList.childElementCount)$("overviewSection").classList.remove("hidden");
  $("loadingPanel").classList.add("hidden");$("detailPanel").classList.remove("hidden");
  loadDirectoryContact(id,source);
  enableShortlistButton(id,source);
 }catch(error){showError(error)}
}
function bindIfPresent(id,event,handler){
 var element=$(id);
 if(element)element.addEventListener(event,handler);
}
// Bind only controls present in this page version. Older/cached HTML variants may omit optional controls.
bindIfPresent("backResultsBtn","click",navigateBackToResults);
bindIfPresent("newSearchBtn","click",function(){window.location.href="/directory.html"});
bindIfPresent("returnToWhatsAppPageBtn","click",returnToWhatsApp);
bindIfPresent("errorNewSearch","click",function(){window.location.href="/directory.html"});

bindIfPresent("returnToWhatsAppContact","click",function(){var b=document.getElementById("foundrysphere-global-close");if(b)b.click();else returnToWhatsApp()});

bindIfPresent("messageBtn","click",message);
bindIfPresent("upgradeContactBtn","click",returnToWhatsApp);
init();
})();