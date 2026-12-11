(async()=>{const m=await loadJSON("media.json"),box=$("#media");
if(m)box.innerHTML=m.map(x=>`<article class="card" style="margin-bottom:1.2rem"><span class="chip">${esc(x.kind)}</span><h3 style="margin-top:.5rem">${esc(x.title)}</h3><p>${esc(x.desc)}</p>
 ${x.kind==="video"?`<video controls preload="none" playsinline src="${esc(x.src)}"></video>`:`<audio controls preload="none" src="${esc(x.src)}"></audio>`}
 <p class="src">${esc(x.credit)} · <a href="${esc(x.page)}" target="_blank" rel="noopener">Original page</a>. If it does not play, open the original page.</p></article>`).join("");
else box.innerHTML=LOADERR;
const fi=$("#afile"),pl=$("#aplayer");
fi.onchange=()=>{const f=fi.files[0];if(!f)return;if(!f.type.startsWith("audio/")&&!f.type.startsWith("video/")){$("#amsg").textContent="That file is not audio. Choose an MP3, M4A, WAV or OGG recording.";return}
 pl.src=URL.createObjectURL(f);pl.hidden=false;$("#amsg").textContent="Playing from your device: "+f.name+". Nothing is uploaded.";pl.play().catch(()=>{})}})();
