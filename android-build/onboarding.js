(() => {
 if(!window.Capacitor?.isNativePlatform())return;
 const version="2026-12-22.1", key="bgg.terms.accepted", tourKey="bgg.tour.completed";
 const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const write=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}};
 const terms='<h2>Terms of Use</h2><p>Version '+version+' · Alpha field test</p><p>BlueGreen Guide is an experimental outdoor discovery and planning resource, not an emergency, navigation or safety service. Place information may be incomplete, inaccurate or outdated. Inclusion does not establish legal access or suitability.</p><p>Check official sources, access rules, fees, weather, water quality, tides and other conditions before visiting. Assess your skills, equipment and surroundings. Do not use the app while operating a vehicle or watercraft.</p><p>Third-party maps and directions may be inaccurate and are subject to their own terms. Confirm the destination and lawful access point. Use the app at your own discretion. To the extent permitted by law, the app is provided as is without warranties; its publisher is not responsible for losses arising from reliance on the information. Nothing limits rights that cannot legally be waived.</p>';
 const privacy='<h2>Privacy information</h2><p>Location is used for nearby discovery when permitted. You can change permission in Android settings. Saved places, trips, preferences and onboarding acknowledgment are stored on this device. Clearing app data may remove them. Map, image and navigation providers may receive network requests or destination information and apply their own privacy policies. No account is required for this preview.</p>';
 const dialog=document.createElement("dialog");dialog.className="bgg-onboard";document.body.append(dialog);
 let mode="", index=0, prior=null, target=null;
 const visible=s=>Array.from(document.querySelectorAll(s)).find(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=="hidden");
 const nav=v=>document.querySelector('[data-mobile-view-target="'+v+'"]')?.click();
 const closeDetail=()=>visible("#detailPanel [data-close-detail], #detailPanel .detail-back")?.click();
 const steps=[
 ["explore",".mobile-explore-search-row, input[placeholder*='Search places'], #searchInput","Find your next experience","Search by place, region or activity. Use filters to narrow results."],
 ["explore",".mobile-explore-quick, .mobile-explore-chips, .mobile-explore-intro, [data-mobile-view-target='explore']","Discover water and land","Choose Water or Land to narrow the types of places shown."],
 ["map","#map","Explore the map","Pan, zoom and select markers. Blue is water, green is land; combined markers represent both."],
 ["nearby","#mobileNearbyTitle, #mobileNearbyStatus","Discover nearby places","Allow device location to find nearby places. Distances are straight-line estimates."],
 ["detail",".detail-tabs, #detailPanel","Know before you go","Review verification status, access information and official sources."],
 ["detail",".detail-action-primary, .detail-actions","Get directions","Open a compatible navigation app and confirm the destination."],
 ["saved","[data-saved-tab='places'], .mobile-saved-heading","Plan your next outing","Save places and organize destinations into trips."],
 ["more",".mobile-more-grid, [data-mobile-view-target='more']","Make it yours","Find guides, settings and replay this tour here."]
 ];
 const clear=()=>{target?.classList.remove("bgg-tour-target");target=null;document.body.classList.remove("bgg-tour-active")};
 function show(html,m){mode=m;dialog.innerHTML=html;if(!dialog.open){prior=document.activeElement;dialog.showModal()}dialog.querySelector("button,input")?.focus()}
 function dismiss(){clear();dialog.close();mode="";prior?.focus()}
 function gate(){show('<h2>Discover responsibly.</h2><p>BlueGreen Guide helps you discover outdoor places. Information may be incomplete or unverified. Check official sources and changing conditions, confirm destinations, and assess your own safety.</p><details><summary>Full Terms of Use</summary>'+terms+'</details><details><summary>Privacy information</summary>'+privacy+'</details><label><input type="checkbox" id="bgg-agree"> I have read and agree to the Terms of Use.</label><p role="alert" id="bgg-storage-error"></p><button data-act="agree" disabled>Agree &amp; Continue</button>',"gate")}
 function welcome(){show('<h2>Explore BlueGreen Guide</h2><p>Take a short guided tour of the actual app, or start exploring on your own.</p><button data-act="start">Start tour</button><button data-act="skip">Skip tour</button>',"welcome")}
 function finish(){write(tourKey,"1");dismiss();closeDetail();nav("explore")}
 async function step(i){clear();index=i;const [view,selector,title,copy]=steps[i];if(view==="detail"){if(!visible("#detailPanel")){nav("explore");const place=window.LAUNCH_POINTS?.[0];if(place)window.openLaunchDetail?.(place.id,{focusMap:false})}}else{closeDetail();nav(view)}
 await new Promise(r=>setTimeout(r,250));if(mode!=="tour")return;
 target=visible(selector);if(target){target.scrollIntoView({block:"nearest"});target.classList.add("bgg-tour-target");document.body.classList.add("bgg-tour-active")}
 show('<small>STEP '+(i+1)+' OF '+steps.length+'</small><h2>'+title+'</h2><p>'+copy+'</p><div class="bgg-tour-buttons"><button data-act="skip">Skip</button><button data-act="back" '+(i===0?'disabled':'')+'>Back</button><button data-act="next">'+(i===steps.length-1?'Finish':'Next')+'</button></div>',"tour");
 if(target){const r=target.getBoundingClientRect();dialog.style.setProperty("--tour-top",r.top>innerHeight/2?"12px":"auto");dialog.style.setProperty("--tour-bottom",r.top>innerHeight/2?"auto":"12px")}
 }
 function start(){mode="tour";step(0)}
 dialog.addEventListener("cancel",e=>{e.preventDefault();if(mode==="tour"||mode==="welcome")finish();else if(mode==="info")dismiss()});
 dialog.addEventListener("change",e=>{if(e.target.id==="bgg-agree")dialog.querySelector('[data-act="agree"]').disabled=!e.target.checked});
 dialog.addEventListener("click",e=>{const act=e.target.closest("[data-act]")?.dataset.act;if(act==="agree"){if(!dialog.querySelector("#bgg-agree").checked)return;if(!write(key,version)){dialog.querySelector("#bgg-storage-error").textContent="Unable to save acknowledgment. Please check app storage.";return}welcome()}else if(act==="start")start();else if(act==="skip")finish();else if(act==="back"&&index>0)step(index-1);else if(act==="next"){if(index===steps.length-1)finish();else step(index+1)}else if(act==="close")dismiss()});
 const more=document.querySelector(".mobile-more-panel");if(more){const section=document.createElement("section");section.className="bgg-app-info";section.innerHTML='<h3>App information</h3><button data-info="tour">Replay interactive tour</button><button data-info="terms">Terms of Use</button><button data-info="privacy">Privacy information</button><button data-info="about">About &amp; release information</button>';more.append(section);section.addEventListener("click",e=>{const type=e.target.dataset.info;if(type==="tour")start();else if(type)show((type==="terms"?terms:type==="privacy"?privacy:"<h2>BlueGreen Guide</h2><p>Android 1.2.0-alpha.3 · Preview 3</p><p>Curated outdoor discovery across water and land.</p>")+'<button data-act="close">Close</button>',"info")})}
 if(read(key)!==version)gate();else if(!read(tourKey))welcome();
})();
