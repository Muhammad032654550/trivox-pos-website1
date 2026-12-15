(function(){
"use strict";
var KEY="1432",ROUTE="#trivox-admin";
var DEFAULT={version:"",date:"",notes:"",apk:"",size:"",minAndroid:"",phone:"",whatsapp:"",email:"",address:"",hours:"",social:{},announce:{on:false,text:"",link:""},theme:{},pre:{},sections:{},seo:{},maint:{},footer:"",hero:{},plans:[],faq:[],shots:[],history:[],keyHash:""};
var CFG=DEFAULT;
var $=function(i){return document.getElementById(i)};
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

/* ---------- config rendering ---------- */
var HERO0={};
var SECS=[["features","Features"],["backup","Online backup"],["how","How it works"],["reports","Reports"],["uses","Business types"],["faq","FAQ"],["contact","Contact"],["cta","Closing call to action"]];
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
  var sh=c.shots||[],st=$("shotTrack");st.textContent="";$("shots").hidden=!sh.length;
  sh.forEach(function(u){var f=el("div",null,"phf"),i=document.createElement("img");i.src=u;i.alt="TRIVOX POS screenshot";i.loading="lazy";f.appendChild(i);st.appendChild(f)});
  /* plans */
  var pl=c.plans||[],pg=$("planGrid");pg.textContent="";$("plans").hidden=!pl.length;
  pl.forEach(function(p){var d=el("div",null,"plan rv in"+(p.featured?" f":""));d.appendChild(el("h3",p.name));var pr=el("div",p.price,"pr");if(p.period)pr.appendChild(el("small"," "+p.period));d.appendChild(pr);var u=el("ul");(p.features||[]).forEach(function(f){u.appendChild(el("li",f))});d.appendChild(u);var b=el("a","Get started","btn "+(p.featured?"p":"g"));b.href="#contact";d.appendChild(b);pg.appendChild(d)});
  /* faq */
  if((c.faq||[]).length){var fl=$("faqList");fl.textContent="";c.faq.forEach(function(q){var d=el("details",null,"rv in");d.appendChild(el("summary",q.q));d.appendChild(el("p",q.a));fl.appendChild(d)})}
}
function load(){
  fetch("config.json?t="+Date.now(),{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){CFG=Object.assign({},DEFAULT,j)}).catch(function(){}).then(function(){render();fillAdmin()});
}

window.addEventListener("message",function(e){if(!PREVIEW||e.source!==parent||!e.data||!e.data.tvx)return;CFG=Object.assign({},DEFAULT,e.data.cfg);render()});

/* ---------- admin ---------- */
var amsg=$("amsg"),workHist=[],workShots=[];
function say(t,e){amsg.textContent=t;amsg.className="msg"+(e?" e":"")}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k)||"";localStorage.setItem(k,v)}catch(e){return""}}
function sha(t){return crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return("0"+x.toString(16)).slice(-2)}).join("")})}
function repoNorm(t){return String(t||"").trim().replace(/^https?:\/\/(www\.)?github\.com\//i,"").replace(/\.git$/i,"").replace(/\/+$/,"").split("/").slice(0,2).join("/")}
function V(id,x){var n=$(id);if(x===undefined)return n.value.trim();n.value=x||""}
function plansToText(p){return(p||[]).map(function(x){return[x.name,x.price,x.period||"",(x.features||[]).join("; "),x.featured?"*":""].join(" | ")}).join("\n")}
function textToPlans(t){return t.split("\n").map(function(l){var a=l.split("|").map(function(x){return x.trim()});if(!a[0]||!a[1])return null;return{name:a[0],price:a[1],period:a[2]||"",features:(a[3]||"").split(";").map(function(x){return x.trim()}).filter(Boolean),featured:a[4]==="*"}}).filter(Boolean)}
function faqToText(f){return(f||[]).map(function(x){return x.q+" | "+x.a}).join("\n")}
function textToFaq(t){return t.split("\n").map(function(l){var i=l.indexOf("|");if(i<1)return null;var q=l.slice(0,i).trim(),a=l.slice(i+1).trim();return q&&a?{q:q,a:a}:null}).filter(Boolean)}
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
  V("se",se.title);V("sd",se.desc);$("mn").checked=!!mt.on;V("mt",mt.text);
  var sb=$("secBox");sb.textContent="";SECS.forEach(function(p){var l=el("label",null,"ck");var i=document.createElement("input");i.type="checkbox";i.checked=sc[p[0]]!==false;i.setAttribute("data-sec",p[0]);l.appendChild(i);l.appendChild(document.createTextNode(" "+p[1]));sb.appendChild(l)});
  workHist=(c.history||[]).slice();workShots=(c.shots||[]).slice();
  listUI("hiList",workHist,function(x){return"Version "+x.version+(x.date?" · "+fmtDate(x.date):"")});
  listUI("shList",workShots,null,true);
  V("gr",ls("tvx_repo"));V("gb",ls("tvx_br")||"main");V("gt",ls("tvx_tok"));
  dash();
  $("cur").textContent=c.version?"Live now: version "+c.version+(c.date?" ("+fmtDate(c.date)+")":""):"Nothing published yet.";
  $("relHint").textContent="Keep the version unchanged to update only notes or other settings.";
}
document.querySelectorAll(".tab").forEach(function(t){t.onclick=function(){document.querySelectorAll(".tab").forEach(function(x){x.classList.toggle("on",x===t)});document.querySelectorAll(".pane").forEach(function(p){p.classList.toggle("on",p.getAttribute("data-p")===t.getAttribute("data-t"))})}});
function route(){
  if(PREVIEW)return;
  $("mnt").hidden=!((CFG.maint||{}).on&&location.hash!==ROUTE);
  var on=location.hash===ROUTE,a=$("adm");a.classList.toggle("on",on);a.setAttribute("aria-hidden",on?"false":"true");
  if(!on)return;var ok=false;try{ok=sessionStorage.getItem("tvx")==="1"}catch(e){}
  $("gate").style.display=ok?"none":"";$("panel").style.display=ok?"":"none";
  if(!ok)setTimeout(function(){$("key").focus()},50);
}
$("unlock").onclick=function(){
  var k=$("key").value.trim();
  var chk=CFG.keyHash?sha(k).then(function(h){return h===CFG.keyHash}):Promise.resolve(k===KEY);
  chk.then(function(ok){if(ok){try{sessionStorage.setItem("tvx","1")}catch(e){}$("key").value="";$("gmsg").textContent="";route()}else $("gmsg").textContent="That key is not correct. Check it and try again."});
};
$("key").addEventListener("keydown",function(e){if(e.key==="Enter")$("unlock").click()});
$("logout").onclick=function(){try{sessionStorage.removeItem("tvx")}catch(e){}location.hash="#top";route()};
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
    theme:{accent:$("c1").value==="#1f6bff"?"":$("c1").value,glow:$("c2").value==="#5ce1ff"?"":$("c2").value},pre:{on:$("pe").checked,once:$("po").checked,sub:V("ps")},sections:secState(),seo:{title:V("se"),desc:V("sd")},maint:{on:$("mn").checked,text:V("mt")},footer:V("ft"),
    plans:textToPlans(V("pl")),faq:textToFaq(V("fq")),shots:workShots.concat(newShots||[]),history:hist.slice(0,8),keyHash:old.keyHash||""};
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
    return putFile(repo,br,tok,"config.json",btoa(unescape(encodeURIComponent(JSON.stringify(cfg,null,2)+"\n"))),"Update TRIVOX POS site").then(function(){CFG=cfg;render();fillAdmin();$("apk").value="";$("shf").value="";$("lnk").value="";$("nk").value="";say("Published. GitHub Pages takes about a minute to update the live site.")});
  }).catch(function(e){
    var m=(e&&e.message)||"Something went wrong.";
    if(e&&e.status===401)m="GitHub rejected the token. Create a new one with Contents write access.";
    say(m,1);
  }).then(function(){btn.disabled=false});
};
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
