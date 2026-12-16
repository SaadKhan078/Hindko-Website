(async()=>{const m=await loadJSON("media.json"),box=$("#media");
const type=s=>/\.mp4(\?|$)/i.test(s)?"video/mp4":"video/webm";
if(!m){box.innerHTML=LOADERR}else box.innerHTML=m.map((x,i)=>`<article class="card" style="margin-bottom:1.2rem" data-i="${i}"><span class="chip">${esc(x.kind)}</span><h3 style="margin-top:.5rem">${esc(x.title)}</h3><p>${esc(x.desc)}</p><video controls preload="metadata" playsinline>${x.sources.map(s=>`<source src="${esc(s)}" type="${type(s)}">`).join("")}</video><p class="src">${esc(x.credit)}</p></article>`).join("");
/* if no file can be loaded, show the Wikimedia Commons embedded player inside this page */
$$("#media video").forEach(v=>{const ss=v.querySelectorAll("source"),x=m[v.closest("article").dataset.i];
 const swap=()=>{if(!v.isConnected)return;v.outerHTML=`<div class="vframe"><iframe src="${esc(x.embed)}" title="${esc(x.title)}" allowfullscreen allow="fullscreen; picture-in-picture"></iframe></div>`};
 ss[ss.length-1].addEventListener("error",swap);v.addEventListener("error",()=>{if(!v.currentSrc)swap()})});
const fi=$("#afile"),pl=$("#aplayer");
fi.onchange=()=>{const f=fi.files[0];if(!f)return;if(!f.type.startsWith("audio/")&&!f.type.startsWith("video/")){$("#amsg").textContent="That file is not audio. Choose an MP3, M4A, WAV or OGG recording.";return}
 pl.src=URL.createObjectURL(f);pl.hidden=false;$("#amsg").textContent="Playing from your device: "+f.name+". Nothing is uploaded.";pl.play().catch(()=>{})}})();
