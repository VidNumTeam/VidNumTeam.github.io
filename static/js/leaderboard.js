'use strict';
(()=>{
const payload=document.querySelector('#leaderboard-data');if(!payload)return;
const models=JSON.parse(payload.textContent),table=document.querySelector('#lb-table'),thead=table.tHead,tbody=table.tBodies[0];
let mode='nocot',ownership='all',metric='overall',direction='desc';const open=new Set();
const search=document.querySelector('#lb-search'),family=document.querySelector('#lb-family');
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=n=>Number(n).toFixed(2),signed=n=>(n>0?'+':n<0?'−':'')+num(Math.abs(n));
const label=p=>p==='cot'?'explicit-CoT prompt':'final-answer prompt';
function value(m,key=metric,p=mode==='compare'?'cot':mode){if(key==='overall')return m[p];if(key==='fail')return m['parse_fail_'+p];if(key==='delta')return m.cot-m.nocot;if(key==='nocot'||key==='cot')return m[key];return m.tasks[key][p];}
function bar(v){return `<div class="score-cell"><span>${num(v)}</span><span class="score-track" aria-hidden="true"><i style="width:${v}%"></i></span></div>`;}
function header(key,title){const active=metric===key;return `<th scope="col"${active?` aria-sort="${direction==='desc'?'descending':'ascending'}"`:''}><button data-sort="${key}" aria-label="Sort by ${e(title)}">${e(title)} ${active?(direction==='desc'?'↓':'↑'):'↕'}</button></th>`;}
function details(m,id){
 let rows='';for(const task of ['DDE','CSE','CQR'])rows+=`<tr><th scope="row">${task}</th>`+['action','object','event'].map(target=>{const c=m.tasks[task][target];const score=mode==='compare'?`${num(c.nocot)} <span class="pair-divider">|</span> ${num(c.cot)}`:num(c[mode]);return `<td><span>${score}</span><small>N = ${c.n}</small></td>`;}).join('')+'</tr>';
 const legend=mode==='compare'?'NoCoT <span class="pair-divider">|</span> CoT accuracy (%)':`Accuracy (%) · ${label(mode)}`;
 const counts=mode==='compare'?`Correct answers: <strong>${m.correct_nocot} / ${m.n}</strong> NoCoT · <strong>${m.correct_cot} / ${m.n}</strong> CoT. Parse failures: ${m.parse_failed_nocot} NoCoT · ${m.parse_failed_cot} CoT.`:`Correct answers: <strong>${m['correct_'+mode]} / ${m.n}</strong>. Parse failures: ${m['parse_failed_'+mode]}.`;
 return `<tr class="lb-detail"><td colspan="8"><div id="${id}" class="breakdown"><div class="breakdown-top"><div><p class="eyebrow">${e(m.model)} · Evidence breakdown</p><h3>Same task. Different evidence.</h3></div><span>${legend}</span></div><table class="breakdown-table"><caption class="sr-only">${e(m.model)} task and evidence accuracy</caption><thead><tr><th scope="col">Task</th><th scope="col">Action</th><th scope="col">Object</th><th scope="col">Event</th></tr></thead><tbody>${rows}</tbody></table><p class="breakdown-note">${counts}${m.missing_ids.length?' Missing QID: '+m.missing_ids.join(',')+'.':''}</p></div></td></tr>`;
}
function render(){
const effective=mode==='compare'?'cot':mode;
const sorted=[...models].sort((a,b)=>(direction==='desc'?-1:1)*(value(a)-value(b))||a.model.localeCompare(b.model));
const rankOrder=[...models].sort((a,b)=>(metric==='fail'?1:-1)*(value(a)-value(b))||a.model.localeCompare(b.model));
const ranking=new Map();let rank=0,prev=null;rankOrder.forEach((m,i)=>{const v=Number(value(m).toFixed(8));if(v!==prev)rank=i+1;ranking.set(m.id,rank);prev=v;});
const visible=sorted.filter(m=>m.model.toLowerCase().includes(search.value.trim().toLowerCase())&&(family.value==='all'||m.family===family.value)&&(ownership==='all'||m.ownership===ownership));
let hs=mode==='compare'?header('nocot','NoCoT')+header('cot','CoT')+header('delta','Δ (pp)')+'<th scope="col">Parse fail<br><span>NoCoT</span></th><th scope="col">Parse fail<br><span>CoT</span></th>':header('overall','Accuracy (%)')+header('DDE','DDE')+header('CSE','CSE')+header('CQR','CQR')+header('fail','Parse fail');
thead.innerHTML='<tr><th scope="col">Rank</th><th scope="col" class="model-col">Model</th>'+hs+'<th scope="col">N</th></tr>';
let html='';for(const m of visible){const idx=models.indexOf(m),id='detail-'+idx,r=ranking.get(m.id),expanded=open.has(m.id);html+=`<tr class="lb-row${r<=3?' top-rank':''}" data-id="${e(m.id)}"><td class="rank">${String(r).padStart(2,'0')}</td><th scope="row"><button type="button" class="model-toggle" data-model-id="${e(m.id)}" aria-expanded="${expanded}"${expanded?` aria-controls="${id}"`:''}><span class="model-label">${e(m.model)}</span><span class="expand-icon" aria-hidden="true">${expanded?'−':'+'}</span></button><span class="model-meta">${e(m.family)} · ${e(m.ownership)}</span></th>`;
if(mode==='compare'){const delta=m.cot-m.nocot;html+=`<td>${num(m.nocot)}</td><td>${num(m.cot)}</td><td class="${delta<0?'delta-negative':'delta-positive'}">${signed(delta)}</td><td class="fail-cell">${num(m.parse_fail_nocot)}</td><td class="fail-cell">${num(m.parse_fail_cot)}</td>`;}else{html+=`<td>${bar(m[mode])}</td>`+['DDE','CSE','CQR'].map(t=>`<td>${num(m.tasks[t][mode])}</td>`).join('')+`<td class="fail-cell${m['parse_fail_'+mode]>=30?' high-fail':''}">${num(m['parse_fail_'+mode])}</td>`;}
html+=`<td>${m.n.toLocaleString('en-US')}</td></tr>`;if(expanded)html+=details(m,id);}
tbody.innerHTML=html;
const metricText={overall:'accuracy',fail:'parse failure rate',delta:'CoT − NoCoT difference',nocot:'NoCoT accuracy',cot:'CoT accuracy'}[metric]||metric+' accuracy';
const context=mode==='compare'?'Paper prompt comparison · ':mode==='cot'?'Paper explicit-CoT ablation · ':'';
document.querySelector('#lb-status').textContent=`${visible.length} of 25 models · ${context}Ranked by ${metricText}${direction==='asc'?' (ascending)':''}`;
document.querySelector('#lb-prompt').textContent=mode==='compare'?'Paper prompt comparison':mode==='cot'?'Explicit-CoT prompt':'Final-answer prompt';
document.querySelector('#lb-empty').hidden=visible.length!==0;
const best=[...models].sort((a,b)=>b[effective]-a[effective])[0],bestOpen=[...models].filter(m=>m.ownership==='open-weight').sort((a,b)=>b[effective]-a[effective])[0];
document.querySelector('#lb-best').innerHTML=num(best[effective])+'<small>%</small>';document.querySelector('#lb-best-model').textContent=best.model;document.querySelector('#lb-open').innerHTML=num(bestOpen[effective])+'<small>%</small>';document.querySelector('#lb-open-model').textContent=bestOpen.model;
}
document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;metric=mode==='compare'?'cot':'overall';direction='desc';document.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelector('#lb-ablation').open=false;render();if(mode!=='nocot')document.querySelector('#lb-ablation summary').focus({preventScroll:true});}));
document.querySelectorAll('[data-ownership]').forEach(b=>b.addEventListener('click',()=>{ownership=b.dataset.ownership;document.querySelectorAll('[data-ownership]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render();}));
search.addEventListener('input',render);family.addEventListener('change',render);
table.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;if(b.dataset.sort){direction=metric===b.dataset.sort?(direction==='desc'?'asc':'desc'):(b.dataset.sort==='fail'?'asc':'desc');metric=b.dataset.sort;render();table.querySelector(`[data-sort="${metric}"]`)?.focus({preventScroll:true});}if(b.dataset.modelId){const id=b.dataset.modelId;open.has(id)?open.delete(id):open.add(id);render();[...table.querySelectorAll('[data-model-id]')].find(x=>x.dataset.modelId===id)?.focus({preventScroll:true});}});
document.querySelector('#lb-reset').addEventListener('click',()=>{search.value='';family.value='all';ownership='all';document.querySelectorAll('[data-ownership]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.ownership==='all')));render();search.focus();});
render();
})();
