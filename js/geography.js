(async()=>{const d=await loadJSON("regions.json");if(!d){["#gstats","#gcards","#c-share","#c-count","#c-trend","#c-kp","#gunknown"].forEach(s=>{const e=$(s);if(e)e.innerHTML=LOADERR});$("#mapinfo").innerHTML=LOADERR;return}
const P=d.districts,fmt=n=>n==null?"Unknown":n.toLocaleString("en-US"),pc=n=>n==null?"Unknown":n+"%";
const band=s=>s==null?"u":s>=75?"b4":s>=50?"b3":s>=10?"b2":"b1",COL={b4:"#7a2314",b3:"#a8452b",b2:"#c9863a",b1:"#7f9b97",u:"none"};
const BN={b4:"75% or more",b3:"50 to 74%",b2:"10 to 49%",b1:"under 10%",u:"Unknown share"};
const known=P.filter(x=>x.share!=null);
// stats
const kp=d.province,ks=(kp.hindko/kp.population*100);
$("#gstats").innerHTML=[[ "5.6 million","declared Hindko in Pakistan, 2023 census"],[kp.hindko.toLocaleString("en-US"),"in Khyber Pakhtunkhwa, 2023 ("+ks.toFixed(1)+"% of the province)"],["87.4%","Abbottabad, the highest district share found"],[String(P.length-known.length),"places marked Unknown for lack of reliable data"]].map(x=>`<div class="stat"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("");
// map
const W=900,H=800,L0=70.6,L1=74.4,A0=32.6,A1=35.4,px=o=>(o-L0)/(L1-L0)*W,py=a=>(A1-a)/(A1-A0)*H,NS="http://www.w3.org/2000/svg";
const svg=$("#gmap");let g="";
for(const lo of [71,72,73,74])g+=`<line x1="${px(lo)}" y1="0" x2="${px(lo)}" y2="${H}" class="gl"/><text x="${px(lo)+4}" y="${H-8}" class="gt">${lo}°E</text>`;
for(const la of [33,34,35])g+=`<line x1="0" y1="${py(la)}" x2="${W}" y2="${py(la)}" class="gl"/><text x="6" y="${py(la)-5}" class="gt">${la}°N</text>`;
for(const r of [["HAZARA",73.0,34.62],["POTHOHAR",72.7,33.2],["PESHAWAR VALLEY",71.3,34.45],["KASHMIR",73.7,34.05]])g+=`<text x="${px(r[1])}" y="${py(r[2])}" class="rl">${r[0]}</text>`;
const rad=x=>x.speakers==null?12:8+Math.sqrt(x.speakers)/1140*26;
const sorted=[...P].sort((a,b)=>rad(b)-rad(a));
g+=sorted.map(x=>{const b=band(x.share),cx=px(x.lon),cy=py(x.lat),r=rad(x);
 return `<g class="mk ${b==="u"?"unk":""}" data-id="${x.id}" data-region="${esc(x.region)}" tabindex="0" role="button" aria-label="${esc(x.name)}: ${x.share==null?"share unknown":x.share+" percent speak Hindko"}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${COL[b]}" ${b==="u"?'stroke-dasharray="5 4"':""}/>${b==="u"?`<text x="${cx}" y="${cy+5}" text-anchor="middle" class="q">?</text>`:""}<text x="${cx+(x.dx>0?r+6:-r-6)}" y="${cy+x.dy}" text-anchor="${x.dx>0?"start":"end"}" class="ml">${esc(x.name)}</text></g>`}).join("");
svg.innerHTML=g;
$("#glegend").innerHTML=Object.keys(BN).map(k=>`<span><i style="background:${COL[k]};${k==="u"?"border:2px dashed #5f584b":""}"></i>${BN[k]}</span>`).join("")+"<span>Circle size = number of speakers</span>";
// filters
const regs=["All",...new Set(P.map(x=>x.region.replace(/ \(.*/,"")))];let fl="All";
$("#gfilter").innerHTML=regs.map(r=>`<button class="tab${r==="All"?" on":""}" data-r="${esc(r)}">${esc(r)}</button>`).join("");
const cardHTML=x=>{const b=band(x.share);return `<h3>${esc(x.name)}</h3><p><span class="chip">${esc(x.region)}</span> <span class="tg ${x.status==="census"?"tg-doc":x.status==="derived"?"tg-claim":"tg-res"}">${x.status==="census"?"Census figure":x.status==="derived"?"Derived estimate":"Unknown"}</span></p>
 <div class="kv"><div><small>Share, 2023</small><b>${pc(x.share)}</b></div><div><small>Speakers, 2023</small><b>${x.status==="derived"?"≈ "+fmt(x.speakers):fmt(x.speakers)}</b></div><div><small>Share, 2017</small><b>${pc(x.share2017)}</b></div><div><small>District population</small><b>${fmt(x.population)}</b></div></div>
 ${x.share!=null?`<div class="meter" role="img" aria-label="${x.share} percent"><i style="width:${x.share}%;background:${COL[b]}"></i></div>`:""}
 <p><strong>Dialect:</strong> ${esc(x.dialects)}</p><p>${esc(x.note)}</p><p class="src">Source: <a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.source)}</a>. Published ${esc(x.published)}.</p>`};
function cards(){$("#gcards").innerHTML=P.filter(x=>fl==="All"||x.region.startsWith(fl)).map(x=>`<article class="card dcard${x.status==="unknown"?" dunk":""}" id="card-${x.id}">${cardHTML(x)}</article>`).join("")||"<p>No places in this filter.</p>";
 $$("#gmap .mk").forEach(m=>m.classList.toggle("dim",fl!=="All"&&!m.dataset.region.startsWith(fl)))}
$("#gfilter").onclick=e=>{if(e.target.dataset.r){fl=e.target.dataset.r;$$("#gfilter .tab").forEach(b=>b.classList.toggle("on",b===e.target));cards()}};
function pick(id){const x=P.find(v=>v.id===id);$("#mapinfo").innerHTML=cardHTML(x);$$("#gmap .mk").forEach(m=>m.classList.toggle("sel",m.dataset.id===id))}
svg.addEventListener("click",e=>{const m=e.target.closest(".mk");if(m)pick(m.dataset.id)});
svg.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.closest(".mk")){e.preventDefault();pick(e.target.closest(".mk").dataset.id)}});
cards();pick("abbottabad");
// charts
function bars(el,rows,max,f){$(el).innerHTML=rows.map(r=>`<div class="br"><span class="bl">${esc(r[0])}</span><span class="bt"><i style="width:${Math.max(r[1]/max*100,.8)}%;background:${r[2]||"var(--madder)"}"></i></span><span class="bv">${f(r[1])}</span></div>`).join("")+`<details class="dt"><summary>View as table</summary><table class="t"><tr><th>Place</th><th>Value</th></tr>${rows.map(r=>`<tr><td>${esc(r[0])}</td><td>${f(r[1])}</td></tr>`).join("")}</table></details>`}
const ks2=[...known].sort((a,b)=>b.share-a.share);
bars("#c-share",ks2.map(x=>[x.name,x.share,COL[band(x.share)]]),100,v=>v+"%");
const cs=[...known].sort((a,b)=>b.speakers-a.speakers);
bars("#c-count",cs.map(x=>[x.name+(x.status==="derived"?" (≈)":""),x.speakers,COL[band(x.share)]]),cs[0].speakers,v=>v.toLocaleString("en-US"));
const tr=known.filter(x=>x.share2017!=null);
$("#c-trend").innerHTML=tr.map(x=>`<div class="tg2"><span class="bl">${esc(x.name)}</span><div><div class="br"><span class="bt"><i style="width:${x.share2017}%;background:#c9bd9f"></i></span><span class="bv">${x.share2017}% (2017)</span></div><div class="br"><span class="bt"><i style="width:${x.share}%;background:var(--madder)"></i></span><span class="bv">${x.share}% (2023)</span></div></div></div>`).join("")+`<details class="dt"><summary>View as table</summary><table class="t"><tr><th>District</th><th>2017</th><th>2023</th></tr>${tr.map(x=>`<tr><td>${esc(x.name)}</td><td>${x.share2017}%</td><td>${x.share}%</td></tr>`).join("")}</table></details>`;
const T=kp.population,seg=[["Pashto",kp.pashto,"#22373a"],["Hindko",kp.hindko,"#8f2d1c"],["Saraiki",kp.saraiki,"#b8862b"],["Kohistani",kp.kohistani,"#7f9b97"],["Urdu",kp.urdu,"#5f584b"]];seg.push(["All other",T-seg.reduce((a,b)=>a+b[1],0),"#c9bd9f"]);
let off=0;const C=2*Math.PI*60;
$("#c-kp").innerHTML=`<div class="donut"><svg viewBox="0 0 160 160" role="img" aria-label="Donut chart of first languages in Khyber Pakhtunkhwa"><g transform="rotate(-90 80 80)">${seg.map(s=>{const len=s[1]/T*C,o=`<circle cx="80" cy="80" r="60" fill="none" stroke="${s[2]}" stroke-width="26" stroke-dasharray="${len} ${C-len}" stroke-dashoffset="${-off}"/>`;off+=len;return o}).join("")}</g><text x="80" y="76" text-anchor="middle" class="dn">${ks.toFixed(1)}%</text><text x="80" y="94" text-anchor="middle" class="ds">Hindko</text></svg><ul>${seg.map(s=>`<li><i style="background:${s[2]}"></i>${s[0]} <b>${(s[1]/T*100).toFixed(1)}%</b></li>`).join("")}</ul></div><p class="src">Census 2023, province total ${T.toLocaleString("en-US")}. “All other” is the remainder.</p>`;
// unknown, method, sources
$("#gunknown").innerHTML=[...P.filter(x=>x.status==="unknown").map(x=>[x.name,x.note]),...d.unknown.map(x=>[x.name,x.why])].map(x=>`<div class="card dunk"><h3>${esc(x[0])} <span class="tg tg-res">Unknown</span></h3><p>${esc(x[1])}</p></div>`).join("");
$("#gmethod").innerHTML=d.method.map(m=>`<li>${esc(m)}</li>`).join("");
$("#gsources").innerHTML=d.sources.map(s=>`<tr><td><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a></td><td>${esc(s.published)}</td><td>${esc(s.use)}</td></tr>`).join("");
})();
