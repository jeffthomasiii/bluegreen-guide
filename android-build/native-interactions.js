(() => {
 const cap=window.Capacitor;
 if(!cap?.isNativePlatform())return;
 const visible=sel=>Array.from(document.querySelectorAll(sel)).find(el=>!el.hidden&&el.getClientRects().length);
 const click=sel=>{const el=visible(sel);if(el){el.click();return true;}return false;};
 const stack=[];
 let view=document.body.dataset.mobileView;
 new MutationObserver(()=>{const next=document.body.dataset.mobileView;if(next!==view){if(view)stack.push(view);view=next;}}).observe(document.body,{attributes:true,attributeFilter:["data-mobile-view"]});
 cap.Plugins.App?.addListener("backButton",()=>{
  const onboarding=document.querySelector(".bgg-onboard[open]");if(onboarding){onboarding.dispatchEvent(new Event("cancel",{cancelable:true}));return;}
  if(click(".mobile-action-sheet-backdrop:not([hidden]) [data-sheet-close]"))return;
  if(click(".mobile-settings-panel:not([hidden]) [data-close-settings]"))return;
  if(click(".detail-panel:not([hidden]) [data-close-detail], .detail-panel:not([hidden]) .detail-back"))return;
  if(click("[data-trip-back]"))return;
  if(stack.length){const previous=stack.pop();view=previous;click('[data-mobile-view-target="'+previous+'"]');return;}
  cap.Plugins.App.minimizeApp();
 });
 const note=document.querySelector(".mobile-more-note");
 if(note){const version=document.createElement("span");version.textContent="Android 1.2.0-alpha.3 · Preview 3";note.append(version);}
 let start=null,timer=null,suppress=false;
 const cancel=()=>{clearTimeout(timer);timer=null;};
 document.addEventListener("pointerdown",e=>{
  if(e.pointerType!=="touch")return;
  suppress=false;start={x:e.clientX,y:e.clientY,target:e.target};
  const main=e.target.closest(".mobile-nearby-main,[data-open-saved]");
  if(main){const action=main.parentElement.querySelector("[data-nearby-more],[data-more]");if(action)timer=setTimeout(()=>{suppress=true;action.click();},550);}
 },true);
 document.addEventListener("pointermove",e=>{if(start&&Math.hypot(e.clientX-start.x,e.clientY-start.y)>12)cancel();},true);
 document.addEventListener("pointercancel",()=>{cancel();start=null;},true);
 document.addEventListener("pointerup",e=>{
  cancel();if(!start)return;
  const dx=e.clientX-start.x,dy=e.clientY-start.y;
  if(start.target.closest(".detail-tabs")&&Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5){
   const tabs=Array.from(start.target.closest(".detail-tabs").querySelectorAll("button"));const i=tabs.findIndex(t=>t.getAttribute("aria-selected")==="true");tabs[i+(dx<0?1:-1)]?.click();suppress=true;
  }
  start=null;
 },true);
 document.addEventListener("click",e=>{if(suppress&&e.isTrusted){e.preventDefault();e.stopImmediatePropagation();suppress=false;}},true);
})();
