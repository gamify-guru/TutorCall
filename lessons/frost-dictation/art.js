/* Room and furniture illustrations from the arena lesson */
const DEFS='<defs>'
+'<linearGradient id="i-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d39a5c"/><stop offset="1" stop-color="#8f5a2b"/></linearGradient>'
+'<linearGradient id="i-wood-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a06a3a"/><stop offset="1" stop-color="#5a3a1e"/></linearGradient>'
+'<linearGradient id="i-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset="1" stop-color="#c9262a"/></linearGradient>'
+'<linearGradient id="i-green" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8be28b"/><stop offset="1" stop-color="#2e9e4f"/></linearGradient>'
+'<linearGradient id="i-blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fdcff"/><stop offset="1" stop-color="#3a9ae0"/></linearGradient>'
+'<linearGradient id="i-yellow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset="1" stop-color="#ffbf2e"/></linearGradient>'
+'<linearGradient id="i-pink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd0dc"/><stop offset="1" stop-color="#ff7fa3"/></linearGradient>'
+'<linearGradient id="i-white" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9e4ee"/></linearGradient>'
+'<linearGradient id="i-purple" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4bcff"/><stop offset="1" stop-color="#8a5cf6"/></linearGradient>'
+'<linearGradient id="i-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#e0a21c"/></linearGradient>'
+'<linearGradient id="i-teal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9af0e6"/><stop offset="1" stop-color="#1fa79a"/></linearGradient>'
+'</defs>';
const PLANKS='<path d="M34 152 L18 178 M74 152 L62 178 M120 152 L120 178 M166 152 L178 178 M206 152 L222 178" stroke="rgba(0,0,0,.15)" stroke-width="2"/>';
function room(wall,floor,inner){
  return '<ellipse cx="120" cy="186" rx="98" ry="8" fill="rgba(0,0,0,.28)"/><rect x="34" y="30" width="172" height="122" fill="'+wall+'"/>'
  +'<polygon points="34,152 206,152 222,178 18,178" fill="'+floor+'"/><polygon points="34,152 18,178 18,42 34,30" fill="rgba(0,0,0,.18)"/>'
  +'<rect x="14" y="176" width="212" height="10" rx="4" fill="url(#i-wood-d)"/><rect x="14" y="174" width="212" height="6" rx="3" fill="#e2b074"/>'+inner;
}
function books(y,seed){
  const cols=['url(#i-red)','url(#i-blue)','url(#i-green)','url(#i-yellow)','url(#i-purple)','url(#i-teal)','url(#i-pink)','url(#i-gold)'];
  let s='',x=70,i=seed;
  while(x<168){const w=7+((i*7)%6),h=22+((i*5)%9);s+='<rect x="'+x+'" y="'+(y-h)+'" width="'+w+'" height="'+h+'" rx="1.5" fill="'+cols[i%cols.length]+'"/><rect x="'+x+'" y="'+(y-h+3)+'" width="'+w+'" height="2" fill="rgba(255,255,255,.5)"/>';x+=w+1.5;i++;}
  return s;
}
const ART={
  bathroom:()=>room('#bfe6f5','#e4ecf2',
    '<path d="M34 60H206M34 90H206M34 120H206M64 30V152M94 30V152M124 30V152M154 30V152M184 30V152" stroke="rgba(255,255,255,.55)" stroke-width="2"/>'+PLANKS
    +'<rect x="76" y="30" width="7" height="28" rx="3" fill="#b8c4cc"/><ellipse cx="79" cy="60" rx="17" ry="6" fill="#d6dee4"/><path d="M66 70v6M73 72v8M80 70v6M87 72v8M94 70v6" stroke="#6fc3f7" stroke-width="2.5" stroke-linecap="round" opacity=".85"/>'
    +'<rect x="50" y="104" width="124" height="40" rx="20" fill="url(#i-white)"/><rect x="46" y="100" width="132" height="14" rx="7" fill="#f9fcff" stroke="#c7d6e2" stroke-width="1.5"/><rect x="46" y="100" width="132" height="14" rx="7" fill="#bfe3ff" opacity=".5"/>'
    +'<path d="M58 144 q-4 10 4 10 M166 144 q4 10 -4 10" stroke="url(#i-gold)" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="164" y="88" width="8" height="16" rx="3" fill="url(#i-gold)"/><path d="M168 88 q0 -10 -12 -10" stroke="url(#i-gold)" stroke-width="5" fill="none" stroke-linecap="round"/>'
    +'<circle cx="96" cy="92" r="6" fill="#fff" opacity=".85"/><circle cx="110" cy="82" r="4" fill="#fff" opacity=".8"/><circle cx="86" cy="78" r="3" fill="#fff" opacity=".7"/>'
    +'<ellipse cx="124" cy="108" rx="13" ry="9" fill="url(#i-yellow)"/><circle cx="134" cy="99" r="7.5" fill="url(#i-yellow)"/><path d="M140 99 l7 2 -7 3z" fill="#ff8c2a"/><circle cx="136" cy="97" r="1.4" fill="#333"/>'
    +'<rect x="186" y="70" width="16" height="42" rx="4" fill="url(#i-pink)"/><path d="M186 80h16M186 100h16" stroke="rgba(255,255,255,.6)" stroke-width="3"/><ellipse cx="110" cy="166" rx="42" ry="6" fill="url(#i-blue)"/>'),
  'dining room':()=>room('#f6dcc0','#b07a45',PLANKS
    +'<rect x="150" y="44" width="34" height="26" rx="2" fill="#fff" stroke="url(#i-gold)" stroke-width="3"/><path d="M167 50 l8 14 h-16z" fill="#2e9e4f"/><circle cx="176" cy="52" r="2.5" fill="#ffbf2e"/>'
    +'<path d="M120 30 V58" stroke="#5a3a1e" stroke-width="3"/><path d="M98 76 Q120 44 142 76 Z" fill="url(#i-red)"/><circle cx="120" cy="79" r="5" fill="#fff6c8"/><circle cx="120" cy="79" r="12" fill="#ffe08a" opacity=".35"/>'
    +'<g fill="#8f5a2b"><rect x="38" y="88" width="9" height="44" rx="3"/><rect x="34" y="120" width="30" height="7" rx="3"/><rect x="37" y="127" width="5" height="22"/><rect x="56" y="127" width="5" height="22"/><rect x="193" y="88" width="9" height="44" rx="3"/><rect x="176" y="120" width="30" height="7" rx="3"/><rect x="179" y="127" width="5" height="22"/><rect x="198" y="127" width="5" height="22"/></g>'
    +'<rect x="66" y="150" width="8" height="20" fill="#7a4a22"/><rect x="166" y="150" width="8" height="20" fill="#7a4a22"/><rect x="56" y="104" width="128" height="12" rx="4" fill="url(#i-wood)"/><path d="M58 116 H182 L192 150 H48 Z" fill="url(#i-red)"/>'
    +'<g fill="rgba(255,255,255,.8)"><circle cx="80" cy="126" r="2.5"/><circle cx="110" cy="134" r="2.5"/><circle cx="140" cy="126" r="2.5"/><circle cx="165" cy="138" r="2.5"/><circle cx="95" cy="144" r="2.5"/><circle cx="150" cy="146" r="2.5"/></g>'
    +'<ellipse cx="120" cy="101" rx="22" ry="6" fill="url(#i-gold)"/><circle cx="110" cy="96" r="5.5" fill="#ef4444"/><circle cx="122" cy="93" r="5.5" fill="#5ccf6a"/><circle cx="132" cy="97" r="5.5" fill="#ff8c2a"/>'),
  hall:()=>room('#efe3cf','#a06a3a',
    '<g fill="#c48a4e"><rect x="34" y="140" width="36" height="12"/><rect x="34" y="128" width="26" height="12"/><rect x="34" y="116" width="16" height="12"/></g><rect x="34" y="112" width="40" height="4" fill="#8f5a2b"/>'
    +'<rect x="96" y="44" width="50" height="108" rx="4" fill="url(#i-red)"/><rect x="104" y="54" width="34" height="36" rx="3" fill="rgba(255,255,255,.18)"/><rect x="104" y="100" width="34" height="40" rx="3" fill="rgba(255,255,255,.18)"/><circle cx="138" cy="96" r="3.5" fill="url(#i-gold)"/>'
    +'<circle cx="121" cy="72" r="11" fill="none" stroke="#2e9e4f" stroke-width="6"/><circle cx="115" cy="66" r="2" fill="#ef4444"/><circle cx="127" cy="70" r="2" fill="#ef4444"/><circle cx="121" cy="78" r="2" fill="#ef4444"/><path d="M117 83 l4 4 4 -4" stroke="#ef4444" stroke-width="3" fill="none"/>'
    +'<rect x="160" y="62" width="40" height="4" rx="2" fill="#8f5a2b"/><circle cx="170" cy="66" r="2.5" fill="#e0a21c"/><circle cx="190" cy="66" r="2.5" fill="#e0a21c"/>'
    +'<path d="M170 66 q-10 10 -8 36 q8 6 16 0 q2 -26 -8 -36z" fill="url(#i-red)"/><path d="M190 66 q-14 8 -12 40 q12 8 24 0 q2 -32 -12 -40z" fill="url(#i-green)"/>'
    +'<ellipse cx="121" cy="168" rx="46" ry="7" fill="url(#i-red)"/><ellipse cx="121" cy="168" rx="36" ry="4" fill="none" stroke="#ffe08a" stroke-width="2"/>'),
  kitchen:()=>room('#f3ead6','#cbb79a',
    '<path d="M34 70H206M34 100H206M64 70V100M94 70V100M124 70V100M154 70V100M184 70V100" stroke="rgba(0,0,0,.08)" stroke-width="2"/>'
    +'<rect x="34" y="36" width="64" height="32" rx="3" fill="#7fb77e"/><rect x="34" y="36" width="30" height="32" rx="3" fill="rgba(255,255,255,.15)"/><circle cx="62" cy="52" r="2" fill="#fff"/><circle cx="92" cy="52" r="2" fill="#fff"/>'
    +'<rect x="142" y="36" width="64" height="32" rx="3" fill="#7fb77e"/><circle cx="170" cy="52" r="2" fill="#fff"/><circle cx="200" cy="52" r="2" fill="#fff"/>'
    +'<rect x="102" y="34" width="36" height="36" rx="3" fill="#9fd8ff" stroke="#fff" stroke-width="3"/><path d="M120 34v36M102 52h36" stroke="#fff" stroke-width="2"/><path d="M100 34 q-8 18 0 36z" fill="url(#i-pink)"/><path d="M140 34 q8 18 0 36z" fill="url(#i-pink)"/>'
    +'<rect x="34" y="112" width="172" height="46" fill="#7fb77e"/><path d="M34 134H206M92 112V158M150 112V158" stroke="rgba(0,0,0,.18)" stroke-width="2"/><circle cx="86" cy="124" r="2.5" fill="#fff"/><circle cx="98" cy="124" r="2.5" fill="#fff"/><circle cx="144" cy="124" r="2.5" fill="#fff"/><circle cx="156" cy="124" r="2.5" fill="#fff"/>'
    +'<rect x="34" y="104" width="172" height="10" rx="3" fill="#e9e9ea"/><rect x="34" y="104" width="172" height="4" rx="2" fill="#fff"/><rect x="160" y="136" width="40" height="20" rx="2" fill="#3b3b40"/><rect x="165" y="140" width="30" height="10" rx="2" fill="#6ea8d8"/><circle cx="165" cy="146" r="2" fill="#ff8c2a"/>'
    +'<rect x="54" y="88" width="34" height="16" rx="3" fill="url(#i-red)"/><ellipse cx="71" cy="88" rx="18" ry="4" fill="#ef4444"/><rect x="66" y="82" width="10" height="5" rx="2" fill="#333"/><path d="M62 78 q-4 -6 0 -12 M72 78 q4 -6 0 -12" stroke="#fff" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/>'
    +'<ellipse cx="118" cy="106" rx="16" ry="3.5" fill="#9aa7b0"/><path d="M118 104 v-10 q0 -6 8 -6" stroke="#c9d4dc" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M136 104 q-6 -14 8 -14 q14 0 8 14z" fill="url(#i-gold)"/><path d="M152 96 l8 -6" stroke="#e0a21c" stroke-width="4" stroke-linecap="round"/>'),
  'living room':()=>room('#f1dcc4','#b07a45',PLANKS
    +'<ellipse cx="140" cy="168" rx="66" ry="8" fill="url(#i-red)"/><ellipse cx="140" cy="168" rx="54" ry="5" fill="none" stroke="#ffe08a" stroke-width="2"/>'
    +'<rect x="34" y="84" width="58" height="68" fill="#cfc1b0"/><path d="M34 84 h58 v8 h-58z" fill="#8f5a2b"/><rect x="46" y="108" width="36" height="44" rx="3" fill="#2a1608"/>'
    +'<path d="M64 148 q-14 -6 -6 -22 q4 6 6 2 q-4 -12 6 -20 q2 10 8 12 q6 -2 4 10 q10 10 -4 18z" fill="#ff8c2a"/><path d="M64 148 q-8 -4 -4 -14 q4 4 6 0 q-2 -8 4 -12 q4 10 6 12 q4 4 -2 14z" fill="#ffd54a"/>'
    +'<rect x="40" y="92" width="10" height="16" rx="3" fill="#ef4444"/><circle cx="45" cy="108" r="5" fill="#ef4444"/><rect x="78" y="92" width="10" height="16" rx="3" fill="#3fb45c"/><circle cx="83" cy="108" r="5" fill="#3fb45c"/><rect x="60" y="74" width="6" height="12" rx="1" fill="#fff"/><ellipse cx="63" cy="72" rx="2.5" ry="4" fill="#ffbf2e"/>'
    +'<rect x="112" y="44" width="50" height="30" rx="2" fill="#fff" stroke="url(#i-gold)" stroke-width="3"/><circle cx="148" cy="54" r="4" fill="#ffbf2e"/><path d="M112 74 l12 -14 l10 9 l8 -7 l20 12z" fill="#5ccf6a"/>'
    +'<rect x="108" y="94" width="62" height="36" rx="10" fill="#3fb45c"/><rect x="98" y="112" width="16" height="42" rx="8" fill="#2e9e4f"/><rect x="164" y="112" width="16" height="42" rx="8" fill="#2e9e4f"/><rect x="102" y="120" width="74" height="30" rx="8" fill="url(#i-green)"/>'
    +'<rect x="110" y="118" width="26" height="18" rx="5" fill="url(#i-red)"/><rect x="142" y="118" width="26" height="18" rx="5" fill="url(#i-gold)"/><rect x="106" y="150" width="6" height="8" fill="#5a3a1e"/><rect x="166" y="150" width="6" height="8" fill="#5a3a1e"/>'
    +'<rect x="195" y="140" width="16" height="12" rx="2" fill="#8f5a2b"/><path d="M203 60 l14 22 h-8 l10 18 h-9 l12 20 h-38 l12 -20 h-9 l10 -18 h-8z" fill="#2e9e4f"/><path d="M203 60 l14 22 h-8 l10 18 h-9 l12 20 h-19z" fill="#3fb45c"/>'
    +'<circle cx="194" cy="100" r="3" fill="#ef4444"/><circle cx="212" cy="108" r="3" fill="#ffbf2e"/><circle cx="198" cy="126" r="3" fill="#3a9ae0"/><circle cx="213" cy="132" r="3" fill="#ef4444"/><path d="M203 50 l3 7 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" fill="#ffd54a"/>'),
  bookcase:()=>'<ellipse cx="120" cy="184" rx="80" ry="8" fill="rgba(0,0,0,.28)"/><rect x="58" y="28" width="124" height="150" rx="5" fill="url(#i-wood)"/><rect x="66" y="38" width="108" height="132" fill="#4a2c15"/>'
    +'<rect x="52" y="22" width="136" height="12" rx="4" fill="#e2b074"/>'
    +books(70,1)+'<rect x="66" y="70" width="108" height="7" fill="#c48a4e"/>'+books(106,4)+'<rect x="66" y="106" width="108" height="7" fill="#c48a4e"/>'+books(142,2)+'<rect x="66" y="142" width="108" height="7" fill="#c48a4e"/>'
    +'<path d="M100 22 h20 l-3 14 h-14z" fill="url(#i-red)"/><ellipse cx="110" cy="12" rx="10" ry="7" fill="#3fb45c"/><ellipse cx="102" cy="8" rx="6" ry="5" fill="#2e9e4f"/><ellipse cx="118" cy="8" rx="6" ry="5" fill="#5ccf6a"/>'
    +'<circle cx="200" cy="160" r="12" fill="#b07a45"/><circle cx="200" cy="142" r="9" fill="#b07a45"/><circle cx="193" cy="135" r="4" fill="#b07a45"/><circle cx="207" cy="135" r="4" fill="#b07a45"/><circle cx="197" cy="141" r="1.3" fill="#222"/><circle cx="203" cy="141" r="1.3" fill="#222"/><ellipse cx="200" cy="145" rx="3" ry="2" fill="#d39a5c"/>',
  shower:()=>'<ellipse cx="120" cy="184" rx="90" ry="8" fill="rgba(0,0,0,.28)"/><rect x="52" y="36" width="136" height="108" rx="4" fill="#cfe9f6"/>'
    +'<path d="M52 62H188M52 88H188M52 114H188M78 36V144M104 36V144M130 36V144M156 36V144" stroke="rgba(255,255,255,.7)" stroke-width="2"/>'
    +'<rect x="66" y="36" width="7" height="30" rx="3" fill="#b8c4cc"/><ellipse cx="69" cy="68" rx="17" ry="6" fill="#d6dee4"/><path d="M56 78v8M63 80v10M70 78v8M77 80v10M84 78v8" stroke="#6fc3f7" stroke-width="2.5" stroke-linecap="round" opacity=".85" stroke-dasharray="4 4"/>'
    +'<rect x="96" y="120" width="30" height="4" rx="2" fill="#d6dee4"/><rect x="99" y="104" width="9" height="16" rx="2" fill="url(#i-purple)"/><rect x="110" y="108" width="8" height="12" rx="2" fill="url(#i-green)"/><rect x="120" y="106" width="6" height="14" rx="2" fill="url(#i-pink)"/>'
    +'<rect x="44" y="140" width="152" height="18" rx="6" fill="url(#i-white)"/><rect x="50" y="140" width="140" height="6" rx="3" fill="#bfe3ff" opacity=".6"/><circle cx="120" cy="150" r="3" fill="#9aa7b0"/>'
    +'<rect x="100" y="36" width="88" height="106" rx="4" fill="rgba(190,230,255,.4)" stroke="#9ccbe8" stroke-width="3"/><path d="M112 130 L150 44" stroke="rgba(255,255,255,.6)" stroke-width="5" stroke-linecap="round"/><path d="M128 134 L160 60" stroke="rgba(255,255,255,.35)" stroke-width="3" stroke-linecap="round"/><rect x="174" y="84" width="6" height="26" rx="3" fill="#c9d4dc"/>'
    +'<ellipse cx="90" cy="136" rx="11" ry="8" fill="url(#i-yellow)"/><circle cx="99" cy="128" r="6.5" fill="url(#i-yellow)"/><path d="M104 128 l6 2 -6 2.5z" fill="#ff8c2a"/><circle cx="101" cy="126" r="1.2" fill="#333"/>'
    +'<circle cx="120" cy="56" r="10" fill="#fff" opacity=".25"/><circle cx="140" cy="50" r="7" fill="#fff" opacity=".2"/>',
  sofa:()=>'<ellipse cx="120" cy="178" rx="96" ry="9" fill="rgba(0,0,0,.28)"/><rect x="52" y="150" width="10" height="18" rx="2" fill="#5a3a1e"/><rect x="178" y="150" width="10" height="18" rx="2" fill="#5a3a1e"/>'
    +'<rect x="56" y="56" width="128" height="70" rx="18" fill="#e05555"/><rect x="30" y="96" width="36" height="64" rx="16" fill="#c93a3a"/><rect x="174" y="96" width="36" height="64" rx="16" fill="#c93a3a"/>'
    +'<rect x="44" y="112" width="152" height="46" rx="12" fill="url(#i-red)"/><rect x="60" y="100" width="58" height="30" rx="10" fill="#ef6b6b"/><rect x="122" y="100" width="58" height="30" rx="10" fill="#ef6b6b"/><circle cx="89" cy="114" r="2.5" fill="#b91c1c"/><circle cx="151" cy="114" r="2.5" fill="#b91c1c"/>'
    +'<path d="M60 134 h120" stroke="rgba(0,0,0,.15)" stroke-width="2"/><rect x="134" y="84" width="34" height="34" rx="8" fill="url(#i-gold)" transform="rotate(-8 151 101)"/>'
    +'<path d="M36 112 q16 -10 34 0 l-4 44 q-14 8 -28 0z" fill="url(#i-green)"/><path d="M40 156 v8 M48 158 v8 M56 158 v8 M64 156 v8" stroke="#5ccf6a" stroke-width="2"/>'
    +'<path d="M70 62 q50 -10 100 0" stroke="rgba(255,255,255,.35)" stroke-width="4" fill="none" stroke-linecap="round"/>',
  bedroom:()=>room('#d9e8ff','#c48a4e',PLANKS
    +'<rect x="40" y="40" width="52" height="46" rx="4" fill="#1e3a6e" stroke="#fff" stroke-width="4"/><path d="M66 40v46M40 63h52" stroke="#fff" stroke-width="2"/><circle cx="54" cy="54" r="6" fill="#fff3a8"/><circle cx="80" cy="76" r="1.5" fill="#fff"/><circle cx="76" cy="50" r="1.2" fill="#fff"/>'
    +'<path d="M36 38 q-8 24 0 50z" fill="url(#i-pink)"/><path d="M96 38 q8 24 0 50z" fill="url(#i-pink)"/>'
    +'<rect x="96" y="70" width="86" height="52" rx="10" fill="url(#i-wood)"/><rect x="90" y="110" width="100" height="32" rx="6" fill="url(#i-white)"/><rect x="90" y="118" width="100" height="26" rx="6" fill="url(#i-blue)"/>'
    +'<g opacity=".9"><rect x="100" y="124" width="14" height="12" rx="2" fill="url(#i-pink)"/><rect x="124" y="124" width="14" height="12" rx="2" fill="url(#i-yellow)"/><rect x="148" y="124" width="14" height="12" rx="2" fill="url(#i-green)"/><rect x="172" y="124" width="14" height="12" rx="2" fill="url(#i-pink)"/><rect x="112" y="136" width="14" height="7" rx="2" fill="url(#i-yellow)"/><rect x="136" y="136" width="14" height="7" rx="2" fill="url(#i-pink)"/><rect x="160" y="136" width="14" height="7" rx="2" fill="url(#i-green)"/></g>'
    +'<rect x="100" y="100" width="40" height="18" rx="8" fill="#fff" stroke="#dfe8f0"/><rect x="96" y="142" width="8" height="14" fill="#5a3a1e"/><rect x="176" y="142" width="8" height="14" fill="#5a3a1e"/>'
    +'<circle cx="156" cy="108" r="7" fill="#b07a45"/><circle cx="151" cy="102" r="3" fill="#b07a45"/><circle cx="161" cy="102" r="3" fill="#b07a45"/><circle cx="154" cy="107" r="1.2" fill="#222"/><circle cx="158" cy="107" r="1.2" fill="#222"/>'
    +'<rect x="188" y="122" width="24" height="30" rx="2" fill="#8f5a2b"/><circle cx="200" cy="136" r="2" fill="#e0a21c"/><rect x="198" y="108" width="4" height="14" fill="#5a3a1e"/><path d="M188 110 q12 -22 24 0z" fill="url(#i-yellow)"/><circle cx="200" cy="108" r="10" fill="#ffe08a" opacity=".35"/>'
    +'<ellipse cx="130" cy="168" rx="56" ry="7" fill="url(#i-pink)"/>'),
  table:()=>'<ellipse cx="120" cy="176" rx="86" ry="9" fill="rgba(0,0,0,.28)"/><rect x="62" y="110" width="14" height="60" rx="3" fill="url(#i-wood-d)"/><rect x="164" y="110" width="14" height="60" rx="3" fill="url(#i-wood-d)"/><rect x="86" y="110" width="10" height="52" rx="3" fill="url(#i-wood)"/><rect x="144" y="110" width="10" height="52" rx="3" fill="url(#i-wood)"/>'
    +'<rect x="56" y="96" width="128" height="16" rx="3" fill="#8f5a2b"/><rect x="44" y="86" width="152" height="14" rx="5" fill="url(#i-wood)"/><rect x="44" y="86" width="152" height="5" rx="2.5" fill="#e8b87a"/>'
    +'<path d="M108 86 q-8 -6 -4 -18 q-6 -14 16 -14 q22 0 16 14 q4 12 -4 18z" fill="url(#i-blue)"/><path d="M120 56 v-20 M120 50 l-12 -12 M120 50 l12 -12" stroke="#2e9e4f" stroke-width="3" stroke-linecap="round"/>'
    +'<circle cx="120" cy="32" r="7" fill="#ff7fa3"/><circle cx="120" cy="32" r="3" fill="#ffe08a"/><circle cx="107" cy="36" r="6" fill="#ffbf2e"/><circle cx="107" cy="36" r="2.5" fill="#fff3a8"/><circle cx="133" cy="36" r="6" fill="#ff7fa3"/><circle cx="133" cy="36" r="2.5" fill="#ffe08a"/>'
    +'<ellipse cx="166" cy="90" rx="16" ry="4" fill="#fff"/><circle cx="166" cy="86" r="7" fill="#c48a4e"/><circle cx="163" cy="84" r="1.2" fill="#5a3a1e"/><circle cx="169" cy="87" r="1.2" fill="#5a3a1e"/>'
    +'<rect x="66" y="76" width="14" height="12" rx="2" fill="url(#i-pink)"/><path d="M80 79 q6 0 6 4 q0 4 -6 4" stroke="url(#i-pink)" stroke-width="2.5" fill="none"/>',
  chair:()=>'<ellipse cx="120" cy="180" rx="70" ry="8" fill="rgba(0,0,0,.28)"/><rect x="76" y="128" width="12" height="52" rx="3" fill="url(#i-wood-d)"/><rect x="152" y="128" width="12" height="52" rx="3" fill="url(#i-wood-d)"/><rect x="76" y="150" width="88" height="6" rx="2" fill="#8f5a2b"/>'
    +'<rect x="82" y="34" width="76" height="100" rx="12" fill="url(#i-wood)"/><rect x="92" y="46" width="56" height="66" rx="8" fill="#c48a4e"/><rect x="92" y="46" width="56" height="66" rx="8" fill="rgba(255,255,255,.12)"/><path d="M120 56 l8 14 -8 14 -8 -14z" fill="#8f5a2b"/>'
    +'<rect x="66" y="118" width="108" height="16" rx="5" fill="#d9a066"/><rect x="74" y="108" width="92" height="16" rx="8" fill="url(#i-red)"/><circle cx="120" cy="116" r="2.5" fill="#b91c1c"/>'
};
function itemSVG(key){return '<svg viewBox="0 0 240 200" aria-hidden="true" focusable="false">'+DEFS+(ART[key]||ART.table)()+'</svg>';}


window.SWWArt={DEFS, PLANKS, ART, itemSVG, room};
