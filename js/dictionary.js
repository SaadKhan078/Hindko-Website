(async()=>{const d=await loadJSON("dictionary.json"),q=$("#q"),res=$("#results");
if(!d){res.innerHTML=LOADERR;return}
const cats=["All",...new Set(d.map(x=>x.category))];let cat="All";
$("#cats").innerHTML=cats.map(c=>`<button class="tab${c==="All"?" on":""}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
const pr=x=>x.ipa?esc(x.ipa):"≈ "+esc(x.guide);
function render(){const t=q.value.trim().toLowerCase();
 const r=d.filter(x=>(cat==="All"||x.category===cat)&&(!t||[x.roman,x.ipa,x.urdu,x.english,x.dialect].some(v=>(v||"").toLowerCase().includes(t))));
 $("#count").textContent=r.length+" of "+d.length+" words";
 res.innerHTML=r.length?r.map(x=>`<div class="row show" tabindex="0" role="button" data-id="${x.id}"><div><span class="rw">${esc(x.roman)}</span><span class="ipa">${pr(x)}</span><br><small>${esc(x.english)} · <span class="ur">${esc(x.urdu)}</span></small></div><div class="rside">${spkBtn(x.roman,x.audio)}<span class="chip">${esc(x.dialect)}</span></div></div>`).join(""):'<p class="note">No word matches. Check the spelling, try an English or Urdu meaning, or choose All.</p>'}
q.oninput=render;$("#cats").onclick=e=>{if(e.target.dataset.c){cat=e.target.dataset.c;$$("#cats .tab").forEach(b=>b.classList.toggle("on",b===e.target));render()}};
res.onclick=e=>{if(hearClick(e))return;const row=e.target.closest(".row");if(!row)return;const x=d.find(v=>v.id==row.dataset.id);
 openModal(`<h2>${esc(x.roman)} ${spkBtn(x.roman,x.audio)}</h2><p><strong>Pronunciation:</strong> ${x.ipa?esc(x.ipa)+" (IPA)":"≈ "+esc(x.guide)+" (approximate guide)"}</p><p><strong>English:</strong> ${esc(x.english)}</p><p><strong>Urdu:</strong> <span class="ur">${esc(x.urdu)}</span></p><p><span class="chip">${esc(x.dialect)}</span> <span class="chip">${esc(x.category)}</span></p><p><a href="${esc(x.slug)}.html">Open word page</a></p><p class="src">Source: <a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.source)}</a></p>`)};
res.onkeydown=e=>{if(e.key==="Enter"&&e.target.classList.contains("row"))e.target.click()};
const p=new URLSearchParams(location.search);if(p.get("q"))q.value=p.get("q");if(p.get("focus"))q.focus();render()})();
