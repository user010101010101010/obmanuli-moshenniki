(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const buttons = [...document.querySelectorAll('[data-scenario]')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  function select(index){
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    panels.forEach((p,i)=>{p.hidden=i!==index;});
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>select(i)));
  if(buttons.length) select(0);
  const items = [...document.querySelectorAll('[data-check]')];
  const key='bereg-landing-checklist-v1';
  let saved=[];
  try{const parsed=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(parsed))saved=parsed;}catch{}
  items.forEach((el,i)=>{el.checked=saved.includes(i);});
  const bar=document.querySelector('#progress');
  const status=document.querySelector('#check-status');
  const label=document.querySelector('.local-note');
  let writable=true;
  function refresh(){
    const checked=items.flatMap((item,i)=>item.checked?[i]:[]);
    bar.value=checked.length;
    status.textContent=checked.length+' из '+items.length+' выполнено';
    try{localStorage.setItem(key,JSON.stringify(checked));}catch{writable=false;}
    if(!writable&&label)label.textContent='Отметки доступны до закрытия страницы.';
  }
  items.forEach(el=>el.addEventListener('change',refresh));
  document.querySelector('#reset-check')?.addEventListener('click',()=>{items.forEach(el=>{el.checked=false;});refresh();});
  refresh();
})();
