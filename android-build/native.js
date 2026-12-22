(() => {
 const cap=window.Capacitor;
 if(!cap?.isNativePlatform()) return;
 const nav=cap.Plugins.BGGNavigation;
 const open=(url)=>{
  const u=new URL(url,location.href);
  const d=u.searchParams.get("destination");
  if(u.hostname==="www.google.com" && u.pathname.startsWith("/maps/dir") && d){
   const [lat,lng]=d.split(",").map(Number);
   nav.open({lat,lng}).catch(()=>alert("Unable to open directions."));
  }else nav.external({url:u.href}).catch(()=>alert("Unable to open link."));
 };
 const original=window.open.bind(window);
 window.open=(url,...args)=>{if(url && /^https?:/i.test(String(url))){open(url);return null;}return original(url,...args);};
 document.addEventListener("click",e=>{
  const a=e.target.closest?.("a[href]");
  if(a && /^https?:/.test(a.href) && new URL(a.href).origin!==location.origin){e.preventDefault();e.stopImmediatePropagation();open(a.href);}
 },true);
 const geo=cap.Plugins.Geolocation;
 if(geo && navigator.geolocation){
  navigator.geolocation.getCurrentPosition=(success,error,options)=>geo.requestPermissions().then(()=>geo.getCurrentPosition(options||{})).then(success).catch(e=>error?.({code:1,message:e.message}));
 }
 cap.Plugins.App?.addListener("backButton",({canGoBack})=>{if(canGoBack)history.back();else cap.Plugins.App.minimizeApp();});
})();
