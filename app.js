(() => {
  'use strict';
  const E=SoulEngine,$=id=>document.getElementById(id),KEY='douluo-destiny-v1',ARCHIVE='douluo-collection-v1';
  let state=E.fresh(),collection=[],spinning=false,awaitingNext=false,angle=0,toastTimer;
  let storageOK=true;
  try{const saved=JSON.parse(localStorage.getItem(KEY));if(E.valid(saved))state=saved;const list=JSON.parse(localStorage.getItem(ARCHIVE));if(Array.isArray(list))collection=list.filter(x=>x&&typeof x.title==='string'&&typeof x.name==='string'&&typeof x.spirit==='string'&&Number.isFinite(x.level)&&Number.isFinite(x.age)).slice(-50);}catch{storageOK=false;}
  const safe=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));localStorage.setItem(ARCHIVE,JSON.stringify(collection));}catch{storageOK=false;}$('saveNote').textContent=storageOK?'进度自动保存在此浏览器':'此浏览器无法保存，请导出人生记录';}
  function toast(text){$('toast').textContent=text;$('toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),2600);}
  function modal(title,html){$('modalTitle').textContent=title;$('modalBody').innerHTML=html;if(!$('modal').open)$('modal').showModal();}
  const pick=i=>state.picks.length>i?E.stages[i].items[state.picks[i]]:null;
  function renderWheel(index){const items=E.stages[index].items,n=items.length;const colors=['#344535','#263a30','#4b5137','#2d4033','#3d4b36','#293d32','#505339','#304134'];let svg='';for(let i=0;i<n;i++){const a=(i/n*360-90)*Math.PI/180,b=((i+1)/n*360-90)*Math.PI/180,mid=(a+b)/2;const x=200+198*Math.cos(a),y=200+198*Math.sin(a),x2=200+198*Math.cos(b),y2=200+198*Math.sin(b);svg+=`<path d="M200,200 L${x},${y} A198,198 0 0 1 ${x2},${y2} Z" fill="${colors[i]}" stroke="#a9975b88" stroke-width=".8"/>`;const tx=200+139*Math.cos(mid),ty=200+139*Math.sin(mid);let rotation=(mid*180/Math.PI)+90;if(rotation>90&&rotation<270)rotation+=180;svg+=`<text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="middle" transform="rotate(${rotation} ${tx} ${ty})" fill="#d4d4b1" font-size="16" font-family="SimSun,serif" letter-spacing="2">${safe(items[i].name)}</text>`;}$('wheelSvg').innerHTML=svg;angle=0;$('wheel').style.transition='none';$('wheel').style.transform='rotate(0deg)';}
  function render(){
    $('heroName').value=state.name;$('heroName').disabled=spinning;
    const live=state.phase!=='awakening';
    $('profileStatus').textContent=state.phase==='ended'?state.ended.title:live?E.rank(state)+' · 修行中':'等待觉醒的旅人';
    $('profileFacts').innerHTML=E.stages.map((s,i)=>`<div class="fact"><span>${['◇','✧','△','❖'][i]} ${['出生之地','觉醒武魂','先天魂力','命定天赋'][i]}</span><strong class="${pick(i)?'':'locked'}">${pick(i)?safe(pick(i).name):'尚未揭晓'}</strong></div>`).join('');
    $('levelText').innerHTML=`${live?Math.floor(state.level):'—'} <small>/ 99</small>`;$('levelBar').style.width=(live?state.level/99*100:0)+'%';$('levelHint').textContent=live?`${E.rank(state)} · ${state.age} 岁 · ${state.phase==='ended'?'旅途已收录':'继续书写你的故事'}`:'你的故事，尚未开始。';
    $('ringCount').textContent=`${state.rings.length} / 9`;$('soulRings').innerHTML=Array.from({length:9},(_,i)=>{const y=state.rings[i],c=y>=100000?'#e47e73':y>=10000?'#aca4d1':y>=1000?'#b793dc':'#e2cd6b';return `<span class="soul-ring ${y?'earned':''}" style="${y?'color:'+c:''}" title="${y?y+'年魂环':'尚未获取'}"></span>`;}).join('');
    const index=Math.min(state.picks.length-((awaitingNext||spinning)?1:0),3);
    $('steps').innerHTML=E.stages.map((s,i)=>`<div class="step ${i<state.picks.length?'done':i===index?'active':''}"><span class="step-number">${i<state.picks.length?'✓':i+1}</span>${s.name}</div>`).join('');
    $('journeySteps').innerHTML=E.stages.map((s,i)=>`<div class="journey-step ${pick(i)?'done':i===index?'active':''}"><h3><span>0${i+1}</span>${['出生之地','武魂觉醒','先天魂力','命定天赋'][i]}</h3><p>${pick(i)?safe(pick(i).name):['故事将从这里开始','灵魂深处的力量','与生俱来的潜能','伴随一生的馈赠'][i]}</p></div>`).join('');
    $('stageCounter').textContent=live?'AWAKENING · COMPLETE':`AWAKENING · 0${index+1} / 04`;
    $('stageEyebrow').textContent=`第${['一','二','三','四'][index]}章 · ${E.stages[index].name}`;
    $('wheelTitle').textContent=live?'你的命运，已经启程。':E.stages[index].question;
    $('wheelDesc').textContent=live?'向下继续人生，书写属于你的魂师传记。':E.stages[index].desc;
    $('spinBtn').disabled=spinning;
    $('spinBtn').innerHTML=spinning?'✦ 命运正在转动…':live?'✦ 继续我的魂师人生 ↓':awaitingNext?(state.picks.length===4?'✦ 开启我的魂师人生 →':'下一次觉醒 →'):'<span>✦</span> 转动命运之轮 <span>↗</span>';
    $('lifePanel').hidden=!live;$('endingPanel').hidden=state.phase!=='ended';$('collectionCount').textContent=collection.length;
    if(live)renderLife();
  }
  function renderLife(){
    $('ageValue').textContent=state.age;$('lifeSubtitle').textContent=`${state.name} · ${pick(1).name} · ${E.rank(state)} · ${pick(3).name}`;
    $('lifeStats').innerHTML=[['魂力',Math.floor(state.level)+'级'],['体魄',Math.round(state.health)+'/120'],['魂币',state.wealth],['机缘',state.luck]].map(([k,v])=>`<span class="stat-chip">${k}<strong>${safe(v)}</strong></span>`).join('');
    $('timeline').innerHTML=[...state.logs].reverse().map(l=>`<div class="event ${l.special?'special':''}"><span class="event-age">${l.age} 岁 ${l.special?' / 命运的回响':''}</span><p>${safe(l.text)}</p></div>`).join('');
    document.querySelectorAll('[data-path]').forEach(b=>{b.classList.toggle('active',b.dataset.path===state.path);b.disabled=state.phase==='ended';b.setAttribute('aria-pressed',String(b.dataset.path===state.path));});
    $('yearBtn').disabled=$('autoBtn').disabled=!!state.pending||state.phase!=='life';
    $('choiceBox').hidden=!state.pending;
    if(state.pending){const c=E.choices[state.pending];$('choiceBox').innerHTML=`<h4>✦ ${c.title}</h4><p>${c.text}</p>`+c.options.map((o,i)=>`<button data-choice="${i}">${o.label}</button>`).join('');}
    if(state.phase==='ended'){$('endingPanel').innerHTML=`<div class="ending-icon">✧</div><div class="eyebrow" style="justify-content:center;margin-top:12px">YOUR LEGACY</div><h2>${safe(state.ended.title)}</h2><p>${safe(state.ended.text)}</p><p>${safe(state.name)} · ${safe(pick(1).name)} · ${state.age} 岁 · ${Math.floor(state.level)} 级 · ${state.rings.length} 道魂环</p><button class="primary" id="endingRestart">再赴一场新的人生 ↗</button>`;$('endingRestart').onclick=restart;}
  }
  function archive(){if(state.phase!=='ended'||state.archived)return;collection.push({title:state.ended.title,name:state.name,spirit:pick(1).name,age:state.age,level:Math.floor(state.level)});collection=collection.slice(-50);state.archived=true;}
  function afterYear(){archive();persist();render();if(state.pending)toast('命运出现分岔，请选择接下来要走的路');if(state.phase==='ended')$('endingPanel').scrollIntoView({behavior:'smooth',block:'center'});}
  $('spinBtn').onclick=async()=>{
    if(spinning)return;
    if(state.phase!=='awakening'){$('lifePanel').scrollIntoView({behavior:'smooth'});return;}
    if(awaitingNext){awaitingNext=false;if(state.picks.length===4){E.start(state);persist();render();$('lifePanel').scrollIntoView({behavior:'smooth',block:'start'});return;}renderWheel(state.picks.length);$('drawResult').classList.remove('drawn');$('drawResult').innerHTML='<span>✧</span> 下一个答案，正在等待你';render();return;}
    if(state.picks.length===4){E.start(state);persist();render();return;}
    const current=state.picks.length;const result=E.draw(state);spinning=true;render();const target=360*5+360-(result.index+.5)*45;const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?20:3200;
    $('wheel').getBoundingClientRect();$('wheel').style.transition=`transform ${duration}ms cubic-bezier(.14,.72,.12,1)`;angle=target;$('wheel').style.transform=`rotate(${angle}deg)`;
    await new Promise(r=>setTimeout(r,duration+60));
    spinning=false;awaitingNext=true;persist();render();$('stageEyebrow').textContent=`第${['一','二','三','四'][current]}章 · 觉醒完成`;$('drawResult').classList.add('drawn');$('drawResult').textContent='✦ '+result.item.name+' · 命运已落定';$('wheelDesc').textContent=result.item.detail;
    $('tipTitle').textContent=result.item.name;$('tipText').textContent=result.item.detail;
  };
  $('heroName').addEventListener('input',()=>{state.name=$('heroName').value.slice(0,12);persist();if(state.phase!=='awakening')renderLife();});
  $('heroName').addEventListener('blur',()=>{if(!state.name.trim()){state.name='无名旅人';$('heroName').value=state.name;persist();}});
  $('paths').onclick=ev=>{const b=ev.target.closest('[data-path]');if(b&&state.phase==='life'){state.path=b.dataset.path;persist();render();}};
  $('choiceBox').onclick=ev=>{const b=ev.target.closest('[data-choice]');if(b&&E.choose(state,Number(b.dataset.choice)))afterYear();};
  $('yearBtn').onclick=()=>{if(E.advance(state))afterYear();};
  $('autoBtn').onclick=()=>{for(let i=0;i<5;i++)if(!E.advance(state)||state.pending||state.phase==='ended')break;afterYear();};
  function restart(){if(spinning){toast('请等待这次觉醒完成');return;}if(state.picks.length&&state.phase!=='ended'){modal('开启新的人生',`<p>当前人生尚未结束。重新开始后，当前进度将被替换；已经收录的结局会保留。</p><button class="primary" id="confirmRestart">确认开启新人生</button>`);$('confirmRestart').onclick=reset;}else reset();}
  function reset(){if($('modal').open)$('modal').close();state=E.fresh(state.name);awaitingNext=false;renderWheel(0);$('drawResult').classList.remove('drawn');$('drawResult').innerHTML='<span>✧</span> 万千人生，静待你开启';$('tipTitle').textContent='每一株蓝银草，都有可能';$('tipText').textContent='普通的武魂也能走出独特的路。天赋之外，你的修炼与选择同样重要。';persist();render();window.scrollTo({top:0,behavior:'smooth'});}
  $('restartBtn').onclick=restart;
  $('saveBtn').onclick=()=>{const text=[`斗罗 · 命运之轮 — ${state.name}的人生`,...E.stages.map((s,i)=>`${s.name}：${pick(i)?.name||'未觉醒'}`),`当前：${state.age}岁 / ${Math.floor(state.level)}级 / ${E.rank(state)}`,`魂环：${state.rings.join('、')||'无'}`,'',...state.logs.map(l=>`${l.age}岁：${l.text}`),...(state.ended?['',state.ended.title,state.ended.text]:[])].join('\n');const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=`魂师人生-${state.name.replace(/[\\/:*?"<>|]/g,'_')||'无名旅人'}.txt`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('人生记录已导出');};
  $('helpBtn').onclick=()=>modal('如何书写你的魂师人生',`<ol><li><strong>完成四次觉醒</strong>：依次抽取出身、武魂、先天魂力和天赋。每次点击转动，再点击进入下一章。</li><li><strong>选择修行路线</strong>：静心修炼较稳健；游历更容易遇到机缘；斗魂提升较快，但会消耗体魄。路线可以随时切换。</li><li><strong>度过岁月</strong>：逐年模拟，或快进五年。12、18、30、50岁会出现抉择，快进会为你暂停。</li><li><strong>猎魂与突破</strong>：魂力每满十级，自动在同伴协助下获取魂环。体魄随战斗、游历与衰老消耗，修炼和机缘能够恢复体魄。</li><li><strong>收录你的结局</strong>：达到99级、体魄耗尽或80岁时结算。进度保存在当前浏览器，可导出文字记录，收藏最多保留50次人生。</li></ol><p>此为同人娱乐模拟，成长、魂环和剧情均为简化设定。网页无需联网，可直接打开使用。</p>`);
  $('oddsBtn').onclick=()=>{const index=Math.min(state.picks.length-(awaitingNext?1:0),3),stage=E.stages[index];modal(stage.name+' · 抽取概率',`<p>每次独立抽取，无保底。轮盘扇区等宽展示，结果按下列权重决定。</p><table class="odds-table"><tbody>${stage.items.map(i=>`<tr><td>${i.name}</td><td>${i.weight}%</td></tr>`).join('')}</tbody></table>`);};
  $('collectionBtn').onclick=()=>modal('人生图鉴 · '+collection.length+' 段旅程',collection.length?[...collection].reverse().map(c=>`<div class="collection-card"><strong>✦ ${safe(c.title)}</strong><span>${safe(c.name)} · ${safe(c.spirit)} · ${c.age} 岁 · ${c.level} 级</span></div>`).join(''):'<p>这里还没有被书写的传说。</p><p>完成一次人生后，你的结局会收录在这里。巅峰斗罗、一代封号、桃李满洲、盛世闲人、人间有归处与星火长明，等待你逐一探索。</p>');
  $('homeBtn').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
  $('closeModal').onclick=()=>$('modal').close();$('modal').addEventListener('click',e=>{if(e.target===$('modal')){const r=$('modal').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('modal').close();}});
  if(state.phase==='awakening'&&state.picks.length===4)E.start(state);
  renderWheel(Math.min(state.picks.length,3));render();persist();
})();
