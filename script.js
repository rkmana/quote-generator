'use strict';

const entries = [
  ['perspective','A different view begins the moment you stop insisting on the old one.'],
  ['calm','Leave a little room in the day for nothing in particular.'],
  ['focus','Give the work in front of you the attention you keep saving for the perfect plan.'],
  ['courage','You can be nervous and still be ready to begin.'],
  ['creativity','Make something small enough to finish and strange enough to remember.'],
  ['perspective','Distance doesn’t always make a problem smaller. Sometimes it shows you where to begin.'],
  ['calm','Not every empty hour is waiting to be filled.'],
  ['focus','Pick one thing you can finish before you make a list of ten more.'],
  ['courage','Let the first attempt be evidence that you started, not a verdict on where you’ll end.'],
  ['creativity','Follow the detail you can’t quite explain. It may know the way.'],
  ['perspective','The future rarely looks clear from the middle of an ordinary Tuesday.'],
  ['calm','Before you answer the whole day, take one full breath.'],
  ['focus','Make the next decision small enough that you can actually make it.'],
  ['courage','You don’t have to borrow someone else’s confidence to take your next step.'],
  ['creativity','A rough idea on paper is easier to meet than a perfect idea in your head.'],
  ['perspective','One bad hour is a poor narrator for the rest of your life.'],
  ['calm','A slower pace still takes you somewhere.'],
  ['focus','Spend your best hour making progress, not proving you are busy.'],
  ['courage','An honest question can take you farther than a confident guess.'],
  ['creativity','If the work feels flat, try changing what you’re paying attention to.'],
  ['perspective','The same map can feel different when you decide what you’re looking for.'],
  ['calm','Rest is allowed before you run out of things to give.'],
  ['focus','Getting back to the work is part of doing the work.'],
  ['courage','Begin with what you can carry. You can come back for the rest.'],
  ['creativity','Give your draft one idea it wouldn’t have had if you were trying to impress someone.'],
  ['perspective','You may not need a new road. You might need to look up from the directions.'],
  ['calm','There is nothing wrong with a quiet answer to a loud day.'],
  ['focus','Close a few doors for an hour so you can walk through one.']
];
const quotes = entries.map(([category, text], i) => ({ id: 'sh-' + (i+1), category, text }));
const categories = ['all','perspective','calm','focus','courage','creativity'];
const names = {all:'All quotes',perspective:'Perspective',calm:'Calm',focus:'Focus',courage:'Courage',creativity:'Creativity'};
const lookup = new Map(quotes.map(q => [q.id, q]));
const key = 'small-hours.saved.v1';
const textFor = q => '“' + q.text + '” — Small Hours';

function nextQuote(category, current, random = Math.random){
  const pool = quotes.filter(q => category === 'all' || q.category === category);
  const fresh = pool.filter(q => q.id !== current);
  return (fresh.length ? fresh[Math.floor(random()*fresh.length)] : pool[0]) || quotes[0];
}
function savedIds(raw){
  try {
    const value = JSON.parse(raw);
    return Array.isArray(value) ? [...new Set(value.filter(x => lookup.has(x)))] : [];
  } catch { return []; }
}
function sharingUrl(q){
  const url = new URL('https://twitter.com/intent/tweet');
  url.searchParams.set('text',textFor(q));
  return url.href;
}

if(typeof module !== 'undefined' && module.exports) module.exports={quotes,categories,nextQuote,savedIds,sharingUrl,textFor};
else {
  const byId = id => document.getElementById(id);
  const figure = byId('quote-figure'), notice = byId('notice'), list = byId('saved-list');
  const dialog = byId('saved-dialog'), copyDialog = byId('copy-dialog');
  let saved = [], category = 'all', current = quotes[0], timer;
  try { saved = savedIds(window.localStorage.getItem(key)); } catch { /* works for the current tab */ }
  const num = n => String(n).padStart(2,'0');
  function say(message){ clearTimeout(timer);notice.textContent=message;timer=setTimeout(()=>notice.textContent='',4300); }
  function button(label, onClick){
    const b = document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',onClick);return b;
  }
  function refreshButtons(){
    const on=saved.includes(current.id);byId('save').setAttribute('aria-pressed',String(on));
    byId('save').querySelector('span').textContent=on?'Saved':'Save';
    byId('saved-count').textContent=saved.length;
  }
  function render(animate){
    byId('quote').textContent=current.text;
    byId('quote-category').textContent=names[current.category];
    byId('quote-number').textContent='No. '+num(quotes.indexOf(current)+1)+' / '+quotes.length;
    byId('share').href=sharingUrl(current);
    figure.classList.toggle('long',current.text.length>118);
    if(animate){figure.classList.remove('swap');requestAnimationFrame(()=>figure.classList.add('swap'))}
    for(const b of byId('filters').children)b.setAttribute('aria-pressed',String(category===b.dataset.choice));
    refreshButtons();
  }
  function save(id){
    const on=saved.includes(id);
    saved=on?saved.filter(x=>x!==id):[id,...saved];
    let kept=true;
    try { window.localStorage.setItem(key,JSON.stringify(saved)); } catch { kept=false; }
    refreshButtons();
    if(!dialog.open)say(kept?(on?'Removed from saved quotes.':'Saved to your collection.'):'Changes are kept only until this page closes.');
    return kept;
  }
  function showCollection(){
    list.replaceChildren();
    if(!saved.length){
      const p=document.createElement('p');p.textContent='Nothing saved yet. Use Save on any quote to keep it here.';list.append(p);return;
    }
    for(const id of saved){
      const q=lookup.get(id), row=document.createElement('div'), copy=document.createElement('div');
      row.className='saved-row';const p=document.createElement('p');p.textContent=q.text;
      const small=document.createElement('small');small.textContent=names[q.category];copy.append(p,small);
      const actions=document.createElement('div');actions.className='saved-actions';
      actions.append(button('Open',()=>{current=q;category=q.category;render(false);dialog.close();byId('new-quote').focus()}),
        button('Remove',()=>{const persisted=save(q.id);showCollection();if(!persisted){const msg=document.createElement('p');msg.setAttribute('role','status');msg.textContent='Changes are kept only until this page closes.';list.prepend(msg)}const next=list.querySelector('button');(next||dialog.querySelector('button')).focus()}));
      row.append(copy,actions);list.append(row);
    }
  }
  for(const choice of categories){
    const b=button(names[choice],()=>{
      if(category===choice)return;category=choice;
      if(choice!=='all'&&current.category!==choice)current=nextQuote(choice,current.id);
      render(true);
    });
    b.dataset.choice=choice;byId('filters').append(b);
  }
  byId('save').onclick=()=>save(current.id);
  byId('collection').onclick=()=>{showCollection();dialog.showModal()};
  byId('new-quote').onclick=()=>{current=nextQuote(category,current.id);render(true)};
  byId('copy').onclick=async()=>{
    const text=textFor(current);
    let timeout;
    try {
      if(!navigator.clipboard?.writeText)throw Error('Clipboard unavailable');
      await Promise.race([navigator.clipboard.writeText(text),new Promise((_,reject)=>{
        timeout=setTimeout(()=>reject(Error('Clipboard timed out')),1600);
      })]);
      say('Quote copied.');
    } catch {
      const field=byId('copy-text');field.value=text;
      if(!copyDialog.open)copyDialog.showModal();field.focus();field.select();
    } finally { clearTimeout(timeout); }
  };
  render(false);
}

