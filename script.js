// ===== CONFIGURAÇÃO =====
const WHATSAPP = "5551989449333";
const MSG = "Olá! Acessei o site da Elo Segurança do Trabalho e gostaria de conhecer melhor as soluções para minha empresa.";
// ========================
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$$('[data-wa]').forEach(a=>{a.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(a.dataset.msg||MSG)}`;a.target="_blank";a.rel="noopener"});
$('#yr').textContent=new Date().getFullYear();
const portraitTag=$('.portrait .tag');
if(portraitTag&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const firstTag='Por trás de cada uniforme existe uma história que merece proteção.';
  const secondTag='porque segurança também é estar presente em cada detalhe do dia a dia';
  let showingSecond=false;
  setInterval(()=>{showingSecond=!showingSecond;portraitTag.textContent=showingSecond?secondTag:firstTag},6250);
}
const nav=$('#nav'),bg=$('.burger');
bg.onclick=()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
$$('#nav a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');bg.setAttribute('aria-expanded',false)});
// Carrossel "trem" da jornada (loop infinito; desligado se o usuário prefere menos movimento)
const ol=$('.steps');
if(ol&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  [...ol.children].forEach(li=>{const c=li.cloneNode(true);c.setAttribute('aria-hidden','true');ol.appendChild(c)});
  ol.classList.add('train');
  const trainWrap=ol.parentElement;
  trainWrap.addEventListener('pointerdown',event=>{
    if(event.pointerType==='touch')trainWrap.classList.add('is-touching');
  });
  const resumeTrain=()=>trainWrap.classList.remove('is-touching');
  window.addEventListener('pointerup',resumeTrain);
  window.addEventListener('pointercancel',resumeTrain);
}
const wa=$('.wa');
if(wa){
  const targets=$$('a:not(.wa),button,summary,input,select,textarea,iframe,article,li,.note');
  let scheduled=false;
  const updateWaVisibility=()=>{
    if(scheduled)return;
    scheduled=true;
    requestAnimationFrame(()=>{
      scheduled=false;
      const box=wa.getBoundingClientRect();
      const obscuresControl=targets.some(target=>{
        if(!target.getClientRects().length||getComputedStyle(target).visibility==='hidden')return false;
        const rect=target.getBoundingClientRect();
        return rect.width>0&&rect.height>0&&box.left<rect.right&&box.right>rect.left&&box.top<rect.bottom&&box.bottom>rect.top;
      });
      wa.classList.toggle('is-obscured',obscuresControl);
    });
  };
  window.addEventListener('scroll',updateWaVisibility,{passive:true});
  window.addEventListener('resize',updateWaVisibility);
  $$('details').forEach(details=>details.addEventListener('toggle',updateWaVisibility));
  updateWaVisibility();
}
