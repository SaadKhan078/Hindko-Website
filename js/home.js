(async()=>{const d=await loadJSON("dictionary.json");if(!d){$("#wotd").innerHTML=LOADERR;return}
const w=d[new Date().getDate()%d.length];
$("#wotd").innerHTML=`<h3>Word of the day</h3><div class="rw" style="font-family:Fraunces,serif;font-size:2rem;color:var(--forest)">${esc(w.roman)} <span class="ipa" style="font-size:1rem;color:var(--emerald)">${esc(w.ipa)}</span></div><p><strong>${esc(w.english)}</strong> · <span class="ur">${esc(w.urdu)}</span></p><span class="chip">${esc(w.dialect)}</span><p class="src">${esc(w.source)}</p>`;
$("#popular").innerHTML=d.slice(0,4).map(x=>`<a class="card tile reveal" href="dictionary.html?q=${encodeURIComponent(x.roman)}"><h3>${esc(x.roman)}</h3><p>${esc(x.english)} · ${esc(x.dialect)}</p></a>`).join("");observe()})();
