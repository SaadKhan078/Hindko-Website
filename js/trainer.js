(async()=>{const d=await loadJSON("dictionary.json");if(!d){$("#tcards").innerHTML=LOADERR;return}
const KEY="hindko_known",known=()=>{try{return new Set(JSON.parse(localStorage.getItem(KEY))||[])}catch(e){return new Set()}},save=s=>{try{localStorage.setItem(KEY,JSON.stringify([...s]))}catch(e){}};
$("#tcat").innerHTML='<option value="">All topics</option>'+[...new Set(d.map(x=>x.category))].map(c=>`<option>${esc(c)}</option>`).join("");
$("#tdia").innerHTML='<option value="">All dialects</option>'+[...new Set(d.map(x=>x.dialect))].map(c=>`<option>${esc(c)}</option>`).join("");
const pr=x=>x.ipa?x.ipa:"≈ "+x.guide,shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pool=()=>{const k=known(),c=$("#tcat").value,dl=$("#tdia").value,o=$("#tonly").value;return d.filter(x=>(!c||x.category===c)&&(!dl||x.dialect===dl)&&(o==="all"||!k.has(x.id)))};
function prog(){const k=known(),n=[...k].filter(id=>d.some(x=>x.id===id)).length;$("#tprog").textContent=n+" of "+d.length+" words learned";$("#tbar").style.width=n/d.length*100+"%"}
let deck=[],ci=0,flipped=false,mode="cards";
function card(){const box=$("#tcards");if(!deck.length){box.innerHTML='<p class="note">No words match. Change the filters, or choose “All words”.</p>';return}
 const x=deck[ci];box.innerHTML=`<p class="muted">Card ${ci+1} of ${deck.length}</p><div class="card fcard" id="fc" tabindex="0" role="button" aria-label="Tap to flip">${flipped?`<h2 style="margin:0">${esc(x.english)}</h2><p class="ur" style="font-size:1.6rem">${esc(x.urdu)}</p><p><span class="chip">${esc(x.dialect)}</span> <span class="chip">${esc(x.category)}</span></p><p class="src">Source: <a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.source)}</a></p>`:`<h2 style="margin:0;font-size:2.4rem;color:var(--madder)">${esc(x.roman)}</h2><p class="ipa" style="font-size:1.1rem">${esc(pr(x))}</p><p class="muted small">Tap to see the meaning</p>`}</div>
 <p class="fbtns"><button class="btn dark" data-a="learning" type="button">Still learning</button> <button class="btn" data-a="known" type="button">I know it</button> <button class="tab" data-a="skip" type="button">Skip</button></p>`}
function start(){deck=shuffle(pool());ci=0;flipped=false;card();prog()}
$("#tcards").onclick=e=>{if(e.target.closest("#fc")){flipped=!flipped;card();return}
 const a=e.target.dataset.a;if(!a)return;const x=deck[ci];const k=known();if(a==="known")k.add(x.id);if(a==="learning")k.delete(x.id);save(k);prog();ci++;flipped=false;if(ci>=deck.length){$("#tcards").innerHTML='<div class="card"><h3>Round finished</h3><p>Well done. Start again with the words you are still learning, or try the quiz.</p><p><button class="btn" id="tagain" type="button">Start again</button></p></div>';return}card()};
$("#tcards").addEventListener("click",e=>{if(e.target.id==="tagain")start()});
$("#tcards").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.id==="fc"){e.preventDefault();flipped=!flipped;card()}});
/* quiz */
let Q=[],qi=0,score=0,qdir="he",answered=false,miss=[];
function qstart(){const p=shuffle(pool()).slice(0,10);if(p.length<4){$("#tquiz").innerHTML='<p class="note">Choose at least 4 words (adjust the filters) to start the quiz.</p>';return}
 Q=p.map(x=>{const others=shuffle(d.filter(y=>y.id!==x.id&&y.english!==x.english&&y.roman!==x.roman)).slice(0,3);return {x,opts:shuffle([x,...others])}});qi=0;score=0;miss=[];qshow()}
function qshow(){answered=false;const q=Q[qi],he=qdir==="he";$("#tquiz").innerHTML=`<div class="tabs" id="tdir"><button class="tab${he?" on":""}" data-d="he">Hindko → English</button><button class="tab${he?"":" on"}" data-d="eh">English → Hindko</button></div><p class="muted">Question ${qi+1} of ${Q.length} · Score ${score}</p><div class="bar-track"><div class="bar-fill" style="width:${qi/Q.length*100}%"></div></div><h2 style="margin-top:1rem">${he?esc(q.x.roman)+' <span class="ipa" style="font-size:1rem">'+esc(pr(q.x))+"</span>":esc(q.x.english)}</h2><p class="muted small">${he?"What does it mean?":"Which Hindko word is this?"}</p>${q.opts.map((o,k)=>`<button class="opt" data-k="${k}">${he?esc(o.english):esc(o.roman)}</button>`).join("")}<p id="tfb" role="status"></p><button class="btn dark" id="tnext" hidden>${qi===Q.length-1?"See result":"Next"}</button>`}
$("#tquiz").onclick=e=>{const dd=e.target.dataset.d;if(dd){qdir=dd;qstart();return}
 const o=e.target.closest(".opt");if(o&&!answered){answered=true;const q=Q[qi],ch=q.opts[+o.dataset.k];$$("#tquiz .opt").forEach((b,i)=>{b.disabled=true;if(q.opts[i].id===q.x.id)b.classList.add("ok")});
  if(ch.id===q.x.id){score++;const k=known();k.add(q.x.id);save(k);prog();$("#tfb").innerHTML="<strong>Correct.</strong>"}else{o.classList.add("bad");miss.push(q.x);$("#tfb").innerHTML=`<strong>Not quite.</strong> ${esc(q.x.roman)} means ${esc(q.x.english)} (${esc(q.x.urdu)}).`}$("#tnext").hidden=false}
 if(e.target.id==="tnext"){qi++;if(qi<Q.length)qshow();else $("#tquiz").innerHTML=`<h2>Your score: ${score} / ${Q.length}</h2><div class="bar-track"><div class="bar-fill" style="width:${score/Q.length*100}%"></div></div>${miss.length?`<p>Words to review:</p><ul>${miss.map(x=>`<li><strong>${esc(x.roman)}</strong>: ${esc(x.english)}</li>`).join("")}</ul>`:"<p>Perfect. Every answer was right.</p>"}<p><button class="btn" id="tretry" type="button">Another quiz</button></p>`}
 if(e.target.id==="tretry")qstart()};
$("#tmode").onclick=e=>{const m=e.target.dataset.m;if(!m)return;mode=m;$$("#tmode .tab").forEach(b=>b.classList.toggle("on",b===e.target));$("#tcards").hidden=m!=="cards";$("#tquiz").hidden=m!=="quiz";m==="cards"?start():qstart()};
["tcat","tdia","tonly"].forEach(id=>$("#"+id).onchange=()=>mode==="cards"?start():qstart());
start()})();
