function cvFail(img){const d=document.createElement("div");d.className="cvf c"+(1+img.dataset.c%3);d.textContent=img.alt;img.replaceWith(d)}
(async()=>{const d=await loadJSON("library.json"),box=$("#lib");
if(!d){box.innerHTML=LOADERR;return}
const secs=["Books","Research","Articles and blogs","Organisations"];let f="All";
$("#lcats").innerHTML=["All",...secs].map(x=>`<button class="tab${x==="All"?" on":""}" data-c="${esc(x)}">${esc(x)}</button>`).join("");
function render(){let n=0;box.innerHTML=secs.filter(s=>f==="All"||f===s).map(s=>{const r=d.filter(x=>x.section===s);if(!r.length)return"";
 return `<div class="lsec"><h2>${esc(s)} <small class="muted" style="font:400 .9rem DM Sans,sans-serif">(${r.length})</small></h2><div class="shelf">${r.map(x=>{n++;const cv=x.cover?`<img class="cv" src="${esc(x.cover)}" alt="${esc(x.title)}" loading="lazy" data-c="${n}" onerror="cvFail(this)">`:`<div class="cvf c${1+n%3}">${esc(x.publisher||x.type)}</div>`;
 return `<article class="item">${cv}<div><span class="chip">${esc(x.type)}</span><h3>${esc(x.title)}</h3><p class="muted">${esc(x.author)}${x.year?" · "+esc(x.year):""}</p><p>${esc(x.desc)}</p><p><strong>Access:</strong> ${esc(x.status)}</p><a class="btn dark" href="${esc(x.url)}"${/^https?:/.test(x.url)?' target="_blank" rel="noopener"':""}>${esc(x.action)}</a></div></article>`}).join("")}</div></div>`}).join("")}
$("#lcats").onclick=e=>{if(e.target.dataset.c){f=e.target.dataset.c;$$("#lcats .tab").forEach(b=>b.classList.toggle("on",b===e.target));render()}};render()})();
