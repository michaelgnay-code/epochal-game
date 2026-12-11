const MONTHS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fmt = iso => { const [y,m,d]=iso.split("-").map(Number); return `${MONTHS[m-1]} ${d}, ${y}`; };
const $ = s => document.querySelector(s);
const KEY="epochal.rounds.v3.";
const ICONS={"MLB":"⚾","NBA":"🏀","NCAA":"🏀","NCAA Football":"🏈","NFL":"🏈","Boxing":"🥊","Soccer":"⚽","Olympics":"🏅","Track":"🏃","Horse Racing":"🏇","Tennis":"🎾","Golf":"⛳","Swimming":"🏊"};
const SIDES=["before","after"];
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = {
  get(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } },
  set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
};
function mulberry(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function prepare(i){
  const p=PUZZLES[i];
  const evs=p.events.map((e,j)=>({...e,id:"e"+j,year:+e.d.slice(0,4),icon:ICONS[e.tag]||"🏆",side:e.d<p.anchor.date?"before":"after"})).sort((a,b)=>a.d<b.d?-1:1);
  const rnd=mulberry(i*7919+13); const order=evs.map(e=>e.id);
  for(let n=order.length-1;n>0;n--){ const j=Math.floor(rnd()*(n+1)); [order[n],order[j]]=[order[j],order[n]]; }
  if(order.every((id,x)=>id===evs[x].id)) order.push(order.shift());
  return {i,scene:p.scene,anchor:p.anchor,evs,order,byId:Object.fromEntries(evs.map(e=>[e.id,e]))};
}
function todayIndex(){
  const n=new Date(); const days=Math.floor((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(2026,0,1))/86400000);
  return ((days%PUZZLES.length)+PUZZLES.length)%PUZZLES.length;
}

/* ---------- state + rules ---------- */
let G, token=0;
function newGame(i){
  const P=prepare(i); token++;
  G={P,screen:"home",phase:"pick",side:null,at:null,year:"",picks:[],done:false};
  const s=store.get(KEY+i);
  if(s && Array.isArray(s.picks) && s.picks.length<=7 && s.picks.every(x=>x&&SIDES.includes(x.z)&&Number.isInteger(x.at)&&typeof x.year==="string")){
    G.picks=s.picks; G.done=!!(s.done&&s.picks.length===7);
  }
}
/* the first `count` events, on their true side, in true date order */
const placed = (side,count) => { const seen=G.P.order.slice(0,count); return G.P.evs.filter(e=>e.side===side&&seen.includes(e.id)).map(e=>e.id); };
const callOk = k => G.picks[k].z===G.P.byId[G.P.order[k]].side;
const calls = (n=G.picks.length) => G.picks.slice(0,n).filter((_,k)=>callOk(k)).length;
/* each round is judged against the cards that were on the board at that moment */
function results(){
  return G.P.order.map((id,k)=>{
    const e=G.P.byId[id], pk=G.picks[k], side=callOk(k), spot=side&&pk.at===placed(e.side,k+1).indexOf(id), guess=pk.year, year=guess===String(e.year), pts=side+spot+year;
    return {e,side,spot,year,guess,pts,cls:pts===3?"full":pts===0?"none":"part"};
  });
}
const total = (rs=results()) => rs.reduce((n,r)=>n+r.pts,0);
const RANKS=[
 {min:0,label:"0-3",title:"Time-Zone Tourist",blurb:"You wandered in with no map."},
 {min:4,label:"4-7",title:"Trivia Night Regular",blurb:"You know the big moments. The dates are another story."},
 {min:8,label:"8-11",title:"Sports Bar Historian",blurb:"You win most arguments over wings, and lose the ones about years."},
 {min:12,label:"12-15",title:"Hall of Fame Voter",blurb:"Your ballot carries weight. A few cards slipped past you."},
 {min:16,label:"16-20",title:"Chief Archivist",blurb:"Dates, sides and order, nearly all of it locked down."},
 {min:21,label:"21",title:"Living Almanac",blurb:"A flawless timeline. Nobody argues with you anymore."}
];
const rankOf = n => [...RANKS].reverse().find(r=>n>=r.min);
function save(){
  const rec={picks:G.picks,done:G.done};
  if(G.done) rec.score=total();
  store.set(KEY+G.P.i,rec);
}

/* ---------- rail pieces ---------- */
const sceneBox = () => `<div class="scene">${SCENES[G.P.scene]()}</div>`;
function anchorNode(date){ const a=G.P.anchor; return `<div class="node anchor" data-key="anchor"><span class="orb">★</span><div class="medal"><span>Anchor event${date?" · "+fmt(a.date):""}</span><b>${a.name}</b></div></div>`; }
function railHTML(list){ return `<div class="tl"><div class="rail"><i class="comet"></i><i class="comet c2"></i></div><div class="end">↑ The past</div>${list}<div class="end">↓ The future</div></div>`; }
function tops(){ const m={}; document.querySelectorAll("#board [data-key]").forEach(el=>m[el.dataset.key]=el.getBoundingClientRect().top); return m; }
function glide(el,was,ms=750){
  if(was==null||calm()) return;
  const dy=was-el.getBoundingClientRect().top;
  if(Math.abs(dy)>2) el.animate([{transform:`translateY(${dy}px)`,zIndex:5},{transform:"none",zIndex:5}],{duration:ms,easing:"cubic-bezier(.45,0,.15,1)"});
}
function paintRail(html){ const prev=tops(); $("#board").innerHTML=html; document.querySelectorAll("#board [data-key]").forEach(el=>glide(el,prev[el.dataset.key])); }
function showNode(id){
  const el=document.querySelector(`#board [data-key="${id}"]`); if(!el) return;
  const b=el.getBoundingClientRect(), dock=$("#dock"), floor=innerHeight-(matchMedia("(min-width:880px)").matches?10:(dock?dock.offsetHeight+20:10));
  if(b.top<90||b.bottom>floor) scrollBy({top:b.top-Math.max(96,(floor-b.height)/2),behavior:calm()?"auto":"smooth"});
}
function burst(id,n){
  const el=document.querySelector(`#board [data-key="${id}"]`); if(!el||!n||calm()) return;
  const cols=["#FFC53D","#43C6FF","#FF7A5C","#46E08A","#fff"];
  for(let i=0;i<n;i++){ const s=document.createElement("i"); s.className="spark"; const a=Math.random()*6.283, d=40+Math.random()*150;
    s.style.cssText=`--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d*.6}px;background:${cols[i%5]}`; el.appendChild(s); setTimeout(()=>s.remove(),1000); }
}

/* ---------- home ---------- */
function renderHome(){
  const a=G.P.anchor, label=G.done?"See my result":G.picks.length===7?"Tally my score":G.picks.length?"Resume":"▶ Begin";
  $("#stage").innerHTML=`<div class="home">
    <p class="tagline-top">7 events · before or after · bonuses paid at the end</p>
    <section class="howto"><h2>How to play</h2><ol>
      <li><span>Each puzzle has one <b>anchor event</b> from history. Seven sports moments arrive <b>one at a time</b>.</span></li>
      <li><span>Call each one: did it happen <b>before or after</b> the anchor? A right call is <b>1 point</b>, shown right away.</span></li>
      <li><span>Every round, also pick its <b>exact spot</b> on the timeline and guess the <b>year</b>. Each is a bonus point.</span></li>
      <li><span>Bonus points stay <b>sealed until the end</b>, then they are all scored and awarded. A perfect game is <b>21</b>.</span></li>
    </ol></section>
    <section class="hero">${sceneBox()}<div class="txt"><div class="label">Today's anchor</div><h2>${a.name}</h2><p>${a.blurb}</p></div></section>
    <button class="btn go" id="start">${label}</button>
  </div>`;
}

/* ---------- the seven calls ---------- */
function renderPlay(){
  $("#stage").innerHTML=`<div style="display:grid;gap:14px;grid-template-columns:minmax(0,1fr)">
    <div class="hud" id="hud"></div>
    <div class="play">
      <div class="left">
        <div class="mini">${sceneBox()}<div class="cap"><span>ANCHOR EVENT</span>${G.P.anchor.name}</div></div>
        <div id="promptwrap" style="order:1"></div>
        <div class="dock" id="dock"></div>
      </div>
      <div class="board" id="board"></div>
    </div></div>`;
  startRound();
}
function renderHud(count,bump){
  const pips=G.P.order.map((_,k)=>`<i class="pip ${k<count?(callOk(k)?"full":"none"):k===count?"now":""}"></i>`).join("");
  const cur=G.phase==="pick"?Math.min(7,count+1):Math.max(1,count);
  $("#hud").innerHTML=`<button class="homebtn" id="home" aria-label="Back to the rules">⌂</button><div class="mid"><div class="count">Event ${cur} of 7</div><div class="pips">${pips}</div></div><div class="scorebox${bump?" bump":""}"><div class="count">Score</div><b>${calls(count)}</b></div>`;
}
function playedNode(id,opt={}){
  const e=G.P.byId[id], ok=callOk(G.P.order.indexOf(id));
  return `<div class="node ${e.side} ${ok?"full":"none"}${opt.landed?" landed":""}" data-key="${id}"><span class="orb">${e.icon}</span><button class="plate nomark" data-open aria-expanded="false"><b>${e.t}</b><span class="mark">${ok?"✓ +1":"✗"}</span><small>${e.s}</small></button></div>`;
}
function pendingNode(id){ const e=G.P.byId[id]; return `<div class="node pending" data-key="${id}"><span class="orb">${e.icon}</span><div class="plate nomark"><b>${e.t}</b><span>?</span></div></div>`; }
/* count = events already revealed; zone(z) = html for one side */
function callRail(zone){ const wrap=z=>`<div class="zone ${z}">${zone(z)}</div>`; return railHTML(wrap("before")+anchorNode(false)+wrap("after")); }
function pickRail(){
  const k=G.picks.length, e=G.P.byId[G.P.order[k]];
  paintRail(callRail(z=>{
    const ids=placed(z,k);
    const gap=i=>{ const sel=G.side===z&&G.at===i;
      return `<button class="gap${sel?" sel":""}" data-gap="${i}" data-side="${z}" aria-pressed="${sel}" aria-label="${sel?"Selected spot":"Place it "+z+", spot "+(i+1)+" of "+(ids.length+1)}"><span class="orb">${sel?e.icon:"+"}</span><span class="slotlbl">${sel?e.t:ids.length?"Place here":"Place it "+z}</span></button>`; };
    return gap(0)+ids.map((id,i)=>playedNode(id)+gap(i+1)).join("");
  }));
}
const ready = () => !!G.side && G.at!==null;
function pickDock(){
  const b=z=>`<button class="choice" data-choose="${z}" aria-pressed="${G.side===z}">${z==="before"?"↑ Before":"After ↓"}</button>`;
  const say=!G.side?`Before or after <b>${G.P.anchor.short}</b>?`:G.at===null?`Now tap its <b>exact spot</b> on the ${G.side} side.`:`<b>${G.side==="before"?"Before":"After"}</b> it is. Add a year for a bonus point.`;
  $("#dock").innerHTML=`<div class="say" aria-live="polite">${say}</div>
    <div class="choices">${b("before")}${b("after")}</div>
    <div class="controls"><label class="yearbox">Year bonus<input id="year" inputmode="numeric" maxlength="4" placeholder="YEAR" autocomplete="off" aria-label="Year guess" value="${G.year}"></label>
    <button class="btn${ready()?" go":""}" id="lock" ${ready()?"":"disabled"}>${ready()?"Lock it in":!G.side?"Make your call":"Pick a spot"}</button></div>`;
}
function startRound(){
  G.phase="pick"; G.side=null; G.at=null; G.year="";
  const e=G.P.byId[G.P.order[G.picks.length]];
  renderHud(G.picks.length);
  $("#promptwrap").innerHTML=`<article class="prompt" id="prompt"><div class="in"><div class="grip" data-grip>⋮⋮ drag or call it ⋮⋮</div><div class="icon">${e.icon}</div><div class="label">${e.tag}</div><h2>${e.t}</h2><p>${e.s}</p></div></article>`;
  pickRail(); pickDock();
}
/* a side button: the spot is only filled in when that side has just one possible spot */
function choose(z){
  if(G.screen!=="play"||G.phase!=="pick") return;
  if(G.side!==z){ G.side=z; G.at=placed(z,G.picks.length).length?null:0; }
  pickRail(); pickDock();
  if(G.at===null) document.querySelector(`#board .gap[data-side="${z}"]`)?.scrollIntoView({block:"nearest",behavior:calm()?"auto":"smooth"});
}
function chooseSpot(z,i){ if(G.screen!=="play"||G.phase!=="pick") return; G.side=z; G.at=i; pickRail(); pickDock(); }
function lock(){
  if(G.screen!=="play"||G.phase!=="pick"||!ready()) return;
  const k=G.picks.length, id=G.P.order[k], z=G.side, at=G.at, t=token;
  G.picks.push({z,at,year:G.year}); G.phase="busy"; save(); refreshPicker();
  paintRail(callRail(s=>{ const l=placed(s,k).map(x=>playedNode(x)); if(s===z) l.splice(at,0,pendingNode(id)); return l.join(""); }));
  $("#dock").innerHTML=`<div class="say">Checking the record books…</div>`;
  showNode(id);
  setTimeout(()=>{ if(t===token) reveal(k); },calm()?100:850);
}
function reveal(k){
  const id=G.P.order[k], e=G.P.byId[id], ok=callOk(k), t=token;
  G.phase="reveal";
  paintRail(callRail(s=>placed(s,k+1).map(x=>playedNode(x,{landed:x===id})).join("")));
  $("#dock").innerHTML=`<div class="verdict ${ok?"ok":"no"}" role="status">${ok?"Correct! +1":"Wrong side"}<br>It happened ${e.side}</div>
    <div class="say">Spot and year bonuses are sealed until the end.</div>
    <div class="controls"><button class="btn go" id="next">${k===6?"Tally my score ★":"Next event ▶"}</button></div>`;
  renderHud(k+1,false);
  setTimeout(()=>{ if(t!==token) return; if(ok) renderHud(k+1,true); showNode(id); if(ok) burst(id,22); },calm()?0:760);
}
function next(){
  if(G.phase!=="reveal") return;
  if(G.picks.length===7){ go("final"); return; }
  startRound();
  scrollTo({top:Math.max(0,$("#hud").getBoundingClientRect().top+scrollY-8),behavior:calm()?"auto":"smooth"});
}

const chipsHTML = r => `<span class="chips"><span class="chip ${r.side?"ok":"no"}">${r.side?"✓":"✗"} Call</span><span class="chip ${r.spot?"ok":"no"}">${r.spot?"✓":"✗"} Spot</span><span class="chip ${r.year?"ok":"no"}">${r.year?"✓ Year":`✗ Year${r.guess?" (you: "+r.guess+")":""}`}</span></span>`;

/* ---------- final ---------- */
function renderFinal(){
  const P=G.P, rs=results(), s=total(rs), rk=rankOf(s), fresh=!G.done;
  G.done=true; save();
  const tally=key=>rs.filter(r=>r[key]).length, c=tally("side"), sp=tally("spot"), yr=tally("year");
  const line=(name,v,d)=>`<div style="animation-delay:${d}s"><span>${name}</span><b>${v}</b></div>`;
  $("#stage").innerHTML=`<div style="display:grid;gap:14px;grid-template-columns:minmax(0,1fr)">
    <section class="hero">${sceneBox()}<div class="txt"><div class="label">The anchor happened on</div><div class="bigdate">${fmt(P.anchor.date)}</div><h2>${P.anchor.name}</h2></div></section>
    <section class="card">
      <div class="big"><span id="count">${calm()?s:c}</span><small> ${s===1?"point":"points"}</small></div>
      <div class="sum">${line("Before / after calls",c,.2)}${line("Spot bonus","+"+sp,1)}${line("Year bonus","+"+yr,1.9)}</div>
      <div class="rank" style="animation-delay:0s,2.8s"><div class="rt">Your rank · ${rk.label} points</div><div class="rn">${rk.title}</div><p>${rk.blurb}</p></div>
      <div class="actions"><button class="btn" id="share">Copy my result</button><button class="btn ghost" id="other">Play another puzzle</button><button class="btn ghost" id="home">⌂ Home</button></div>
      <p class="toast" id="toast" role="status"></p>
    </section>
    <p class="kicker">The true timeline · tap a card for details</p>
    <div id="board"></div></div>`;
  const node=(e,i)=>{ const r=rs.find(x=>x.e.id===e.id); return `<div class="node ${e.side} ${r.cls} in" data-key="${e.id}" style="--i:${i}"><span class="orb">${e.icon}</span><button class="plate" data-open aria-expanded="false"><span class="y">${e.year}</span><b>${e.t}</b><span class="pt">+${r.pts}</span>${chipsHTML(r)}<small>${fmt(e.d)}. ${e.s}</small></button></div>`; };
  const nodes=P.evs.map(node), cut=P.evs.filter(e=>e.side==="before").length; nodes.splice(cut,0,anchorNode(true));
  paintRail(railHTML(nodes.join("")));
  if(!calm()){ const t=token, show=(v,ms)=>setTimeout(()=>{ const el=$("#count"); if(el&&t===token) el.textContent=v; },ms); show(c+sp,1200); show(s,2100);
    if(fresh) rs.filter(r=>r.pts>1).forEach((r,i)=>setTimeout(()=>{ if(t===token) burst(r.e.id,r.pts*6); },2400+i*150)); }
  refreshPicker();
}
function shareText(){
  const rs=results(), s=total(rs);
  return `Epochal #${G.P.i+1}\n${G.P.anchor.name}\n${s} points · ${rankOf(s).title}\n${rs.map(r=>["🟥","🟧","🟨","🟩"][r.pts]).join("")}`;
}
async function copyResult(){
  const txt=shareText(), t=$("#toast");
  try{ await navigator.clipboard.writeText(txt); t.textContent="Copied. Paste it anywhere."; }
  catch(e){ t.textContent=txt.replace(/\n/g," | "); }
}
function refreshPicker(){
  $("#pick").innerHTML=PUZZLES.map((p,i)=>{ const r=store.get(KEY+i), done=r&&r.done;
    return `<option value="${i}" ${i===G.P.i?"selected":""}>#${i+1} ${p.anchor.name}${done?` (${r.score} pts)`:""}</option>`; }).join("");
}
function render(){
  token++;
  $("#kicker").textContent=`Puzzle ${G.P.i+1} of ${PUZZLES.length}`;
  $("#app").classList.toggle("wide",G.screen==="play");
  ({home:renderHome,play:renderPlay,final:renderFinal})[G.screen]();
  refreshPicker();
}
function go(screen){ G.screen=screen; render(); scrollTo({top:0}); }

/* ---------- events ---------- */
document.querySelector("h1").addEventListener("click",()=>go("home"));
$("#stage").addEventListener("click",ev=>{
  const hit=s=>ev.target.closest(s);
  if(hit("#start")){ go(G.picks.length===7?"final":"play"); return; }
  if(hit("#home")){ go("home"); return; }
  if(hit("#lock")){ lock(); return; }
  if(hit("#next")){ next(); return; }
  if(hit("#share")){ copyResult(); return; }
  if(hit("#other")){ newGame((G.P.i+1)%PUZZLES.length); render(); scrollTo({top:0}); return; }
  if(hit("[data-choose]")){ choose(hit("[data-choose]").dataset.choose); return; }
  if(hit("[data-gap]")){ const g=hit("[data-gap]"); chooseSpot(g.dataset.side,+g.dataset.gap); return; }
  const p=hit("[data-open]"); if(p) p.setAttribute("aria-expanded",p.classList.toggle("open"));
});
$("#stage").addEventListener("input",ev=>{
  if(ev.target.id!=="year") return;
  G.year=ev.target.value=ev.target.value.replace(/\D/g,"").slice(0,4);
});
$("#stage").addEventListener("keydown",ev=>{ if(ev.target.id==="year"&&ev.key==="Enter") lock(); });
$("#pick").addEventListener("change",e=>{ newGame(+e.target.value); render(); });

/* ---------- dragging ---------- */
let drag=null;
/* where a dragged card is: a specific spot, or just a side of the anchor */
function dropAt(x,y){ const u=document.elementFromPoint(x,y); if(!u) return null; const g=u.closest(".gap[data-gap]"); if(g) return {el:g,z:g.dataset.side,i:+g.dataset.gap}; const zn=u.closest(".zone"); return zn?{el:null,z:zn.classList.contains("before")?"before":"after",i:null}:null; }
function markOver(d){ document.querySelectorAll(".gap.over").forEach(g=>g.classList.remove("over")); d?.el?.classList.add("over"); }
document.addEventListener("pointerdown",ev=>{
  if(!G||G.phase!=="pick"||G.screen!=="play") return;
  if(ev.target.closest(ev.pointerType==="mouse"?"#prompt":"#prompt [data-grip]")) drag={sx:ev.clientX,sy:ev.clientY,x:ev.clientX,y:ev.clientY,el:null};
});
document.addEventListener("pointermove",ev=>{
  if(!drag) return;
  drag.x=ev.clientX; drag.y=ev.clientY;
  if(!drag.el){
    if(Math.hypot(drag.x-drag.sx,drag.y-drag.sy)<6) return;
    const e=G.P.byId[G.P.order[G.picks.length]];
    drag.el=document.createElement("div"); drag.el.className="dragghost"; drag.el.innerHTML=`<i>${e.icon}</i>${e.t}`; document.body.append(drag.el); document.body.classList.add("dragging");
    const scroll=()=>{ if(!drag||!drag.el) return; if(drag.y<110) scrollBy(0,-9); else if(drag.y>innerHeight-110) scrollBy(0,9); requestAnimationFrame(scroll); }; requestAnimationFrame(scroll);
    const d=$("#dock"); if(d) d.style.visibility="hidden";
  }
  ev.preventDefault();
  drag.el.style.left=drag.x+"px"; drag.el.style.top=drag.y+"px";
  markOver(dropAt(drag.x,drag.y));
},{passive:false});
function endDrag(ev,cancel){
  if(!drag) return; const d=drag; drag=null;
  if(!d.el) return;
  d.el.remove(); document.body.classList.remove("dragging");
  const to=cancel?null:dropAt(ev.clientX,ev.clientY), dock=$("#dock"); if(dock) dock.style.visibility="";
  markOver(null); if(!to) return;
  if(to.i===null) choose(to.z); else chooseSpot(to.z,to.i);
}
document.addEventListener("pointerup",ev=>endDrag(ev,false));
document.addEventListener("pointercancel",ev=>endDrag(ev,true));

/* ---------- drifting background ---------- */
(function(){ const r=mulberry(42), pool=Object.values(ICONS); let h="";
  for(let i=0;i<44;i++) h+=`<b style="left:${r()*100}%;top:${r()*100}%;animation-delay:${r()*3}s"></b>`;
  for(let i=0;i<12;i++) h+=`<i style="left:${r()*95}%;font-size:${18+r()*26}px;animation-duration:${22+r()*26}s;animation-delay:${-r()*40}s">${pool[Math.floor(r()*pool.length)]}</i>`;
  $("#sky").innerHTML=h; })();

newGame(todayIndex());
render();
