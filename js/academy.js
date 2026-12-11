(async()=>{const box=$("#gcards");if(!box)return;const data=await loadJSON("grammar.json");if(!data){box.innerHTML=LOADERR;return}
const KEY="hindko_academy",st=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{done:[],best:{}}}catch(e){return{done:[],best:{}}}};
const cls={"Verified":"st-v","Partly verified":"st-p","Needs research":"st-r"};let lv="All";
$("#gtabs").innerHTML=["All","Beginner","Intermediate","Advanced"].map(x=>`<button class="tab${x==="All"?" on":""}" data-l="${x}">${x}</button>`).join("");
function render(){const s=st(),p=Math.round(s.done.length/data.length*100);$("#gbar").style.width=p+"%";$("#gtext").textContent=p+"% complete ("+s.done.length+" of "+data.length+" lessons)";
 box.innerHTML=data.filter(x=>lv==="All"||x.level===lv).map(x=>`<a class="card tile lessoncard" href="${esc(x.slug)}.html"><span class="chip">${esc(x.level)}</span> <span class="chip ${cls[x.status]}">${esc(x.status)}</span>${s.done.includes(x.id)?' <span class="chip">Done</span>':""}<h3 style="margin-top:.6rem">${x.id}. ${esc(x.title)}</h3><p>${esc(x.summary)}</p>${s.best[x.id]!=null?`<p class="src">Best practice score: ${s.best[x.id]} / ${x.practice.length}</p>`:""}</a>`).join("")}
$("#gtabs").onclick=e=>{if(e.target.dataset.l){lv=e.target.dataset.l;$$("#gtabs .tab").forEach(b=>b.classList.toggle("on",b===e.target));render()}};render()})();
