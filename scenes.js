/* ---------- animated anchor scenes ---------- */
function stars(n,seed,ymax){ const r=mulberry(seed); let h=""; for(let i=0;i<n;i++){ h+=`<circle class="tw" cx="${(r()*600).toFixed(0)}" cy="${(r()*ymax).toFixed(0)}" r="${(r()*1.2+.5).toFixed(1)}" fill="#fff" style="animation-delay:${(r()*3).toFixed(1)}s"/>`; } return h; }
const SV=(inner)=>`<svg viewBox="0 0 600 200" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">${inner}</svg>`;
const SCENES = {
 moon:()=>SV(`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04060f"/><stop offset="1" stop-color="#1b2250"/></linearGradient></defs>
  <rect width="600" height="200" fill="url(#sk)"/>${stars(60,3,150)}
  <circle cx="500" cy="46" r="24" fill="#2f6fd6"/><ellipse cx="493" cy="40" rx="11" ry="7" fill="#3fae6a"/><ellipse cx="508" cy="55" rx="8" ry="5" fill="#3fae6a"/>
  <path d="M0 168 Q150 150 300 165 T600 158 V200 H0Z" fill="#a3a8b5"/><ellipse cx="120" cy="182" rx="30" ry="6" fill="#868b99"/><ellipse cx="450" cy="180" rx="38" ry="7" fill="#868b99"/><ellipse cx="300" cy="188" rx="22" ry="4" fill="#868b99"/>
  <ellipse class="m-du" cx="300" cy="166" rx="34" ry="8" fill="#d5d8e0"/>
  <g transform="translate(300 148)"><g class="m-lm">
    <polygon class="m-fl" points="-6,6 6,6 0,30" fill="#ffb347"/><polygon class="m-fl" points="-3,6 3,6 0,20" fill="#fff3c4"/>
    <line x1="-12" y1="6" x2="-24" y2="18" stroke="#cfd3dc" stroke-width="3"/><line x1="12" y1="6" x2="24" y2="18" stroke="#cfd3dc" stroke-width="3"/>
    <rect x="-27" y="17" width="8" height="3" fill="#cfd3dc"/><rect x="19" y="17" width="8" height="3" fill="#cfd3dc"/>
    <rect x="-15" y="-12" width="30" height="18" rx="3" fill="#d9a441"/><rect x="-9" y="-26" width="18" height="14" rx="7" fill="#e5e7ee"/><rect x="-4" y="-22" width="8" height="5" rx="2" fill="#2a3355"/>
  </g></g>`),
 jfk:()=>SV(`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141c3a"/><stop offset="1" stop-color="#5b4a63"/></linearGradient></defs>
  <rect width="600" height="200" fill="url(#sk)"/>
  <g class="j-cl" opacity=".25"><ellipse cx="0" cy="50" rx="80" ry="12" fill="#fff"/><ellipse cx="40" cy="42" rx="50" ry="10" fill="#fff"/></g>
  <g class="j-cl" opacity=".18" style="animation-delay:-30s"><ellipse cx="0" cy="110" rx="90" ry="11" fill="#fff"/></g>
  <path d="M0 175 Q150 160 300 172 T600 168 V200 H0Z" fill="#0d1226"/>
  <rect x="298" y="14" width="5" height="170" fill="#cfd3dc"/><circle cx="300.5" cy="12" r="5" fill="#f2b705"/>
  <g transform="translate(303 70)">
    ${[0,1,2,3,4,5,6].map(i=>`<rect class="j-st" x="0" y="${i*7}" width="${i<4?96:110}" height="7" fill="${i%2?'#f4f6fa':'#c8323c'}" style="animation-delay:${(i*.18).toFixed(2)}s"/>`).join("")}
    <rect class="j-st" x="0" y="0" width="46" height="28" fill="#27408b"/>
    ${[0,1,2].map(r=>[0,1,2,3].map(c=>`<circle cx="${7+c*11}" cy="${6+r*8}" r="1.5" fill="#fff"/>`).join("")).join("")}
  </g>`),
 pearl:()=>SV(`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#18264f"/><stop offset=".6" stop-color="#9a4f58"/><stop offset="1" stop-color="#f0924a"/></linearGradient></defs>
  <rect width="600" height="200" fill="url(#sk)"/>
  <g class="p-sun"><circle cx="330" cy="128" r="34" fill="#ffd27a"/></g>
  <path d="M0 132 L70 112 L130 128 L200 108 L260 130 L600 130 V140 H0Z" fill="#2b2f4d"/>
  <rect y="132" width="600" height="70" fill="#14214a"/>
  <g class="p-ship" fill="#0a1024"><path d="M70 150 H250 L238 162 H84Z"/><rect x="110" y="136" width="14" height="14"/><rect x="108" y="120" width="4" height="16"/><rect x="150" y="140" width="40" height="10"/><rect x="164" y="124" width="6" height="16"/><rect x="92" y="142" width="14" height="8"/><rect x="204" y="142" width="16" height="8"/></g>
  <g class="p-ship" fill="#0a1024" style="animation-delay:-2s"><path d="M380 154 H540 L530 164 H392Z"/><rect x="420" y="142" width="12" height="12"/><rect x="418" y="128" width="4" height="14"/><rect x="450" y="145" width="36" height="9"/><rect x="462" y="131" width="5" height="14"/></g>
  <g class="p-wv" stroke="#7d93c8" stroke-width="1.5" fill="none" opacity=".6">${[0,1,2].map(r=>`<path d="${Array.from({length:14},(_,i)=>`M${i*60-60} ${172+r*10} q15 -5 30 0 t30 0`).join(" ")}"/>`).join("")}</g>`),
 berlin:()=>SV(`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a17"/><stop offset="1" stop-color="#1c2547"/></linearGradient><linearGradient id="rg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></linearGradient></defs>
  <rect width="600" height="200" fill="url(#sk)"/>${stars(35,9,90)}
  <polygon class="b-ray" points="265,170 335,170 470,10 130,10" fill="url(#rg)"/>
  <rect y="168" width="600" height="32" fill="#0c1022"/>
  ${[0,1,2,3,4].map(i=>{const x=130+i*80;const mid=i===2;return `<g class="${mid?'b-slab':''}"><rect x="${x}" y="64" width="76" height="106" fill="#a9aeb8"/><rect x="${x}" y="64" width="76" height="8" fill="#c4c8d1"/>${i===0?'<path d="M138 100 q20 -20 40 0 t30 10" stroke="#e0457b" stroke-width="5" fill="none"/>':''}${i===1?'<rect x="215" y="110" width="50" height="10" fill="#2fa7d9"/><rect x="222" y="128" width="34" height="8" fill="#f2b705"/>':''}${i===3?'<path d="M382 130 q22 -24 44 0" stroke="#3fb56b" stroke-width="5" fill="none"/>':''}${i===4?'<rect x="540" y="100" width="40" height="10" fill="#e0457b"/>':''}</g>`}).join("")}
  ${[0,1,2,3,4].map(i=>`<g class="b-cr" style="animation-delay:${(i*.13).toFixed(2)}s" fill="#05070f"><circle cx="${268+i*16}" cy="${150-(i%2)*4}" r="5"/><rect x="${264+i*16}" y="155" width="8" height="15" rx="3"/><rect x="${261+i*16}" y="${140-(i%2)*4}" width="3" height="12" transform="rotate(-20 ${262+i*16} 152)"/></g>`).join("")}`),
 challenger:()=>SV(`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2a66"/><stop offset="1" stop-color="#7fb7ec"/></linearGradient><linearGradient id="sm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity=".95"/></linearGradient></defs>
  <rect width="600" height="200" fill="url(#sk)"/>
  <g fill="#ffd54a">${[0,1,2,3,4,5,6].map(i=>`<polygon class="tw" style="animation-delay:${(i*.4).toFixed(1)}s" transform="translate(${60+i*28} ${22+(i%2)*10}) scale(.9)" points="0,-8 2.4,-2.5 8,-2.5 3.5,1.5 5,7.5 0,4 -5,7.5 -3.5,1.5 -8,-2.5 -2.4,-2.5"/>`).join("")}</g>
  <rect y="172" width="600" height="28" fill="#2c6e49"/><rect x="214" y="150" width="8" height="24" fill="#7a808c"/><rect x="204" y="146" width="20" height="4" fill="#7a808c"/>
  <g transform="translate(300 172)"><polygon class="c-tr" points="-36,0 36,0 8,-150 -8,-150" fill="url(#sm)"/></g>
  <g transform="translate(300 166)"><g class="c-rk">
    <polygon class="c-fl" points="-9,0 9,0 0,30" fill="#ffb347"/><polygon class="c-fl" points="-4,0 4,0 0,18" fill="#fff3c4"/>
    <rect x="-6" y="-60" width="12" height="60" fill="#e0792b"/><rect x="-13" y="-50" width="6" height="50" fill="#f1f3f7"/><rect x="7" y="-50" width="6" height="50" fill="#f1f3f7"/>
    <polygon points="-13,-50 -10,-58 -7,-50" fill="#f1f3f7"/><polygon points="7,-50 10,-58 13,-50" fill="#f1f3f7"/>
    <polygon points="-6,-28 -6,-8 -20,2 -6,2" fill="#f1f3f7" opacity=".0"/>
    <path d="M0 -76 L5 -60 H-5Z" fill="#e0792b"/>
  </g></g>`),
 tribute:()=>SV(`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02040c"/><stop offset="1" stop-color="#10193a"/></linearGradient><linearGradient id="bm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8f1ff" stop-opacity=".95"/><stop offset="1" stop-color="#cfe0ff" stop-opacity=".25"/></linearGradient><filter id="bl"><feGaussianBlur stdDeviation="7"/></filter></defs>
  <rect width="600" height="200" fill="url(#sk)"/>${stars(45,5,120)}
  <g class="t-bm"><rect x="262" y="0" width="30" height="176" fill="url(#bm)" filter="url(#bl)" opacity=".7"/><rect x="308" y="0" width="30" height="176" fill="url(#bm)" filter="url(#bl)" opacity=".7"/>
  <rect x="270" y="0" width="14" height="176" fill="url(#bm)"/><rect x="316" y="0" width="14" height="176" fill="url(#bm)"/></g>
  ${Array.from({length:14},(_,i)=>`<circle class="t-pt" cx="${(i<7?277:323)+((i*13)%14)-7}" cy="170" r="1.4" fill="#fff" style="animation-delay:${(i*.5).toFixed(1)}s"/>`).join("")}
  <path d="M0 200 V160 H30 V148 H52 V162 H80 V140 H100 V158 H140 V150 H170 V164 H210 V154 H240 V170 H360 V152 H392 V160 H430 V142 H452 V158 H490 V150 H520 V164 H560 V152 H600 V200Z" fill="#070b1a"/>`),
 nixon:()=>SV(`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2352"/><stop offset=".7" stop-color="#b0566a"/><stop offset="1" stop-color="#f2a65a"/></linearGradient></defs>
  <rect width="600" height="200" fill="url(#sk)"/>
  <rect y="165" width="600" height="35" fill="#26452f"/>
  <g fill="#e9e6df"><rect x="150" y="108" width="300" height="57"/><rect x="230" y="92" width="140" height="16"/><polygon points="230,92 300,66 370,92"/><rect x="262" y="100" width="76" height="65"/></g>
  <g fill="#c9c5ba">${[0,1,2,3,4,5].map(i=>`<rect x="${266+i*13}" y="100" width="5" height="65"/>`).join("")}</g>
  <g fill="#3b4256">${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${162+i*17}" y="122" width="8" height="14"/>`).join("")}${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${326+i*14+ (i>3?0:0)}" y="122" width="7" height="14"/>`).join("")}</g>
  <path d="M0 165 H600" stroke="#1d3626" stroke-width="2"/>
  <g transform="translate(110 150)"><g class="n-he">
    <ellipse cx="0" cy="0" rx="20" ry="10" fill="#2f4b3a"/><rect x="-20" y="-6" width="40" height="5" fill="#eef0f3" opacity=".9"/><rect x="18" y="-6" width="38" height="4" fill="#2f4b3a"/><polygon points="52,-10 60,-10 58,2 54,2" fill="#2f4b3a"/>
    <rect x="-3" y="-14" width="6" height="5" fill="#2f4b3a"/><ellipse class="n-ro" cx="0" cy="-16" rx="46" ry="2.2" fill="#10131c"/>
    <line x1="-14" y1="12" x2="14" y2="12" stroke="#10131c" stroke-width="2"/></g></g>`),
 obama:()=>SV(`<defs><linearGradient id="sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14265e"/><stop offset="1" stop-color="#0c1331"/></linearGradient></defs>
  <rect width="600" height="200" fill="url(#sk)"/>
  <g opacity=".22">${Array.from({length:7},(_,i)=>`<rect x="0" y="${i*30}" width="600" height="15" fill="${i%2?'#fff':'#c8323c'}"/>`).join("")}</g>
  <g opacity=".5" fill="#fff">${Array.from({length:12},(_,i)=>`<polygon class="tw" style="animation-delay:${(i*.25).toFixed(2)}s" transform="translate(${30+i*48} 24) scale(.7)" points="0,-8 2.4,-2.5 8,-2.5 3.5,1.5 5,7.5 0,4 -5,7.5 -3.5,1.5 -8,-2.5 -2.4,-2.5"/>`).join("")}</g>
  ${[0,1,2].map(i=>`<g class="o-ba" style="animation-delay:${(i*1.5).toFixed(1)}s"><rect x="${278+i*0}" y="52" width="44" height="30" rx="3" fill="#f6f7fa" transform="rotate(${(i-1)*8} 300 67)"/><path d="M288 68 l5 5 l11 -11" stroke="#1f9d55" stroke-width="3.5" fill="none" transform="rotate(${(i-1)*8} 300 67)"/></g>`).join("")}
  <polygon points="236,112 364,112 376,176 224,176" fill="#e9edf5"/><rect x="262" y="108" width="76" height="8" rx="3" fill="#0b1230"/><rect x="224" y="168" width="152" height="10" fill="#c8323c"/>
  <polygon points="246,126 354,126 358,146 242,146" fill="#27408b"/>
  <g>${Array.from({length:26},(_,i)=>`<rect class="o-cf" x="${(i*23+7)%600}" y="0" width="6" height="10" fill="${['#c8323c','#f6f7fa','#4f7be0','#f2b705'][i%4]}" style="animation-delay:${(-(i*0.37)%5).toFixed(2)}s;animation-duration:${(4+(i%4)*.6).toFixed(1)}s"/>`).join("")}</g>`),
 crash:()=>SV(`<rect width="600" height="200" fill="#08140f"/>
  <g stroke="#1d3a2d" stroke-width="1">${[0,1,2,3,4].map(i=>`<line x1="0" y1="${30+i*28}" x2="600" y2="${30+i*28}"/>`).join("")}${Array.from({length:12},(_,i)=>`<line x1="${i*50}" y1="0" x2="${i*50}" y2="165"/>`).join("")}</g>
  <path class="w-ln" pathLength="1" d="M20 130 L70 112 L120 96 L170 70 L215 80 L255 40 L300 24 L335 60 L362 100 L392 84 L425 140 L460 124 L495 168 L540 156 L585 180" fill="none" stroke="#ff5a4d" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <rect y="172" width="600" height="28" fill="#0f2519"/>
  <g class="w-tp" font-family="IBM Plex Mono,monospace" font-size="13" font-weight="600" fill="#6fe39a"><text x="0" y="191">RCA ▼ 12   GM ▼ 8   US STEEL ▼ 17   WESTINGHOUSE ▼ 22   GE ▼ 15   AT&amp;T ▼ 9   RCA ▼ 12   GM ▼ 8   US STEEL ▼ 17   WESTINGHOUSE ▼ 22   GE ▼ 15   AT&amp;T ▼ 9</text></g>`),
 sputnik:()=>SV(`<defs><radialGradient id="er" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#5aa0ff"/><stop offset=".7" stop-color="#1e4aa8"/><stop offset="1" stop-color="#0c1c4a"/></radialGradient></defs>
  <rect width="600" height="200" fill="#03050d"/>${stars(70,11,130)}
  <ellipse cx="300" cy="360" rx="330" ry="215" fill="#5aa0ff" opacity=".18"/><ellipse cx="300" cy="364" rx="320" ry="210" fill="url(#er)"/>
  <g fill="#3fae6a" opacity=".7"><ellipse cx="170" cy="168" rx="40" ry="10"/><ellipse cx="420" cy="160" rx="50" ry="11"/><ellipse cx="300" cy="156" rx="26" ry="6"/></g>
  <path d="M-40 118 Q300 -30 640 118" fill="none" stroke="#fff" stroke-opacity=".12" stroke-dasharray="4 6"/>
  <g class="s-sat"><circle class="s-rg" r="10" fill="none" stroke="#ffd54a" stroke-width="2"/><circle class="s-rg" r="10" fill="none" stroke="#ffd54a" stroke-width="2" style="animation-delay:.8s"/>
   <g stroke="#e5e7ee" stroke-width="1.5"><line x1="-6" y1="-3" x2="-34" y2="-14"/><line x1="-6" y1="3" x2="-34" y2="14"/><line x1="-7" y1="-1" x2="-38" y2="-3"/><line x1="-7" y1="1" x2="-38" y2="3"/></g>
   <circle r="8" fill="#d7dbe4"/><circle cx="-2" cy="-2" r="3" fill="#fff" opacity=".7"/></g>`)
};

