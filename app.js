(function(){
"use strict";
var KEY="1432",ROUTE="#trivox-admin";
var DEFSHOTS=[{src:"shots/floor-tables.jpg",title:"Floor & tables",desc:"A live floor map with table status, open bills and a QR code for every table."},{src:"shots/kitchen-display.jpg",title:"Kitchen display",desc:"Orders reach each station with colour timers, so nothing waits too long."},{src:"shots/menu-stock.jpg",title:"Menu & stock",desc:"SKUs, categories, low-stock alerts, reorder slips, shelf labels and Excel, CSV or JSON export."},{src:"shots/reports.jpg",title:"Reports",desc:"Daily pulse, net profit, average ticket, tender mix and your top-selling items."},{src:"shots/staff-signin.jpg",title:"Staff sign-in",desc:"Quick-switch staff or enter a 4-digit PIN. Cloud backups restore automatically on a new device."}];
var DEFAULT={repo:"",fx:{},shots:DEFSHOTS,version:"",date:"",notes:"",apk:"",size:"",minAndroid:"",phone:"",whatsapp:"",email:"",address:"",hours:"",social:{},announce:{on:false,text:"",link:""},theme:{},pre:{},sections:{},seo:{},maint:{},footer:"",hero:{},plans:[],faq:[],history:[],keyHash:""};
var CFG=DEFAULT;
/* failsafe: never leave a black screen, even if files are out of date */
setTimeout(function(){var p=document.getElementById("pre");if(p&&p.parentNode)p.parentNode.removeChild(p);document.body.classList.remove("loading")},9000);
var STUB=document.createElement("div");
var $=function(i){return document.getElementById(i)||STUB};
var PREVIEW=location.hash==="#preview";
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
function el(t,x,c){var e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e}
function okUrl(u){return typeof u==="string"&&u.indexOf("https://")===0}
function fmtDate(d){if(!d)return"";var t=new Date(d);return isNaN(t)?"":t.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}

/* ---------- preloader ---------- */
var PS={};try{PS=JSON.parse(localStorage.getItem("tvx_pre")||"{}")}catch(e){}
var seen=false;try{seen=sessionStorage.getItem("tvx_seen")==="1"}catch(e){}
if(PS.sub)$("preSub").textContent=PS.sub;
var skipPre=PREVIEW||PS.on===false||(PS.once&&seen);
var pre=$("pre"),word=$("preWord"),bar=$("preBar"),log=$("preLog");
var GL="01<>/\\[]{}#%$*ABCDEFXVTRIOX";
function scramble(){
  var target=word.getAttribute("data-text"),i=0,frame=0;
  var t=setInterval(function(){
    frame++;
    if(frame%5===0&&i<target.length)i++;
    var s=target.slice(0,i);
    for(var k=i;k<target.length;k++)s+=GL.charAt(Math.floor(Math.random()*GL.length));
    word.textContent=s;
    if(i>=target.length){clearInterval(t);word.textContent=target}
  },45);
}
var lines=["> booting terminal","> loading catalog","> syncing cloud backup","> system ready"];
var pct=0,minDone=false,loaded=document.readyState==="complete",li=0;
function tick(){
  var cap=(minDone&&loaded)?100:90;
  pct=Math.min(cap,pct+(cap-pct)*.08+.6);
  bar.style.width=pct+"%";$("prePct").textContent=Math.round(pct)+"%";
  var n=Math.min(lines.length-1,Math.floor(pct/26));
  if(n!==li||!log.textContent.trim()){li=n;log.textContent=lines[n]}
  if(pct>=99.5){finish();return}
  requestAnimationFrame(tick);
}
function finish(){
  bar.style.width="100%";log.textContent=lines[lines.length-1];
  setTimeout(function(){pre.classList.add("done");document.body.classList.remove("loading")},350);
  setTimeout(function(){if(pre.parentNode)pre.parentNode.removeChild(pre)},1600);
}
if(reduce||skipPre){pre.parentNode.removeChild(pre);document.body.classList.remove("loading")}
else{try{sessionStorage.setItem("tvx_seen","1")}catch(e){}scramble();tick();setTimeout(function(){minDone=true},2300);if(!loaded)window.addEventListener("load",function(){loaded=true});setTimeout(function(){loaded=true},6000)}

/* ---------- scroll progress + reveal + spotlight ---------- */
var prog=$("prog"),tt=$("totop");
addEventListener("scroll",function(){var h=document.documentElement;prog.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+"%";tt.classList.toggle("on",h.scrollTop>700)},{passive:true});
var items=document.querySelectorAll(".rv,.dash");
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
  items.forEach(function(n){io.observe(n)});
}else items.forEach(function(n){n.classList.add("in")});
document.querySelectorAll(".fc").forEach(function(c){c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")})});

/* ---------- hero particle network ---------- */
(function(){
  var cv=$("net");if(!cv||reduce)return;var cx=cv.getContext("2d"),W,H,P=[],mx=-999,my=-999;
  function size(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;var n=Math.min(70,Math.floor(W/18));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35})}
  size();addEventListener("resize",size);
  cv.parentNode.addEventListener("pointermove",function(e){var r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
  function draw(){
    cx.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){var a=P[i];a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
      cx.fillStyle="#7fb5ff";cx.fillRect(a.x,a.y,2,2);
      for(var j=i+1;j<P.length;j++){var b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<120){cx.strokeStyle="rgba(92,160,255,"+(1-d/120)*.35+")";cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
      var dm=Math.hypot(a.x-mx,a.y-my);if(dm<150){cx.strokeStyle="rgba(92,225,255,"+(1-dm/150)*.6+")";cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(mx,my);cx.stroke()}}
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ---------- SEO ---------- */
function esc(t){return String(t==null?"":t).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function normUrl(u){u=String(u||"").trim();if(!u)return"";if(!/^https?:\/\//i.test(u))u="https://"+u;return u.replace(/[?#].*$/,"").replace(/\/?$/,"/")}
function autoSite(){return /^https?:$/.test(location.protocol)&&!/claude\.ai|claudeusercontent/i.test(location.hostname)?location.origin+location.pathname.replace(/[^\/]*$/,""):""}
function absUrl(u,src){return /^https?:/i.test(src)?src:u+src.replace(/^\.?\//,"")}
function ldGraph(c,u){
  var se=c.seo||{},faq=[].slice.call(document.querySelectorAll("#faqList details")).map(function(d){return{"@type":"Question","name":d.querySelector("summary").textContent,"acceptedAnswer":{"@type":"Answer","text":d.querySelector("p").textContent}}});
  var desc=se.desc||DOC.d,shots=nshots(c.shots).map(function(x){return absUrl(u,x.src)});
  var app={"@type":"SoftwareApplication","@id":u+"#app","name":"TRIVOX POS","applicationCategory":"BusinessApplication","operatingSystem":"Android","description":desc,"url":u,"image":u+"og-image.png","screenshot":shots};
  if(c.version)app.softwareVersion=c.version;if(okUrl(c.apk))app.downloadUrl=c.apk;if(c.minAndroid)app.operatingSystem="Android "+c.minAndroid+"+";
  var org={"@type":"Organization","@id":u+"#org","name":se.name||"TRIVOX","url":u,"logo":u+"icon-512.png"};
  if(c.phone)org.contactPoint={"@type":"ContactPoint","telephone":c.phone,"contactType":"customer support"};
  var so=c.social||{},sa=["facebook","instagram","youtube","tiktok"].map(function(k){return so[k]}).filter(okUrl);if(sa.length)org.sameAs=sa;
  var g=[app,org,{"@type":"WebSite","name":"TRIVOX POS","url":u}];
  if(faq.length)g.push({"@type":"FAQPage","mainEntity":faq});
  return{"@context":"https://schema.org","@graph":g};
}
function seoBlock(c,u){
  var se=c.seo||{},t=se.title||DOC.t,d=se.desc||DOC.d,img=u+"og-image.png",idx=se.index!==false,L=[];
  L.push("<title>"+esc(t)+"</title>");L.push('<meta name="description" content="'+esc(d)+'">');
  L.push('<meta name="robots" content="'+(idx?"index,follow,max-image-preview:large":"noindex,nofollow")+'">');
  L.push('<link rel="canonical" href="'+esc(u)+'">');
  L.push('<meta property="og:type" content="website">','<meta property="og:site_name" content="TRIVOX POS">','<meta property="og:url" content="'+esc(u)+'">','<meta property="og:title" content="'+esc(t)+'">','<meta property="og:description" content="'+esc(d)+'">','<meta property="og:image" content="'+esc(img)+'">','<meta property="og:image:width" content="1200">','<meta property="og:image:height" content="630">');
  L.push('<meta name="twitter:card" content="summary_large_image">','<meta name="twitter:title" content="'+esc(t)+'">','<meta name="twitter:description" content="'+esc(d)+'">','<meta name="twitter:image" content="'+esc(img)+'">');
  if(se.gsc)L.push('<meta name="google-site-verification" content="'+esc(se.gsc)+'">');
  if(se.bing)L.push('<meta name="msvalidate.01" content="'+esc(se.bing)+'">');
  L.push('<script type="application/ld+json" id="ld">'+JSON.stringify(ldGraph(c,u)).replace(/</g,"\\u003c")+"<\/script>");
  return L.join("\n");
}
function seoRuntime(c){
  if(PREVIEW)return;var se=c.seo||{},u=normUrl(se.url)||autoSite();if(!u)return;
  var l=document.querySelector('link[rel=canonical]');if(!l){l=document.createElement("link");l.rel="canonical";document.head.appendChild(l)}l.href=u;
  var r=document.querySelector('meta[name=robots]');if(r)r.content=se.index===false?"noindex,nofollow":"index,follow,max-image-preview:large";
  var ld=$("ld");if(ld)try{ld.textContent=JSON.stringify(ldGraph(c,u))}catch(e){}
}

/* ---------- effects ---------- */
(function(){
  var fine=window.matchMedia&&matchMedia("(pointer:fine)").matches;
  /* word reveal */
  document.querySelectorAll("h2.rv:not([id])").forEach(function(h){
    var t=h.textContent.trim().split(/\s+/);h.textContent="";
    t.forEach(function(w,i){var sp=el("span",null,"w"),n=el("i",w);n.style.setProperty("--i",i);sp.appendChild(n);h.appendChild(sp);h.appendChild(document.createTextNode(" "))})});
  /* counters */
  var cn=document.querySelectorAll("[data-count]");
  function count(n){var to=+n.getAttribute("data-count"),t0=null;if(reduce){n.textContent=to;return}
    function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1300);n.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
  if("IntersectionObserver" in window){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);io2.unobserve(e.target)}})},{threshold:.6});cn.forEach(function(n){io2.observe(n)})}else cn.forEach(count);
  if(reduce||!fine)return;
  /* cursor glow */
  var g=$("cglow"),gx=0,gy=0,gr=0;
  addEventListener("pointermove",function(e){gx=e.clientX;gy=e.clientY;g.style.opacity=1;if(!gr)gr=requestAnimationFrame(function(){g.style.transform="translate3d("+gx+"px,"+gy+"px,0)";gr=0})},{passive:true});
  document.addEventListener("pointerleave",function(){g.style.opacity=0});
  /* hero orb parallax */
  addEventListener("scroll",function(){var y=Math.min(scrollY,900),o=document.querySelector(".orb");if(o)o.style.marginBottom=(-y*.18)+"px"},{passive:true});
  /* card + screen tilt */
  document.querySelectorAll(".fc").forEach(function(c){
    c.addEventListener("pointerenter",function(){if(FXT)c.classList.add("tilting")});
    c.addEventListener("pointermove",function(e){if(!FXT)return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform="perspective(900px) rotateX("+(-y*8)+"deg) rotateY("+(x*8)+"deg) translateY(-4px)"});
    c.addEventListener("pointerleave",function(){c.classList.remove("tilting");c.style.transform=""})});
  var sw=document.querySelector(".swin");
  if(sw){sw.addEventListener("pointermove",function(e){if(!FXT)return;var r=sw.getBoundingClientRect();sw.style.setProperty("--ty",(((e.clientX-r.left)/r.width-.5)*5)+"deg");sw.style.setProperty("--tx",(-((e.clientY-r.top)/r.height-.5)*4)+"deg")});sw.addEventListener("pointerleave",function(){sw.style.setProperty("--tx","0deg");sw.style.setProperty("--ty","0deg")})}
  /* magnetic buttons */
  document.querySelectorAll(".mag").forEach(function(b){
    b.addEventListener("pointermove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.18)+"px,"+((e.clientY-r.top-r.height/2)*.3-2)+"px)"});
    b.addEventListener("pointerleave",function(){b.style.transform=""})});
})();

/* ---------- gallery controls + lightbox ---------- */
(function(){
  function step(d){if(showGo&&showN>1)showGo((showI+d+showN)%showN)}
  $("shPrev").onclick=function(e){e.stopPropagation();step(-1)};
  $("shNext").onclick=function(e){e.stopPropagation();step(1)};
  var lb=$("lb");
  function lbShow(){var x=showList[showI];if(!x)return;$("lbi").src=x.src;$("lbi").alt=x.title||"";$("lbc").textContent=(x.title||"")+(x.desc?" · "+x.desc:"");lb.hidden=false}
  var sw=document.querySelector(".swin")||STUB,sx=null,moved=false;
  sw.addEventListener("pointerdown",function(e){sx=e.clientX;moved=false});
  sw.addEventListener("pointerup",function(e){if(sx===null)return;var dx=e.clientX-sx;sx=null;if(Math.abs(dx)>50){step(dx<0?1:-1);moved=true}});
  sw.addEventListener("click",function(){if(moved){moved=false;return}lbShow()});
  lb.addEventListener("click",function(){lb.hidden=true});
  addEventListener("keydown",function(e){
    if(!lb.hidden){if(e.key==="Escape")lb.hidden=true;if(e.key==="ArrowRight"){step(1);lbShow()}if(e.key==="ArrowLeft"){step(-1);lbShow()}}
  });
  /* mobile download bar */
  var mc=$("mcta"),dlS=$("download");
  addEventListener("scroll",function(){var y=scrollY,r=dlS?dlS.getBoundingClientRect():null,near=r&&r.top<innerHeight*.8&&r.bottom>0;mc.classList.toggle("on",y>600&&!near)},{passive:true});
  /* nav scroll-spy */
  if("IntersectionObserver" in window){
    var links={};document.querySelectorAll("nav a.l").forEach(function(a){links[a.getAttribute("href")]=a});
    var sp=new IntersectionObserver(function(es){es.forEach(function(e){var a=links["#"+e.target.id];if(a)a.classList.toggle("act",e.isIntersecting)})},{rootMargin:"-45% 0px -50% 0px"});
    ["features","shots","backup","how","faq","contact"].forEach(function(id){var n=$(id);if(n)sp.observe(n)});
  }
})();

/* ---------- config rendering ---------- */
var HERO0={};
var SECS=[["stats","Numbers strip"],["features","Features"],["shots","Screens gallery"],["backup","Online backup"],["how","How it works"],["reports","Reports"],["uses","Business types"],["faq","FAQ"],["contact","Contact"],["cta","Closing call to action"]];
var DOC={t:document.title,d:(document.querySelector("meta[name=description]")||{}).content||""};
function link(t,u,c){var a=el("a",t,c);a.href=u;a.rel="noopener";a.target="_blank";return a}
function render(){
  var c=CFG,v=c.version||"",h=c.hero||{};
  document.querySelectorAll("[data-ver]").forEach(function(n){n.textContent=v?"Latest version "+v+(c.date?" · "+fmtDate(c.date):""):""});
  document.querySelectorAll("[data-ver-long]").forEach(function(n){n.textContent=v?"Latest version "+v+(c.date?" · released "+fmtDate(c.date):""):"Latest version"});
  $("featHead").textContent=v?"TRIVOX POS "+v+": everything a counter needs":"Latest TRIVOX POS: everything a counter needs";
  if(!HERO0.t){HERO0={t:$("heroTitle").textContent,s:$("heroSub").textContent,g:$("heroTag").textContent}}
  $("heroTitle").textContent=h.title||HERO0.t;$("heroSub").textContent=h.sub||HERO0.s;$("heroTag").textContent=h.tag||HERO0.g;
  var an=c.announce||{},ann=$("ann");
  if(an.on&&an.text){$("annText").textContent=an.text;var al=an.link||"#download";$("annLink").href=(al.charAt(0)==="#"||okUrl(al))?al:"#download";ann.hidden=false;document.body.classList.add("hasann")}
  else{ann.hidden=true;document.body.classList.remove("hasann")}
  var m=$("dMeta"),a=$("dAct"),hi=$("hist");m.textContent="";a.textContent="";hi.textContent="";
  $("dTitle").textContent=v?"TRIVOX POS "+v:"First release coming soon";
  $("dNotes").textContent=c.notes||"";
  [["Version",v],["Released",fmtDate(c.date)],["Size",c.size],["Needs Android",c.minAndroid&&c.minAndroid+" or newer"]].forEach(function(p){if(!p[1])return;var d=el("div");d.appendChild(el("b",p[1]));d.appendChild(document.createTextNode(p[0]));m.appendChild(d)});
  if(okUrl(c.apk)){var l=el("a","Download APK","btn p");l.href=c.apk;l.rel="noopener";a.appendChild(l)}
  else a.appendChild(el("span","The download will appear here as soon as it is published.","small"));
  (c.history||[]).forEach(function(x){if(!x||!x.version)return;var r=el("div");r.appendChild(el("span","Version "+x.version+(x.date?" · "+fmtDate(x.date):"")));if(okUrl(x.apk)){var k=el("a","Download");k.href=x.apk;k.rel="noopener";r.appendChild(k)}hi.appendChild(r)});
  /* theme, sections, seo, maintenance, footer */
  var th=c.theme||{};if(th.accent)document.documentElement.style.setProperty("--blue",th.accent);else document.documentElement.style.removeProperty("--blue");
  if(th.glow)document.documentElement.style.setProperty("--cyan",th.glow);else document.documentElement.style.removeProperty("--cyan");
  var sc=c.sections||{};SECS.forEach(function(p){var n=$(p[0]);if(!n)return;var off=sc[p[0]]===false;n.hidden=off;var nl=document.querySelector('nav a.l[href="#'+p[0]+'"]');if(nl)nl.hidden=off});
  var se=c.seo||{};document.title=se.title||DOC.t;var md=document.querySelector('meta[name=description]');if(md)md.setAttribute("content",se.desc||DOC.d);
  var mt=c.maint||{};$("mntText").textContent=mt.text||"We are making improvements and will be back soon.";$("mnt").hidden=!(mt.on&&location.hash!==ROUTE);
  if(c.footer)$("fText").textContent=c.footer;
  $("fPhone").textContent=c.phone||"Number coming soon";var fm=$("fMail");fm.hidden=!c.email;if(c.email){fm.textContent=c.email;fm.href="mailto:"+c.email}
  var pr=c.pre||{};try{localStorage.setItem("tvx_pre",JSON.stringify({on:pr.on!==false,once:!!pr.once,sub:pr.sub||""}))}catch(e){}
  /* contact */
  var act=$("cAct"),inf=$("cInfo");act.textContent="";inf.textContent="";
  if(c.phone){$("cPhone").textContent=c.phone;var tel=el("a","Call now","btn p");tel.href="tel:"+c.phone.replace(/[^\d+]/g,"");act.appendChild(tel)}else $("cPhone").textContent="Number coming soon";
  var wa=String(c.whatsapp||"").replace(/\D/g,"");if(wa)act.appendChild(link("WhatsApp","https://wa.me/"+wa,"btn g"));
  function card(k,node){var d=el("div");d.appendChild(el("small",k));d.appendChild(node);inf.appendChild(d)}
  if(c.email){var e=el("a",c.email);e.href="mailto:"+c.email;card("Email",e)}
  if(c.address)card("Address",el("span",c.address));
  if(c.hours)card("Opening hours",el("span",c.hours));
  ["cSocial","fSocial"].forEach(function(id){var b=$(id);b.textContent="";var so=c.social||{};[["Facebook","facebook"],["Instagram","instagram"],["YouTube","youtube"],["TikTok","tiktok"]].forEach(function(p){if(okUrl(so[p[1]]))b.appendChild(link(p[0],so[p[1]]))})});
  /* shots */
  var list=nshots(c.shots);buildShow(list);
    var fx=c.fx||{};$("net").style.display=fx.net===false?"none":"";$("cglow").classList.toggle("off",fx.glow===false);FXT=fx.tilt!==false;
  /* plans */
  var pl=c.plans||[],pg=$("planGrid");pg.textContent="";$("plans").hidden=!pl.length;
  pl.forEach(function(p){var d=el("div",null,"plan rv in"+(p.featured?" f":""));d.appendChild(el("h3",p.name));var pr=el("div",p.price,"pr");if(p.period)pr.appendChild(el("small"," "+p.period));d.appendChild(pr);var u=el("ul");(p.features||[]).forEach(function(f){u.appendChild(el("li",f))});d.appendChild(u);var b=el("a","Get started","btn "+(p.featured?"p":"g"));b.href="#contact";d.appendChild(b);pg.appendChild(d)});
  /* faq */
  if((c.faq||[]).length){var fl=$("faqList");fl.textContent="";c.faq.forEach(function(q){var d=el("details",null,"rv in");d.appendChild(el("summary",q.q));d.appendChild(el("p",q.a));fl.appendChild(d)})}
}
var FXT=true,showT,showI=0,showKey="",showGo=null,showN=0,showList=[];
function nshots(a){return(a||[]).map(function(x,i){return typeof x==="string"?{src:x,title:"Screen "+(i+1),desc:""}:x}).filter(function(x){return x&&x.src})}
function buildShow(list){
  $("shots").hidden=!list.length||(CFG.sections||{}).shots===false;
  var key=JSON.stringify(list);if(key===showKey)return;showKey=key;
  var tabs=$("shotTabs"),stage=$("shotStage"),dots=$("shotDots");tabs.textContent="";stage.textContent="";dots.textContent="";clearInterval(showT);if(!list.length)return;
  list.forEach(function(x,i){
    var b=el("button",x.title||"Screen "+(i+1),"stab");b.type="button";b.setAttribute("role","tab");b.appendChild(el("i"));b.onclick=function(){go(i)};tabs.appendChild(b);
    var im=document.createElement("img");im.src=x.src;im.alt=x.title||"TRIVOX POS screen";if(i)im.loading="lazy";im.onerror=function(){stage.setAttribute("data-err","1");console.warn("TRIVOX: picture not found: "+x.src)};im.onload=function(){stage.removeAttribute("data-err")};stage.appendChild(im);var d=el("button");d.type="button";d.setAttribute("aria-label","Show screen "+(i+1));d.onclick=function(){go(i)};dots.appendChild(d)});
  function go(i){showI=i;var bs=tabs.children,is=stage.children;for(var k=0;k<bs.length;k++){bs[k].classList.remove("on");is[k].classList.toggle("on",k===i);dots.children[k].classList.toggle("on",k===i)}
    void tabs.offsetWidth;bs[i].classList.add("on");$("shotDesc").textContent=list[i].desc||"";$("shotCnt").textContent=(i+1)+" / "+list.length;
    clearInterval(showT);if(!reduce&&list.length>1)showT=setInterval(function(){if(document.querySelector(".show:hover"))return;go((showI+1)%list.length)},5000)}
  showGo=go;showN=list.length;showList=list;
  go(0);
}
function load(){
  fetch("config.json?t="+Date.now(),{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){CFG=Object.assign({},DEFAULT,j)}).catch(function(){}).then(function(){render();fillAdmin();seoRuntime(CFG)});
}

window.addEventListener("message",function(e){if(!PREVIEW||e.source!==parent||!e.data||!e.data.tvx)return;CFG=Object.assign({},DEFAULT,e.data.cfg);render()});

/* ---------- admin ---------- */
var amsg=$("amsg"),workHist=[],workShots=[];
function say(t,e){amsg.textContent=t;amsg.className="msg"+(e?" e":"")}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k)||"";localStorage.setItem(k,v)}catch(e){return""}}
function sha(t){return crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return("0"+x.toString(16)).slice(-2)}).join("")})}
function repoNorm(t){return String(t||"").trim().replace(/^https?:\/\/(www\.)?github\.com\//i,"").replace(/\.git$/i,"").replace(/\/+$/,"").split("/").slice(0,2).join("/")}
function detectRepo(){var h=location.hostname;if(!/\.github\.io$/i.test(h))return"";var o=h.split(".")[0],seg=location.pathname.split("/").filter(Boolean)[0];return(seg&&!/\.\w+$/.test(seg))?o+"/"+seg:o+"/"+o+".github.io"}
function conn(){var c=$("conn"),repo=repoNorm($("gr").value),tok=$("gt").value.trim();if(repo&&tok){c.textContent="GitHub: saved on this device ("+repo+")";c.className="conn ok"}else{c.textContent="GitHub: not set up yet";c.className="conn no"}}
function saveConn(){ls("tvx_repo",repoNorm($("gr").value));ls("tvx_br",$("gb").value.trim());ls("tvx_tok",$("gt").value.trim());conn()}
function V(id,x){var n=$(id);if(x===undefined)return n.value.trim();n.value=x||""}
function plansToText(p){return(p||[]).map(function(x){return[x.name,x.price,x.period||"",(x.features||[]).join("; "),x.featured?"*":""].join(" | ")}).join("\n")}
function textToPlans(t){return t.split("\n").map(function(l){var a=l.split("|").map(function(x){return x.trim()});if(!a[0]||!a[1])return null;return{name:a[0],price:a[1],period:a[2]||"",features:(a[3]||"").split(";").map(function(x){return x.trim()}).filter(Boolean),featured:a[4]==="*"}}).filter(Boolean)}
function faqToText(f){return(f||[]).map(function(x){return x.q+" | "+x.a}).join("\n")}
function textToFaq(t){return t.split("\n").map(function(l){var i=l.indexOf("|");if(i<1)return null;var q=l.slice(0,i).trim(),a=l.slice(i+1).trim();return q&&a?{q:q,a:a}:null}).filter(Boolean)}
function shotsUI(){
  var box=$("shList");box.textContent="";
  if(!workShots.length){box.appendChild(el("div","No screens yet.","hint"));return}
  workShots.forEach(function(x,i){
    var r=el("div",null,"hr"),sp=el("span"),im=document.createElement("img");im.src=x.pv||x.src;im.alt="";sp.appendChild(im);
    var col=el("div");col.style.display="grid";col.style.gap="6px";
    var ti=document.createElement("input");ti.value=x.title||"";ti.placeholder="Caption";ti.oninput=function(){x.title=ti.value};
    var de=document.createElement("input");de.value=x.desc||"";de.placeholder="Short description";de.oninput=function(){x.desc=de.value};
    col.appendChild(ti);col.appendChild(de);sp.appendChild(col);
    var bx=el("span"),up=el("button","Up");up.onclick=function(){if(i){var t=workShots[i];workShots[i]=workShots[i-1];workShots[i-1]=t;shotsUI()}};
    var rm=el("button","Remove");rm.onclick=function(){workShots.splice(i,1);shotsUI()};bx.appendChild(up);bx.appendChild(rm);r.appendChild(sp);r.appendChild(bx);box.appendChild(r)});
}
function listUI(id,arr,label,thumb){
  var box=$(id);box.textContent="";
  if(!arr.length){box.appendChild(el("div","Nothing here yet.","hint"));return}
  arr.forEach(function(it,i){var r=el("div",null,"hr"),sp=el("span");
    if(thumb){var im=document.createElement("img");im.src=it;im.alt="";sp.appendChild(im);sp.appendChild(el("span",it.split("/").pop()))}else sp.textContent=label(it);
    var b=el("button","Remove");b.onclick=function(){arr.splice(i,1);listUI(id,arr,label,thumb)};r.appendChild(sp);r.appendChild(b);box.appendChild(r)});
}
function fillAdmin(){
  var c=CFG,so=c.social||{},an=c.announce||{},h=c.hero||{};
  V("ver",c.version);V("and",c.minAndroid);V("nt",c.notes);V("ph",c.phone);V("wa",c.whatsapp);V("em",c.email);V("hr",c.hours);V("ad",c.address);
  V("sf",so.facebook);V("si",so.instagram);V("sy",so.youtube);V("st",so.tiktok);
  $("an").checked=!!an.on;V("at",an.text);V("al",an.link);V("ht",h.tag);V("hh",h.title);V("hs",h.sub);
  V("pl",plansToText(c.plans));V("fq",faqToText(c.faq));
  var th=c.theme||{},pr=c.pre||{},sc=c.sections||{},se=c.seo||{},mt=c.maint||{};
  $("c1").value=th.accent||"#1f6bff";$("c2").value=th.glow||"#5ce1ff";$("pe").checked=pr.on!==false;$("po").checked=!!pr.once;V("ps",pr.sub);V("ft",c.footer);
  V("se",se.title);V("sd",se.desc);V("su",se.url||autoSite());V("sn",se.name);V("gsc",se.gsc);V("gf",se.gscFile);V("bg",se.bing);$("ix").checked=se.index!==false;$("mn").checked=!!mt.on;V("mt",mt.text);
  var sb=$("secBox");sb.textContent="";SECS.forEach(function(p){var l=el("label",null,"ck");var i=document.createElement("input");i.type="checkbox";i.checked=sc[p[0]]!==false;i.setAttribute("data-sec",p[0]);l.appendChild(i);l.appendChild(document.createTextNode(" "+p[1]));sb.appendChild(l)});
  workHist=(c.history||[]).slice();workShots=nshots(c.shots).map(function(x){return Object.assign({},x)});
  listUI("hiList",workHist,function(x){return"Version "+x.version+(x.date?" · "+fmtDate(x.date):"")});
  shotsUI();
  V("gr",ls("tvx_repo")||c.repo||detectRepo());V("gb",ls("tvx_br")||"main");V("gt",ls("tvx_tok"));if(V("gr"))ls("tvx_repo",repoNorm(V("gr")));
  var fx=c.fx||{};$("fxn").checked=fx.net!==false;$("fxg").checked=fx.glow!==false;$("fxt").checked=fx.tilt!==false;conn();
  apkShow();dash();
  $("cur").textContent=c.version?"Live now: version "+c.version+(c.date?" ("+fmtDate(c.date)+")":""):"Nothing published yet.";
  $("relHint").textContent="Keep the version unchanged to update only notes or other settings.";
}
document.querySelectorAll(".tab").forEach(function(t){t.onclick=function(){document.querySelectorAll(".tab").forEach(function(x){x.classList.toggle("on",x===t)});document.querySelectorAll(".pane").forEach(function(p){p.classList.toggle("on",p.getAttribute("data-p")===t.getAttribute("data-t"))})}});
function route(){
  if(PREVIEW)return;
  $("mnt").hidden=!((CFG.maint||{}).on&&location.hash!==ROUTE);
  var on=location.hash===ROUTE,a=$("adm");a.classList.toggle("on",on);a.setAttribute("aria-hidden",on?"false":"true");
  if(!on)return;var ok=false;try{ok=sessionStorage.getItem("tvx")==="1"||(+ls("tvx_auth")>Date.now())}catch(e){}
  $("gate").style.display=ok?"none":"";$("panel").style.display=ok?"":"none";
  if(!ok)setTimeout(function(){$("key").focus()},50);
}
$("unlock").onclick=function(){
  var k=$("key").value.trim();
  var chk=CFG.keyHash?sha(k).then(function(h){return h===CFG.keyHash}):Promise.resolve(k===KEY);
  chk.then(function(ok){if(ok){try{sessionStorage.setItem("tvx","1")}catch(e){}if($("rem").checked)ls("tvx_auth",String(Date.now()+30*864e5));$("key").value="";$("gmsg").textContent="";route()}else $("gmsg").textContent="That key is not correct. Check it and try again."});
};
$("key").addEventListener("keydown",function(e){if(e.key==="Enter")$("unlock").click()});
$("logout").onclick=function(){try{sessionStorage.removeItem("tvx")}catch(e){}ls("tvx_auth","0");location.hash="#top";route()};
$("ci").onchange=function(){var f=this.files[0];if(!f)return;f.text().then(function(t){CFG=Object.assign({},DEFAULT,JSON.parse(t));render();fillAdmin();say("Config imported. Review it, then publish.")}).catch(function(){say("That file is not a valid config.json.",1)})};

function secState(){var o={};document.querySelectorAll("[data-sec]").forEach(function(i){if(!i.checked)o[i.getAttribute("data-sec")]=false});return o}
function build(apk,size,newShots){
  var v=V("ver"),old=CFG,hist=workHist.slice();
  if(old.version&&v&&old.version!==v&&okUrl(old.apk)&&!hist.some(function(x){return x.version===old.version}))hist.unshift({version:old.version,date:old.date,apk:old.apk});
  var same=!v||v===old.version,nk=V("nk");
  var cfg={version:v||old.version,date:same&&!apk?old.date:new Date().toISOString().slice(0,10),notes:V("nt"),apk:apk||(same?old.apk:""),size:size||(same?old.size:""),minAndroid:V("and"),
    phone:V("ph"),whatsapp:V("wa").replace(/\D/g,""),email:V("em"),address:V("ad"),hours:V("hr"),
    social:{facebook:V("sf"),instagram:V("si"),youtube:V("sy"),tiktok:V("st")},
    announce:{on:$("an").checked,text:V("at"),link:V("al")},hero:{tag:V("ht"),title:V("hh"),sub:V("hs")},
    repo:repoNorm(V("gr")),fx:{net:$("fxn").checked,glow:$("fxg").checked,tilt:$("fxt").checked},theme:{accent:$("c1").value==="#1f6bff"?"":$("c1").value,glow:$("c2").value==="#5ce1ff"?"":$("c2").value},pre:{on:$("pe").checked,once:$("po").checked,sub:V("ps")},sections:secState(),seo:{title:V("se"),desc:V("sd"),url:normUrl(V("su")),name:V("sn"),gsc:V("gsc"),gscFile:V("gf"),bing:V("bg"),index:$("ix").checked},maint:{on:$("mn").checked,text:V("mt")},footer:V("ft"),
    plans:textToPlans(V("pl")),faq:textToFaq(V("fq")),shots:workShots.map(function(x){return{src:x.src,title:x.title||"",desc:x.desc||""}}).concat(newShots||[]),history:hist.slice(0,8),keyHash:old.keyHash||""};
  if(nk&&nk.length>=4)return sha(nk).then(function(h){cfg.keyHash=h;return cfg});
  return Promise.resolve(cfg);
}
function badLinks(){var ids=["sf","si","sy","st"];for(var i=0;i<ids.length;i++){var x=V(ids[i]);if(x&&!okUrl(x))return"Social links must start with https://"}return""}
$("prev").onclick=function(){build("", "",[]).then(function(c){CFG=c;render();say("Previewing on the live page. Nothing is saved yet. Press Publish to keep it.")})};
$("dlc").onclick=function(){
  var lk=V("lnk");if(lk&&!okUrl(lk))return say("The link must start with https://",1);
  var bl=badLinks();if(bl)return say(bl,1);
  build(lk,"",[]).then(function(c){var b=new Blob([JSON.stringify(c,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="config.json";a.click();say("config.json downloaded. Upload it to your repository to apply it. New screenshots need the token method.")});
};
function gh(path,opt,tok,base){
  opt.headers=Object.assign({Authorization:"Bearer "+tok,Accept:"application/vnd.github+json"},opt.headers||{});
  var host=base||"https://api.github.com";return fetch(host+path,opt).then(function(r){return r.text().then(function(t){var j={};try{j=JSON.parse(t)}catch(e){}if(!r.ok)throw{status:r.status,message:j.message||("HTTP "+r.status)};return j})},function(){throw{net:true,message:"Could not reach "+host.replace("https://","")+". Open the admin from your github.io site (not the preview link or a file on your computer), check that github.com opens on this device, and turn off any VPN or ad blocker for this page."}});
}
function putFile(repo,br,tok,path,b64,msg){
  var p="/repos/"+repo+"/contents/"+path;
  return gh(p+"?ref="+encodeURIComponent(br),{},tok).catch(function(e){if(e.status===404)return{};throw e}).then(function(cur){
    var b={message:msg,content:b64,branch:br};if(cur.sha)b.sha=cur.sha;return gh(p,{method:"PUT",body:JSON.stringify(b)},tok)});
}
function b64File(f){return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(String(r.result).split(",")[1])};r.onerror=rej;r.readAsDataURL(f)})}
$("pub").onclick=function(){
  var repo=repoNorm(V("gr")),br=V("gb")||"main",tok=V("gt"),v=V("ver"),f=$("apk").files[0],lk=V("lnk"),shs=Array.prototype.slice.call($("shf").files),btn=$("pub");
  if(!/^[\w.-]+\/[\w.-]+$/.test(repo))return say("Repository not recognised. In the GitHub & security tab enter your GitHub username, a slash, then the repository name. Example: ali123/trivox-pos",1);
  if(!tok)return say("Paste your GitHub token in the GitHub & security tab, or use Download config.json.",1);
  if((f||lk)&&!v)return say("Enter a version number for the new file.",1);
  if(lk&&!okUrl(lk))return say("The link must start with https://",1);
  var bl=badLinks();if(bl)return say(bl,1);
  ls("tvx_repo",repo);ls("tvx_br",br);ls("tvx_tok",tok);
  btn.disabled=true;say("Working…");
  var step;
  if(f){var tag="v"+v;
    step=gh("/repos/"+repo+"/releases",{method:"POST",body:JSON.stringify({tag_name:tag,name:"TRIVOX POS "+v,body:V("nt")})},tok)
      .catch(function(e){if(e.status===422)return gh("/repos/"+repo+"/releases/tags/"+tag,{},tok);throw e})
      .then(function(rel){say("Uploading APK…");return gh("/repos/"+repo+"/releases/"+rel.id+"/assets?name="+encodeURIComponent("TRIVOX-POS-"+v+".apk"),{method:"POST",headers:{"Content-Type":"application/vnd.android.package-archive"},body:f},tok,"https://uploads.github.com")})
      .then(function(as){return{url:as.browser_download_url,size:(f.size/1048576).toFixed(1)+" MB"}})
      .catch(function(e){
        if(!(e&&e.net))throw e;
        say("Release upload is blocked here. Saving the APK in your repository instead…");
        var pth="downloads/TRIVOX-POS-"+v+".apk";
        return b64File(f).then(function(b){return putFile(repo,br,tok,pth,b,"Add APK "+v)}).then(function(){return{url:new URL(pth,location.href.split("#")[0]).href,size:(f.size/1048576).toFixed(1)+" MB"}});
      });
  }else step=Promise.resolve({url:lk,size:""});
  var added=[];
  step.then(function(r){
    var chain=Promise.resolve();
    shs.forEach(function(sf,i){chain=chain.then(function(){say("Uploading screenshot "+(i+1)+" of "+shs.length+"…");var name="shots/"+Date.now()+"-"+i+"-"+sf.name.replace(/[^\w.-]/g,"_");return b64File(sf).then(function(b){return putFile(repo,br,tok,name,b,"Add screenshot")}).then(function(){added.push(name)})})});
    return chain.then(function(){return build(r.url,r.size,added)});
  }).then(function(cfg){
    say("Saving site settings…");
    return putFile(repo,br,tok,"config.json",btoa(unescape(encodeURIComponent(JSON.stringify(cfg,null,2)+"\n"))),"Update TRIVOX POS site").then(function(){CFG=cfg;render();fillAdmin();$("apk").value="";$("shf").value="";$("lnk").value="";$("nk").value="";return pushSeo(repo,br,tok,cfg).then(function(done){say("Published"+(done?" and SEO files updated":"")+". GitHub Pages takes about a minute to update the live site."+(done?"":" Add your website address in SEO & status to create the sitemap."))},function(e){say("Published, but the SEO files could not be updated: "+((e&&e.message)||"error"),1)})});
  }).catch(function(e){
    var m=(e&&e.message)||"Something went wrong.";
    if(e&&e.status===401)m="GitHub rejected the token. Create a new one with Contents write access.";
    say(m,1);
  }).then(function(){btn.disabled=false});
};

/* remove APK */
function apkShow(){$("apkNow").textContent=CFG.apk?CFG.apk:"No APK is live on the site."}
function delFile(repo,br,tok,url){
  var m=url.match(/\/releases\/download\/([^\/]+)\/([^\/?#]+)/);
  if(m){var tag=decodeURIComponent(m[1]),name=decodeURIComponent(m[2]);
    return gh("/repos/"+repo+"/releases/tags/"+encodeURIComponent(tag),{},tok).then(function(r){var a=(r.assets||[]).filter(function(x){return x.name===name})[0];if(!a)return;return gh("/repos/"+repo+"/releases/assets/"+a.id,{method:"DELETE"},tok)})}
  var base=location.href.split("#")[0].replace(/[^\/]*$/,"");
  if(url.indexOf(base)===0){var path=decodeURIComponent(url.slice(base.length).split("?")[0]);
    return gh("/repos/"+repo+"/contents/"+path+"?ref="+encodeURIComponent(br),{},tok).then(function(cur){return gh("/repos/"+repo+"/contents/"+path,{method:"DELETE",body:JSON.stringify({message:"Remove APK",sha:cur.sha,branch:br})},tok)})}
  return Promise.resolve();
}
$("apkClr").onclick=function(){$("apk").value="";$("lnk").value="";say("Selected file and link cleared.")};
var rmArm=false,rmT;
$("apkRm").onclick=function(){
  var b=this;
  if(!rmArm){rmArm=true;b.textContent="Click again to confirm";clearTimeout(rmT);rmT=setTimeout(function(){rmArm=false;b.textContent="Remove current APK from site"},4000);return}
  rmArm=false;b.textContent="Remove current APK from site";
  var repo=repoNorm(V("gr")),br=V("gb")||"main",tok=V("gt"),old=CFG.apk;
  if(!old)return say("There is no APK on the site to remove.",1);
  if(!tok||!/^[\w.-]+\/[\w.-]+$/.test(repo))return say("To remove it, enter your repository and token in the GitHub & security tab. Or edit config.json and set \"apk\" to an empty value.",1);
  var del=$("apkDel").checked;b.disabled=true;say("Removing…");
  build("","",[]).then(function(cfg){
    cfg.apk="";cfg.size="";
    var p=del?delFile(repo,br,tok,old):Promise.resolve();
    return p.then(function(){return putFile(repo,br,tok,"config.json",btoa(unescape(encodeURIComponent(JSON.stringify(cfg,null,2)+"\n"))),"Remove APK")}).then(function(){CFG=cfg;render();fillAdmin();$("apk").value="";$("lnk").value="";say("APK removed from the site"+(del?" and deleted from GitHub":"")+". The live site updates in about a minute.")});
  }).catch(function(e){say((e&&e.message)||"Something went wrong.",1)}).then(function(){b.disabled=false});
};

/* SEO files */
function pushSeo(repo,br,tok,cfg){
  var se=cfg.seo||{},u=normUrl(se.url);if(!u)return Promise.resolve(false);
  var enc=function(t){return btoa(unescape(encodeURIComponent(t)))},now=new Date().toISOString().slice(0,10),idx=se.index!==false;
  var rob="User-agent: *\n"+(idx?"Allow: /\n":"Disallow: /\n")+"\nSitemap: "+u+"sitemap.xml\n";
  var imgs=nshots(cfg.shots).map(function(x){return"    <image:image><image:loc>"+esc(absUrl(u,x.src))+"</image:loc><image:title>"+esc(x.title||"TRIVOX POS screen")+"</image:title></image:image>"});
  imgs.unshift("    <image:image><image:loc>"+esc(u+"og-image.png")+"</image:loc><image:title>TRIVOX POS</image:title></image:image>");
  var sm='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n  <url>\n    <loc>'+esc(u)+'</loc>\n    <lastmod>'+now+'</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n'+imgs.join("\n")+"\n  </url>\n</urlset>\n";
  var p=putFile(repo,br,tok,"robots.txt",enc(rob),"Update robots.txt").then(function(){return putFile(repo,br,tok,"sitemap.xml",enc(sm),"Update sitemap.xml")});
  var gf=(se.gscFile||"").trim();
  if(/^google[0-9a-f]+\.html$/i.test(gf))p=p.then(function(){return putFile(repo,br,tok,gf,enc("google-site-verification: "+gf),"Add Google verification file")});
  return p.then(function(){return gh("/repos/"+repo+"/contents/index.html?ref="+encodeURIComponent(br),{},tok)}).then(function(cur){
    var html=decodeURIComponent(escape(atob(String(cur.content).replace(/\s/g,""))));
    if(html.indexOf("<!--SEO-START-->")<0||html.indexOf("<!--SEO-END-->")<0)throw{message:"index.html in your repository is an older version without SEO markers. Upload the new index.html first."};
    var out=html.replace(/<!--SEO-START-->[\s\S]*?<!--SEO-END-->/,function(){return"<!--SEO-START-->\n"+seoBlock(cfg,u)+"\n<!--SEO-END-->"});
    return gh("/repos/"+repo+"/contents/index.html",{method:"PUT",body:JSON.stringify({message:"Update SEO tags",content:enc(out),sha:cur.sha,branch:br})},tok);
  }).then(function(){return true});
}
$("seoPush").onclick=function(){$("pub").click()};
/* pictures: auto upload + auto save */
function shrink(f){return new Promise(function(res){
  if(!/^image\/(png|jpeg|webp)$/.test(f.type))return res({blob:f,name:f.name});
  var img=new Image(),u=URL.createObjectURL(f);
  img.onload=function(){var k=Math.min(1,1600/img.naturalWidth),cv=document.createElement("canvas");cv.width=Math.round(img.naturalWidth*k);cv.height=Math.round(img.naturalHeight*k);var cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(img,0,0,cv.width,cv.height);cv.toBlob(function(b){URL.revokeObjectURL(u);res({blob:b||f,name:f.name.replace(/\.\w+$/,"")+".jpg"})},"image/jpeg",.86)};
  img.onerror=function(){res({blob:f,name:f.name})};img.src=u})}
$("shf").onchange=function(){
  var inp=this,files=[].slice.call(inp.files);if(!files.length)return;
  var repo=repoNorm(V("gr")),br=V("gb")||"main",tok=V("gt");
  if(!repo||!tok){inp.value="";return say("Connect GitHub first: open the GitHub & security tab, enter the repository and token, then add the pictures again.",1)}
  var chain=Promise.resolve(),n=files.length,btn=$("pub");btn.disabled=true;
  files.forEach(function(f,i){chain=chain.then(function(){say("Uploading picture "+(i+1)+" of "+n+"…");return shrink(f)}).then(function(r){
    var name="shots/"+Date.now()+"-"+i+"-"+r.name.replace(/[^\w.-]/g,"_");
    return b64File(r.blob).then(function(b){return putFile(repo,br,tok,name,b,"Add screenshot")}).then(function(){workShots.push({src:name,title:r.name.replace(/\.\w+$/,"").replace(/[-_]+/g," "),desc:"",pv:URL.createObjectURL(r.blob)});shotsUI()})})});
  chain.then(function(){inp.value="";btn.disabled=false;say("Pictures uploaded. Saving to your site…");btn.click()}).catch(function(e){btn.disabled=false;inp.value="";say("Picture upload failed: "+((e&&e.message)||"unknown error"),1)});
};
$("shSave").onclick=function(){$("pub").click()};
$("seoCheck").onclick=function(){
  var u=normUrl(V("su"))||autoSite();if(!u)return say("Enter your website address first.",1);
  say("Checking…");var out=[];
  function chk(name,test){return fetch(u+name+"?t="+Date.now(),{cache:"no-store"}).then(function(r){if(!r.ok){out.push("✗ "+name+": not found (HTTP "+r.status+"). Upload it, or press Save & update SEO files.");return}return r.text().then(function(t){out.push(test(t))})},function(){out.push("✗ "+name+": could not be loaded from "+u+name+". Check the address, that the site is live, and that this admin is opened from the same site.")})}
  chk("sitemap.xml",function(t){if(/YOURNAME/.test(t))return"✗ sitemap.xml still has the placeholder address. Press Save & update SEO files.";if(t.indexOf("<urlset")<0)return"✗ sitemap.xml is not a valid sitemap file.";var m=t.match(/<loc>([^<]+)<\/loc>/);return m&&m[1]===u?"✓ sitemap.xml is live and lists "+u:"✗ sitemap.xml lists "+(m?m[1]:"no page")+" but your address is "+u+". Press Save & update SEO files."})
  .then(function(){return chk("robots.txt",function(t){return/Disallow:\s*\/\s*$/m.test(t)?"✗ robots.txt blocks search engines. Tick “Allow Google…” and update SEO files.":t.indexOf(u+"sitemap.xml")>-1?"✓ robots.txt is live and points to the sitemap":"✗ robots.txt does not point to your sitemap. Press Save & update SEO files."})})
  .then(function(){var bad=out.some(function(x){return x.charAt(0)==="✗"});say(out.join("\n")+(bad?"":"\n\nAll good. In Search Console submit just: sitemap.xml"),bad)});
};

/* github connection: enter once */
["gr","gb","gt"].forEach(function(id){$(id).addEventListener("input",saveConn)});
$("gtest").onclick=function(){
  saveConn();var repo=repoNorm($("gr").value),tok=$("gt").value.trim();
  if(!repo||!tok)return say("Enter the repository and the token first.",1);
  say("Testing…");
  gh("/repos/"+repo,{},tok).then(function(r){var w=r.permissions&&r.permissions.push===false;say(w?"Connected to "+r.full_name+", but this token cannot write. Set Contents to Read and write.":"Connected to "+r.full_name+". Saved on this device, so you will not need to enter it again.",w)}).catch(function(e){say((e&&e.status===404)?"Repository not found, or the token does not cover it. Check the name and the token's repository access.":(e&&e.message)||"Could not connect.",1)});
};
$("gforget").onclick=function(){ls("tvx_tok","");$("gt").value="";conn();say("Token removed from this device.")};

/* dashboard */
function dash(){
  var c=CFG,g=$("dg");if(!g)return;g.textContent="";
  var cs=(JSON.stringify(c).length/1024).toFixed(1)+" KB";
  var hidden=Object.keys(c.sections||{}).length;
  [["Live version",c.version||"None"],["Last published",fmtDate(c.date)||"Never"],["Screenshots",(c.shots||[]).length],["Pricing plans",(c.plans||[]).length],["Old versions",(c.history||[]).length],["Hidden sections",hidden],["Site status",(c.maint||{}).on?"Maintenance":"Online"],["Config size",cs]].forEach(function(p){var d=el("div",null,"dc");d.appendChild(el("small",p[0]));d.appendChild(el("b",String(p[1])));g.appendChild(d)});
  var repo=repoNorm(V("gr")||ls("tvx_repo")),h=$("dgHint");
  if(!/^[\w.-]+\/[\w.-]+$/.test(repo)){h.textContent="Add your repository in GitHub & security to see APK download numbers.";return}
  fetch("https://api.github.com/repos/"+repo+"/releases").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(rs){
    var n=0;rs.forEach(function(r){(r.assets||[]).forEach(function(a){n+=a.download_count||0})});
    var d=el("div",null,"dc");d.appendChild(el("small","APK downloads (all versions)"));d.appendChild(el("b",String(n)));g.appendChild(d);h.textContent="";
  }).catch(function(){h.textContent="Could not read download numbers. The repository must be public."});
}
$("qrf").onclick=dash;
$("qcp").onclick=function(){var u=location.href.split("#")[0];(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){say("Site link copied.")}).catch(function(){say(u)})};
/* live preview */
var pvm=$("pvm"),pvf=$("pvf"),pvT;
function pvSend(){if(pvm.hidden||!pvf.contentWindow)return;build("","",[]).then(function(c){pvf.contentWindow.postMessage({tvx:1,cfg:c},"*")})}
function pvOpen(){pvm.hidden=false;pvf.src=location.href.split("#")[0]+"#preview";if(pvf.contentWindow&&pvf.src.indexOf("#preview")>-1)setTimeout(pvSend,300)}
pvf.addEventListener("load",function(){setTimeout(pvSend,350)});
$("pvb").onclick=pvOpen;$("qpv").onclick=pvOpen;$("pvx").onclick=function(){pvm.hidden=true};$("pvr").onclick=pvSend;
pvm.querySelectorAll("[data-w]").forEach(function(b){b.onclick=function(){pvf.style.width=b.getAttribute("data-w")}});
$("panel").addEventListener("input",function(){clearTimeout(pvT);pvT=setTimeout(pvSend,400)});
$("panel").addEventListener("change",function(){clearTimeout(pvT);pvT=setTimeout(pvSend,400)});
addEventListener("keydown",function(e){if(e.key==="Escape"&&!pvm.hidden)pvm.hidden=true});
addEventListener("hashchange",route);route();load();
})();
