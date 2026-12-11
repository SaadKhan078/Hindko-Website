const CONTACT_EMAIL="";
$("#cform").onsubmit=e=>{e.preventDefault();let ok=true;
 const chk=(id,msg,test)=>{const v=$("#"+id).value.trim();$("#e-"+id).textContent=test(v)?"":msg;if(!test(v))ok=false;return v};
 const n=chk("n","Enter your name.",v=>v),em=chk("e","Enter a valid email address.",v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)),s=chk("s","Enter a subject.",v=>v),m=chk("m","Enter a message of at least 10 characters.",v=>v.length>=10);
 if(!ok)return;
 $("#cstatus").textContent="No server is connected. Your email app should open with this message ready to send.";
 location.href=`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(m+"\n\nFrom: "+n+" ("+em+")")}`};
