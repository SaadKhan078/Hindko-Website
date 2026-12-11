(async()=>{const L=await loadJSON("lessons.json"),list=$("#lessons"),view=$("#lesson-view");
if(!L){list.innerHTML=LOADERR;return}
const KEY="hindko_done";const done=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}};
const save=a=>{try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}};
function prog(){const p=Math.round(done().length/L.length*100);$("#pbar").style.width=p+"%";$("#ptext").textContent=p+"% complete ("+done().length+" of "+L.length+" lessons)"}
function render(){list.innerHTML=L.map(x=>`<div class="card reveal in"><span class="chip">${esc(x.minutes)} min</span>${done().includes(x.id)?' <span class="chip">Done</span>':""}<h3 style="margin-top:.5rem">Lesson ${x.id}: ${esc(x.title)}</h3><p>${esc(x.summary)}</p><button class="btn dark" data-id="${x.id}">Open lesson</button></div>`).join("");prog()}
function openLesson(id){const x=L.find(v=>v.id==id);if(!x)return;view.hidden=false;
 view.innerHTML=`<h2>Lesson ${x.id}: ${esc(x.title)}</h2>${x.body.map(p=>`<p>${p}</p>`).join("")}<h3>Key points</h3><ul>${x.points.map(p=>`<li>${p}</li>`).join("")}</ul><p class="src">Sources: ${x.sources}</p>
 <p><button class="btn dark" id="mark">${done().includes(x.id)?"Mark as not done":"Mark as complete"}</button></p>
 <p><button class="tab" id="pv" ${x.id==1?"disabled":""}>Previous lesson</button> <button class="tab" id="nx" ${x.id==L.length?"disabled":""}>Next lesson</button></p>`;
 $("#mark").onclick=()=>{let d=done();d=d.includes(x.id)?d.filter(i=>i!==x.id):[...d,x.id];save(d);render();openLesson(x.id)};
 $("#pv").onclick=()=>openLesson(x.id-1);$("#nx").onclick=()=>openLesson(x.id+1);view.scrollIntoView({behavior:"smooth"})}
list.onclick=e=>{if(e.target.dataset.id)openLesson(e.target.dataset.id)};render();
const p=new URLSearchParams(location.search).get("lesson");if(p)openLesson(p)})();
