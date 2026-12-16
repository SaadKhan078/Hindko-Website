(async()=>{const d=await loadJSON("vocabulary.json"),box=$("#vlist");
if(!d){box.innerHTML=LOADERR;return}
const cats=[...new Set(d.map(x=>x.category))];let c=cats[0];
$("#vcats").innerHTML=cats.map(x=>`<button class="tab${x===c?" on":""}" data-c="${esc(x)}">${esc(x)}</button>`).join("");
function render(){box.innerHTML=d.filter(x=>x.category===c).map(x=>`<div class="row show"><div><span class="rw">${esc(x.roman)}</span><span class="ipa">${x.ipa?esc(x.ipa):"≈ "+esc(x.guide)}</span><br><small>${esc(x.english)} · <span class="ur">${esc(x.urdu)}</span></small></div><div class="rside">${spkBtn(x.roman,x.audio)}<span class="chip">${esc(x.dialect)}</span></div></div>`).join("")}
$("#vcats").onclick=e=>{if(e.target.dataset.c){c=e.target.dataset.c;$$("#vcats .tab").forEach(b=>b.classList.toggle("on",b===e.target));render()}};
box.onclick=e=>{hearClick(e)};render()})();
