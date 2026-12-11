(async()=>{const a=await loadJSON("alphabet.json"),box=$("#letters");
if(!a){box.innerHTML=LOADERR;return}
let g="vowel";function render(){box.innerHTML=a.filter(x=>x.group===g).map(x=>`<button class="lcard show" data-i="${a.indexOf(x)}"><span class="g">${esc(x.letter)}</span><small>${esc(x.name)}</small></button>`).join("")}
$("#atabs").onclick=e=>{if(e.target.dataset.g){g=e.target.dataset.g;$$("#atabs .tab").forEach(b=>b.classList.toggle("on",b===e.target));render()}};
box.onclick=e=>{const c=e.target.closest(".lcard");if(!c)return;const x=a[c.dataset.i];openModal(`<div class="ur" style="font-size:5rem;text-align:center;color:var(--forest)">${esc(x.letter)}</div><p><strong>Letter name:</strong> ${esc(x.name)}</p><p><strong>Sound (IPA):</strong> ${esc(x.ipa)}</p><p class="src">Source: Wikipedia, Hindko, "Hindko Perso-Arabic alphabet" table.</p>`)};
render()})();
