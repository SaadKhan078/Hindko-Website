const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
async function loadJSON(f){try{const r=await fetch("data/"+f);if(!r.ok)throw 0;return await r.json()}catch(e){return null}}
const LOADERR='<p class="warn">Could not load data. Preview with a local server (python3 -m http.server) or deploy the site; opening the HTML file directly blocks JSON loading.</p>';
function openModal(h){$("#modal-body").innerHTML=h;$("#modal").hidden=false;$(".mclose").focus()}
function closeModal(){$("#modal").hidden=true}
$(".mclose").onclick=closeModal;$("#modal").onclick=e=>{if(e.target.id==="modal")closeModal()};document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
const burger=$("#burger"),mainNav=$("#nav");burger.onclick=()=>{const o=mainNav.classList.toggle("open");burger.setAttribute("aria-expanded",o)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});
function observe(){$$(".reveal:not(.in)").forEach(el=>io.observe(el))}observe();
const toTopBtn=$("#totop");addEventListener("scroll",()=>{toTopBtn.hidden=scrollY<400},{passive:true});toTopBtn.onclick=()=>scrollTo({top:0});

/* scroll effects */
const sp=document.createElement("div");sp.className="sp";document.body.appendChild(sp);
const calli=$(".hero .calli"),reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
addEventListener("scroll",()=>{const h=document.documentElement.scrollHeight-innerHeight;sp.style.width=(h>0?scrollY/h*100:0)+"%";if(calli&&!reduce&&scrollY<700)calli.style.translate="0 "+(scrollY*.18)+"px"},{passive:true});
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const m=e.target.textContent.match(/^([\d.]+)(.*)$/);if(!m||reduce)return;const to=parseFloat(m[1]),dec=(m[1].split(".")[1]||"").length,t0=performance.now();
 (function f(t){const p=Math.min((t-t0)/1000,1),v=to*(1-Math.pow(1-p,3));e.target.textContent=v.toFixed(dec)+m[2];if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
function autoReveal(){$$("main .card:not(.wotd), main .row, main .lcard, main .stat, main figure, main h2, main .proverb, main .item").forEach(el=>{
 if(el.closest(".hero")||el.closest("#lesson-view")||el.dataset.rv)return;el.dataset.rv=1;const sib=[...el.parentNode.children].indexOf(el);el.style.setProperty("--d",Math.min(sib,8)*.06+"s");el.classList.add("reveal");
 const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){o.disconnect();el.classList.add("in");setTimeout(()=>el.classList.remove("reveal","in"),1000)}},{threshold:.08,rootMargin:"0px 0px -4% 0px"});o.observe(el)});
 $$(".stat b").forEach(b=>{if(!b.dataset.cv){b.dataset.cv=1;cio.observe(b)}})}
autoReveal();let rt;const mainEl=$("#main")||document.body;new MutationObserver(()=>{clearTimeout(rt);rt=setTimeout(autoReveal,60)}).observe(mainEl,{childList:true,subtree:true});
/* speaker button: shown only for entries that have a recording by a native speaker */
const SPKSVG='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function spkBtn(t,a){return a?`<button type="button" class="spk" data-audio="${esc(a)}" aria-label="Hear ${esc(t)}">${SPKSVG}</button>`:""}
let hAudio=null;
function hear(a,btn){if(hAudio){hAudio.pause()}$$(".spk.on").forEach(b=>b.classList.remove("on"));hAudio=new Audio(a);btn&&btn.classList.add("on");hAudio.onended=()=>btn&&btn.classList.remove("on");hAudio.onerror=()=>{btn&&btn.classList.remove("on");openModal("<p>This recording could not be played.</p>")};hAudio.play().catch(()=>{})}
function hearClick(e){const b=e.target.closest(".spk");if(!b)return false;e.stopPropagation();hear(b.dataset.audio,b);return true}
document.addEventListener("click",e=>{if(e.target.closest("#modal .spk"))hearClick(e)});
