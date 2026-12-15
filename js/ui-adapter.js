(function(){
 'use strict';const el=id=>document.getElementById(id);let toastTimer;
 const fieldMap={title:'suggestion-title',date:'suggestion-date',time:'suggestion-time',endTime:'suggestion-end-time',endDate:'suggestion-end-date',colorKey:'suggestion-color'};
 function toast(message,undo){el('toast-message').textContent=message;el('toast-undo-btn').classList.toggle('hidden',!undo);el('toast-bar').classList.remove('hidden');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el('toast-bar').classList.add('hidden'),6500);}
 function error(message){el('integration-error').textContent=message;toast(message,false);}
 function readSuggestion(){const item={...currentAiSuggestion};for(const [key,id]of Object.entries(fieldMap))item[key]=el(id).value;if(!item.title.trim())throw Error('請填寫活動名稱');const event=CalendarReceiver.toEvent(item);item.duration=event.duration;return item;}
 function refreshSuggestion(){
  if(!currentAiSuggestion)return;
  try{const item=readSuggestion();const hits=CalendarEvents.conflicts(item);el('ai-card-conflict').textContent=hits.length?'與既有行程衝突：'+hits.map(e=>e.title).join('、'):'時段空檔・無衝突';el('btn-ai-join').disabled=false;el('ai-card-error').textContent='';el('ai-card-time').textContent=`${item.date} · ${item.time}–${item.endTime}${item.endDate!==item.date?'（至 '+item.endDate+'）':''}`;el('ai-card-estimate').textContent=item.estimated?'預估時長 1 小時；可展開修改後確認':'';}
  catch(e){el('ai-card-conflict').textContent='尚無法確認是否衝突';el('ai-card-error').textContent=e.message;el('btn-ai-join').disabled=true;}
  const color=STICKER_COLORS[el('suggestion-color').value]||STICKER_COLORS.neonGreen;el('ai-card-target-color').textContent=color.name;el('ai-card-target-color').style.backgroundColor=color.bg;el('ai-card-target-color').style.color=color.text;
 }
 function renderSuggestion(item){
   el('ai-card-tag').textContent='待確認 · '+CalendarEvents.snapshot().pending.length+' 則';el('ai-card-title').textContent=item.title;
   el('ai-card-desc').textContent=item.description;el('ai-card-source').textContent=item.source?'訊息來源：'+item.source:'';
   el('ai-card-time').textContent=`${item.date||'待確認日期'} · ${item.time||'待確認時間'}${item.endTime?'–'+item.endTime:''}`;
   el('ai-card-estimate').textContent=item.estimated?'預估時長 1 小時；可修改後確認':'';
   el('suggestion-color').replaceChildren(...Object.entries(STICKER_COLORS).map(([key,color])=>{const op=document.createElement('option');op.value=key;op.textContent=color.name;return op;}));
   for(const [key,id]of Object.entries(fieldMap))el(id).value=item[key]||'';
   el('ai-card-edit').open=!item.date||!item.time||!item.endTime;
   el('btn-ai-join-label').textContent='加入行事曆';el('btn-ai-join-symbol').textContent='＋';el('btn-ai-join').style.backgroundColor='#28F514';el('btn-ai-join').style.color='#111111';
   el('ai-card-container').classList.remove('hidden');const box=el('ai-card-box');box.style.animation='none';void box.offsetHeight;box.style.animation='stickerPopIn .24s cubic-bezier(.16,1,.3,1) forwards';refreshSuggestion();
 }
 function renderYearPills(year){
   el('timezone-label').textContent='時區 '+CalendarDates.timeZone;
   const years=year>=2026&&year<=2028?[2026,2027,2028]:[Math.max(100,year-1),year,Math.min(9999,year+1)];
   const host=el('year-switcher');host.replaceChildren();
   const button=(label,action,aria)=>{const b=document.createElement('button');b.type='button';b.className='year-tab-btn px-2.5 py-1 rounded-full transition-colors cursor-pointer';b.textContent=label;b.setAttribute('aria-label',aria||label);b.onclick=action;return b;};
   host.append(button('‹',()=>selectYear(Math.max(100,year-1)),'上一年'));
   for(const y of new Set(years)){const b=button(String(y),()=>selectYear(y));b.dataset.yearBtn=y;host.append(b);}
   host.append(button('›',()=>selectYear(Math.min(9999,year+1)),'下一年'));
 }
 function scrollToHour(hour){requestAnimationFrame(()=>{if(activeViewMode==='week')el('week-scroll-container').scrollTop=Math.max(0,(hour-1)*HOUR_HEIGHT);});}
 function showDailyAgenda(date){
   let modal=el('day-events-modal');if(!modal){modal=document.createElement('div');modal.id='day-events-modal';modal.className='day-agenda';modal.setAttribute('role','dialog');modal.setAttribute('aria-label','當日完整活動清單');document.body.append(modal);}
   modal.hidden=false;modal.replaceChildren();const box=document.createElement('div');box.className='day-agenda-box';const h=document.createElement('h2');h.textContent=date+' 活動清單';box.append(h);
   const close=document.createElement('button');close.textContent='關閉 ✕';close.onclick=()=>modal.hidden=true;box.append(close);
   for(const e of CalendarEvents.segments(eventsList).filter(e=>e.date===date).sort((a,b)=>a.startHour-b.startHour)){const b=document.createElement('button');b.style.backgroundColor=STICKER_COLORS[e.colorKey]?.bg||'#28F514';b.textContent=formatClockRange(e.startHour,e.duration)+' '+e.title+'\n'+(e.description||'');b.onclick=()=>{modal.hidden=true;openQuickEditModal(e.id);};box.append(b);}modal.append(box);
 }
 function initialize(){
   CalendarEvents.onChange(state=>{eventsList=state.events;renderActiveView();window.CalendarDemo?.refresh?.();if(currentAiSuggestion&&!el('ai-card-container').classList.contains('hidden'))refreshSuggestion();});
   CalendarNotifications.configure({render:showAiCard,dismiss:dismissAiCardVisual,hide:()=>el('ai-card-container').classList.add('hidden'),count:n=>{el('ai-card-tag').textContent='待確認 · '+n+' 則';},read:readSuggestion,error:m=>{el('ai-card-error').textContent=m;},toast,added(event){freshlyAddedId=event.id;currentFocusDate=parseISODate(event.date);if(activeViewMode!=='year')activeViewMode='week';el('search-events-input').value='';renderActiveView();scrollToHour(event.startHour);}});
   for(const id of Object.values(fieldMap))el(id).addEventListener('input',event=>{
     if(!currentAiSuggestion)return;
     if(id==='suggestion-end-time'||id==='suggestion-end-date')currentAiSuggestion.estimated=false;
     if(currentAiSuggestion.estimated&&(id==='suggestion-time'||id==='suggestion-date')){const start=CalendarDates.minutes(el('suggestion-time').value);const date=el('suggestion-date').value;if(start!==null){el('suggestion-end-time').value=CalendarDates.clock(start+60);el('suggestion-end-date').value=CalendarDates.validDate(date)?CalendarDates.addDays(date,start+60>=1440?1:0):'';}}
     refreshSuggestion();
   });
   el('data-mode').value=CalendarConfig.testMode?'test':'production';el('data-mode').onchange=()=>{const u=new URL(location.href);if(el('data-mode').value==='test')u.searchParams.set('mode','test');else u.searchParams.set('mode','production');location.href=u.href;};
   el('test-panel-toggle').onclick=()=>{el('integration-panel').open=!el('integration-panel').open;if(el('integration-panel').open)el('integration-panel').scrollIntoView({behavior:'smooth',block:'start'});};
   el('json-test-tools').hidden=!CalendarConfig.testMode;el('mode-explanation').textContent=CalendarConfig.testMode?'測試模式：與正式行程使用不同儲存 Key。正式 AI API 尚未提供。':'正式資料區：不載入範例、不自動顯示示範建議。JSON 測試請切換測試資料區。';
   el('timezone-label').textContent='時區 '+CalendarDates.timeZone;el('timezone-select').onchange=()=>{try{const z=el('timezone-select').value||Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Taipei';CalendarEvents.setPreference('timeZone',z);CalendarDates.setTimeZone(z);el('timezone-label').textContent='時區 '+z;jumpToToday();}catch(e){error(e.message);}};
   const paint=s=>{el('api-status').textContent=s.message;el('api-status').dataset.status=s.status;};paint(CalendarAPI.getState());window.addEventListener('calendar:api-status',e=>paint(e.detail));
   window.addEventListener('calendar:receive',e=>{el('json-test-result').textContent=`接收 ${e.detail.received} 筆 · 待確認 ${e.detail.queued} · 重複 ${e.detail.duplicates} · 非重要 ${e.detail.unimportant} · 拒絕 ${e.detail.rejected}`+(e.detail.errors.length?'\n'+e.detail.errors.join('\n'):'');});
   let day=CalendarDates.today();setInterval(()=>{const next=CalendarDates.today();if(next!==day){day=next;renderActiveView();}else if(activeViewMode==='week')renderWeekView();},60000);
 }
 window.CalendarUI={initialize,toast,error,readSuggestion,refreshSuggestion,renderSuggestion,renderYearPills,scrollToHour,showDailyAgenda};
})();
