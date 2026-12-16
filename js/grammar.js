(async()=>{const boxes=$$(".practice");if(!boxes.length)return;
const KEY="hindko_academy",st=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{done:[],best:{}}}catch(e){return{done:[],best:{}}}},sv=s=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
const data=await loadJSON("grammar.json");if(!data){boxes.forEach(b=>b.innerHTML=LOADERR);return}
boxes.forEach(box=>{const lesson=data.find(x=>x.id==box.dataset.lesson),Q=lesson.practice;let score=0,answered=0;
 box.innerHTML=Q.map((q,i)=>`<div class="pq" data-i="${i}"><p><strong>${i+1}.</strong> ${esc(q.q)}</p>${q.options.map((o,k)=>`<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}<p class="fb" role="status"></p></div>`).join("")+`<p class="pscore" role="status"></p>`;
 box.onclick=e=>{const o=e.target.closest(".opt");if(!o||o.disabled)return;const pq=o.closest(".pq"),q=Q[pq.dataset.i],k=+o.dataset.k;
  $$(".opt",pq).forEach(b=>b.disabled=true);$$(".opt",pq)[q.answer].classList.add("ok");
  if(k===q.answer)score++;else o.classList.add("bad");pq.querySelector(".fb").innerHTML=(k===q.answer?"<strong>Correct.</strong> ":"<strong>Not quite.</strong> ")+esc(q.explain);
  if(++answered===Q.length){const s=st();s.best[lesson.id]=Math.max(s.best[lesson.id]||0,score);sv(s);$(".pscore",box).innerHTML=`<strong>Your score: ${score} / ${Q.length}.</strong> ${score===Q.length?"Excellent!":"Read the lesson again and retry by reloading the page."}`}};
});
$$(".markdone").forEach(b=>{const id=+b.dataset.lesson,paint=()=>{b.textContent=st().done.includes(id)?"Completed (tap to undo)":"Mark lesson complete"};paint();
 b.onclick=()=>{const s=st();s.done=s.done.includes(id)?s.done.filter(x=>x!==id):[...s.done,id];sv(s);paint()}})})();

(()=>{const b=document.querySelector(".markdone");if(!b)return;const id=b.dataset.lesson,h=document.querySelector(".page-head h1");const a=[...document.querySelectorAll(".pn a")].find(x=>/lesson-/.test(x.getAttribute("href")||""));const slug=location.pathname.split("/").pop().replace(".html","");if(/^lesson-/.test(slug)&&h)try{localStorage.setItem("hindko_last",JSON.stringify({id:id,slug:slug,title:h.textContent}))}catch(e){}})();
