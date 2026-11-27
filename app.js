const KEY='punk-study-custom-cards-v1';
let custom=[];
try{custom=JSON.parse(localStorage.getItem(KEY)||'[]')}catch{custom=[]}
let cards=[...DEFAULT_CARDS,...custom];
let current=Math.floor(Math.random()*cards.length);
let mode='random';
const q=s=>document.querySelector(s);
const card=q('#card');
const dialog=q('#dialog');

function announce(message){q('#status').textContent=message||''}
function show(i,message=''){
  if(!cards.length)return;
  current=(i+cards.length)%cards.length;
  card.classList.remove('flipped');
  card.setAttribute('aria-pressed','false');
  q('#front').textContent=cards[current].front;
  q('#back').textContent=cards[current].back;
  q('#count').textContent=`${current+1} / ${cards.length}`;
  announce(message);
}
function drawRandom(message='NEW CARD DRAWN. KEEP IT OR REJECT IT.'){
  let n=current;
  while(cards.length>1&&n===current)n=Math.floor(Math.random()*cards.length);
  show(n,message);
}
function setMode(nextMode){
  mode=nextMode;
  const random=mode==='random';
  q('#randomControls').classList.toggle('hidden',!random);
  q('#browseControls').classList.toggle('hidden',random);
  q('#randomMode').classList.toggle('active',random);
  q('#browseMode').classList.toggle('active',!random);
  q('#randomMode').setAttribute('aria-pressed',String(random));
  q('#browseMode').setAttribute('aria-pressed',String(!random));
  q('#modeLabel').textContent=random?'ONE SUGGESTION, NOT AN ORDER':'BROWSE THE WHOLE DECK';
  show(current,random?'RANDOM MODE. DRAW WHEN YOU WANT.':'BROWSE MODE. USE PREVIOUS AND NEXT.');
}
function persist(){
  localStorage.setItem(KEY,JSON.stringify(custom));
  cards=[...DEFAULT_CARDS,...custom];
  if(current>=cards.length)current=Math.max(0,cards.length-1);
  show(current,'PERSONAL DECK UPDATED.');
}
function renderCustom(){
  const list=q('#customList');
  list.innerHTML='';
  custom.forEach((c,i)=>{
    const row=document.createElement('div');row.className='custom';
    const txt=document.createElement('p');
    const title=document.createElement('b');title.textContent=c.front;
    const detail=document.createElement('span');detail.textContent=c.back;
    txt.append(title,detail);
    const del=document.createElement('button');del.type='button';del.textContent='DELETE';
    del.addEventListener('click',()=>{custom.splice(i,1);persist();renderCustom();q('#message').textContent='Card deleted from this device.'});
    row.append(txt,del);list.append(row);
  });
  if(!custom.length)list.textContent='No personal cards yet. Totally optional.';
}
function closeMyCards(){dialog.close();announce('BACK TO THE DECK.');card.focus()}

card.addEventListener('click',()=>{
  card.classList.toggle('flipped');
  card.setAttribute('aria-pressed',String(card.classList.contains('flipped')));
});
q('#random').addEventListener('click',()=>drawRandom('RANDOM CARD DRAWN.'));
q('#again').addEventListener('click',()=>drawRandom('REJECTED. HERE IS ANOTHER OPTION.'));
q('#randomMode').addEventListener('click',()=>setMode('random'));
q('#browseMode').addEventListener('click',()=>setMode('browse'));
q('#previous').addEventListener('click',()=>show(current-1,'PREVIOUS CARD.'));
q('#next').addEventListener('click',()=>show(current+1,'NEXT CARD.'));
q('#firstCard').addEventListener('click',()=>show(0,'STARTING AT CARD 1.'));
q('#manage').addEventListener('click',()=>{renderCustom();q('#message').textContent='';dialog.showModal()});
q('#backToDeckTop').addEventListener('click',closeMyCards);
q('#backToDeckBottom').addEventListener('click',closeMyCards);
dialog.addEventListener('cancel',e=>{e.preventDefault();closeMyCards()});
q('#save').addEventListener('click',()=>{
  const front=q('#newFront').value.trim();
  const back=q('#newBack').value.trim();
  if(!front||!back){q('#message').textContent='Add both sides, or go back. No pressure.';return}
  custom.push({front,back,custom:true});
  persist();
  q('#newFront').value='';q('#newBack').value='';
  q('#message').textContent='Card added to this device.';
  renderCustom();
});
show(current,'TAP THE CARD FOR MORE.');
setMode('random');
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js');