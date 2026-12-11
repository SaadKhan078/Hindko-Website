(async()=>{const data=await loadJSON("quiz.json"),box=$("#quiz");
if(!data){box.innerHTML=LOADERR;return}
const Q=data.questions;let i=0,score=0,answered=false;
function show(){answered=false;const q=Q[i];box.innerHTML=`<p class="muted">Question ${i+1} of ${Q.length} · Score ${score}</p><div class="bar-track"><div class="bar-fill" style="width:${i/Q.length*100}%"></div></div><h2 style="margin-top:1rem;font-size:1.25rem">${esc(q.question)}</h2>${q.options.map((o,k)=>`<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}<p id="fb" role="status"></p><button class="btn dark" id="next" hidden>${i===Q.length-1?"See result":"Next question"}</button>`}
box.onclick=e=>{const o=e.target.closest(".opt");
 if(o&&!answered){answered=true;const q=Q[i],k=+o.dataset.k;$$(".opt").forEach(b=>b.disabled=true);
  $$(".opt")[q.answer].classList.add("ok");if(k===q.answer){score++;$("#fb").innerHTML="<strong>Correct.</strong> "+esc(q.explain)}else{o.classList.add("bad");$("#fb").innerHTML="<strong>Not quite.</strong> "+esc(q.explain)}$("#next").hidden=false}
 if(e.target.id==="next"){i++;i<Q.length?show():result()}
 if(e.target.id==="again"){i=0;score=0;show()}};
function result(){box.innerHTML=`<h2>Your result</h2><p style="font-size:2.2rem;margin:.2rem 0">${score} / ${Q.length}</p><div class="bar-track"><div class="bar-fill" style="width:${score/Q.length*100}%"></div></div><p>${score>=Q.length*.8?"Excellent. You know the basics of Hindko well.":"Review the Learn and About pages, then try again."}</p><button class="btn dark" id="again">Restart quiz</button>`}
show()})();
