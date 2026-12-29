(function(){
"use strict";
var params=new URLSearchParams(window.location.search);
var language=(params.get("lang")||params.get("language")||"en").toLowerCase();
var inquiryVisitorMessages={
 en:"Please join FoundrySphere as a Verified Member before sending an inquiry.",
 hi:"संदेश भेजने से पहले कृपया FoundrySphere के Verified Member बनें।",
 mr:"संदेश पाठवण्यापूर्वी कृपया FoundrySphere चे Verified Member व्हा.",
 gu:"સંદેશ મોકલતા પહેલાં કૃપા કરીને FoundrySphere ના Verified Member બનો.",
 pa:"ਸੁਨੇਹਾ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਰਪਾ ਕਰਕੇ FoundrySphere ਦੇ Verified Member ਬਣੋ।",
 bn:"বার্তা পাঠানোর আগে অনুগ্রহ করে FoundrySphere-এর Verified Member হন।",
 ta:"செய்தி அனுப்புவதற்கு முன், FoundrySphere Verified Member ஆகுங்கள்.",
 te:"సందేశం పంపే ముందు FoundrySphere Verified Member అవ్వండి.",
 kn:"ಸಂದೇಶ ಕಳುಹಿಸುವ ಮೊದಲು FoundrySphere Verified Member ಆಗಿ.",
 ml:"സന്ദേശം അയയ്ക്കുന്നതിന് മുമ്പ് FoundrySphere Verified Member ആകുക."
};
var visitorMessage=inquiryVisitorMessages[language]||inquiryVisitorMessages.en;
function safeLocalPath(value){try{var u=new URL(value,window.location.origin);if(u.origin===window.location.origin&&u.pathname.startsWith("/"))return u.pathname+u.search+u.hash}catch(e){}return "/directory.html"}
var backTo=safeLocalPath(params.get("backTo")||"");
var requestedWhatsAppReturn=params.get("whatsappReturn")||"";
var sourceChannel=params.get("source")==="telegram"?"telegram":"whatsapp";
var defaultReturnUrl=sourceChannel==="telegram"?"https://t.me/FoundrySphereBot":"https://wa.me/919822539394";
var whatsappReturn=(!requestedWhatsAppReturn||requestedWhatsAppReturn.indexOf("whatsapp.com")>=0)?defaultReturnUrl:requestedWhatsAppReturn;
try{var waReturnUrl=new URL(whatsappReturn);if(waReturnUrl.hostname==="wa.me"&&(waReturnUrl.searchParams.get("text")||"").trim().toLowerCase()==="hi"){waReturnUrl.searchParams.delete("text");whatsappReturn=waReturnUrl.toString()}}catch(e){}
var targetId=params.get("targetId")||"";
var targetSource=params.get("targetSource")||"";
var targetName=params.get("targetName")||"FoundrySphere Member";
var subject=params.get("subject")||"";
var subjectContext=document.getElementById("subjectContext");
var intro=document.getElementById("introText");
var targetPanel=document.getElementById("targetPanel");
var senderName=document.getElementById("senderName");
var targetNameLabel=document.getElementById("targetName");
var premiumPromo=document.getElementById("premiumPromo");
var explorePremiumBtn=document.getElementById("explorePremiumBtn");
var result=document.getElementById("resultPanel");
var visitorActions=document.getElementById("visitorActions");
var joinBtn=document.getElementById("joinFoundrySphereBtn");
var closeInquiryBtn=document.getElementById("closeInquiryBtn");
var form=document.getElementById("inquiryForm");
var messageField=document.getElementById("inquiryMessage");
var submitBtn=document.getElementById("submitInquiryBtn");
var afterActions=document.getElementById("afterSubmitActions");
var backBtn=document.getElementById("backBtn");
var returnAfterBtn=document.getElementById("returnWhatsAppAfterBtn");
var senderMemberType="";
function showMessage(text,kind){result.hidden=false;result.className="status"+(kind?" "+kind:"");result.textContent=text}
async function request(url,options){var response=await fetch("https://app.foundrysphere.com"+url,Object.assign({headers:{"Accept":"application/json"}},options||{},{credentials:"include"}));var data=await response.json().catch(function(){return {success:false,message:"Unexpected server response."}});if(!response.ok||data.success===false) {var error=new Error(data.message||"Request failed.");error.status=response.status;error.data=data;throw error}return data}
function showVisitor(){intro.textContent="";senderName.textContent="Visitor";targetNameLabel.textContent=targetName;showMessage(visitorMessage,"");visitorActions.hidden=false;joinBtn.hidden=false;joinBtn.textContent="Join FoundrySphere";document.getElementById("visitorBackBtn").hidden=false;closeInquiryBtn.hidden=false;closeInquiryBtn.textContent="Close";form.hidden=true;targetPanel.hidden=true}
function showPending(){intro.textContent="Your FoundrySphere account needs attention.";showMessage("Membership status: PENDING / INACTIVE\nWe cannot confirm an active membership. Please return to WhatsApp and contact Help & Support. This account will not be treated as an active member.","error");visitorActions.hidden=false;joinBtn.hidden=true;document.getElementById("visitorBackBtn").hidden=true;closeInquiryBtn.hidden=false;closeInquiryBtn.textContent="Close";form.hidden=true}
function showNotEligible(){intro.textContent="Your FoundrySphere account is active.";showMessage("Your account is active, but Search Directory inquiries are currently available only to active Company / Business Verified Members. Your existing membership and other menus are unchanged. Please return to WhatsApp to continue using your available options.","error");visitorActions.hidden=false;joinBtn.hidden=true;document.getElementById("visitorBackBtn").hidden=true;closeInquiryBtn.hidden=false;closeInquiryBtn.textContent="Close";form.hidden=true}
async function init(){
 targetPanel.hidden=true;if(subject&&subjectContext){subjectContext.hidden=false;subjectContext.textContent="Regarding buying requirement: "+subject;}
 if(!targetId){showMessage("The selected company is missing. Please return to Search Directory and select a company again.","error");intro.textContent="Select a company to continue.";return}
 try{
  var status=await request("/api/directory-web-handoff/status");
  if(status.memberType==="VISITOR"){showVisitor();return}
  if(status.memberType==="PENDING"){showPending();return}
  if(status.memberType==="NOT_ELIGIBLE"){showNotEligible();return}
  if(!["BASIC","PREMIUM","INDIVIDUAL_BASIC","INDIVIDUAL_PREMIUM"].includes(status.memberType)){showPending();return}
  intro.textContent="";
  senderMemberType=String(status.memberType||"").toUpperCase();
  targetNameLabel.textContent=(senderMemberType==="BASIC"||senderMemberType==="INDIVIDUAL_BASIC")?"FoundrySphere Member":targetName;
  premiumPromo.hidden=senderMemberType==="PREMIUM"||senderMemberType==="INDIVIDUAL_PREMIUM";
  senderName.textContent=status.displayName||"Verified FoundrySphere Member";
  showMessage(subject ? "Enter your message about this buying requirement below. FoundrySphere will route it according to your membership." : "Enter your business requirement or question below to contact this company.","success");
  visitorActions.hidden=true;form.hidden=false;messageField.focus();
 }catch(error){
  if(error.status===401){showVisitor();return}
  intro.textContent="Membership verification unavailable.";
  showMessage(error.message||"Unable to verify your membership. Please reopen Search Directory from WhatsApp and try again.","error");
  visitorActions.hidden=false;joinBtn.hidden=true;
 }
}
form.addEventListener("submit",async function(event){
 event.preventDefault();
 var message=messageField.value.trim();
 var submittedMessage=subject?"Regarding buying requirement: "+subject+"\n\n"+message:message;
 if(message.length<5||submittedMessage.length>2000){showMessage("Please enter a message of at least 5 characters. The complete inquiry, including requirement details, must not exceed 2000 characters.","error");messageField.focus();return}
 submitBtn.disabled=true;showMessage("Submitting your inquiry…","");
 try{
  var resultData=await request("/api/directory-web-handoff/inquiries",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({targetId:targetId,targetSource:targetSource,message:submittedMessage})});
  form.hidden=true;afterActions.hidden=false;
  if(resultData.targetName && targetNameLabel) targetNameLabel.textContent=resultData.targetName;
  premiumPromo.hidden=senderMemberType==="PREMIUM"||senderMemberType==="INDIVIDUAL_PREMIUM";
  var pendingReview = resultData.status === "PENDING_ADMIN_APPROVAL";
   var delivered = resultData.status === "DELIVERED" && (resultData.recipientWhatsAppSent || resultData.recipientTelegramSent);
   var confirmationText;
   if(pendingReview || delivered){
    confirmationText = "Your inquiry has been submitted successfully!\n\nThank you for connecting through FoundrySphere. We appreciate your interest.";
   }else{
    confirmationText = "Your inquiry has been saved, but delivery to the selected member could not be completed. Please try again later or contact FoundrySphere Help & Support.";
   }
   showMessage(confirmationText,pendingReview||delivered?"success":"error");
  returnAfterBtn.textContent="Continue in WhatsApp";
 }catch(error){
  if(error.status===403&&error.data&&error.data.memberType==="VISITOR"){form.hidden=true;showVisitor()}
  else showMessage(error.message||"Unable to submit your inquiry. Please try again.","error");
 }finally{submitBtn.disabled=false}
});
async function openPremiumBenefitsInWhatsApp(){
 if(!explorePremiumBtn)return;
 explorePremiumBtn.disabled=true;
 explorePremiumBtn.textContent="Opening WhatsApp…";
 var isCompany=senderMemberType==="BASIC";
 var endpoint=isCompany?"/api/notifications-dashboard/company-premium-benefits":"/api/notifications-dashboard/individual-premium-benefits";
 var memberLabel=isCompany?"Company":"Individual";
 try{
  var response=await fetch("https://app.foundrysphere.com"+endpoint,{method:"POST",credentials:"include",cache:"no-store",headers:{"Accept":"application/json","Content-Type":"application/json"},body:"{}"});
  var data=await response.json().catch(function(){return {}});
  if(!response.ok||data.success!==true||data.sent!==true)throw new Error(data.message||"Unable to send "+memberLabel+" Premium benefits to WhatsApp. Please try again.");
  window.location.assign(whatsappReturn);
 }catch(error){
  explorePremiumBtn.disabled=false;
  explorePremiumBtn.textContent="Explore Premium Membership →";
  showMessage(error.message||"Unable to open Premium benefits. Please try again.","error");
 }
}
if(explorePremiumBtn)explorePremiumBtn.addEventListener("click",openPremiumBenefitsInWhatsApp);
joinBtn.addEventListener("click",function(){var selectorParams=new URLSearchParams();var selectedLanguage=params.get("lang")||params.get("language")||"";if(selectedLanguage)selectorParams.set("lang",selectedLanguage);var joinType=params.get("joinType")||"";if(joinType)selectorParams.set("joinType",joinType);selectorParams.set("returnTo",window.location.pathname+window.location.search);window.location.assign("/join-membership-type.html?"+selectorParams.toString())});
document.getElementById("visitorBackBtn").addEventListener("click",function(){window.location.assign(backTo)});
async function closeOrReturnToWhatsApp(){
 var note=document.getElementById("closeFallback");
 var closeButtons=[closeInquiryBtn,document.getElementById("closePageBtn"),returnAfterBtn].filter(Boolean);
 closeButtons.forEach(function(button){button.disabled=true});
 try{
  var response=await fetch("https://app.foundrysphere.com/api/notifications-dashboard/return-to-whatsapp",{method:"POST",credentials:"include",cache:"no-store",headers:{"Accept":"application/json","Content-Type":"application/json"},body:"{}"});
  var data=await response.json().catch(function(){return {}});
  if(!response.ok||data.success!==true||data.sent!==true) throw new Error(data.message||"FoundrySphere could not send the WhatsApp dashboard menu. Please try again.");
  if(note){note.hidden=false;note.textContent="Opening your existing FoundrySphere chat…"}
 }catch(error){
  console.warn("[FoundrySphere] Dashboard return message failed; opening the existing chat anyway.",error);
  if(note){note.hidden=false;note.textContent="WhatsApp menu delivery could not be confirmed. Opening your existing chat anyway."}
 }finally{
  window.location.assign(whatsappReturn||defaultReturnUrl);
 }
}
closeInquiryBtn.addEventListener("click",closeOrReturnToWhatsApp);
returnAfterBtn.addEventListener("click",closeOrReturnToWhatsApp);
backBtn.addEventListener("click",function(){window.location.assign(backTo)});
document.getElementById("closePageBtn").addEventListener("click",closeOrReturnToWhatsApp);
init();
})();
