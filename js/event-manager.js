(function(){
 'use strict';
 const empty=()=>({version:2,events:[],processed:[],pending:[],undo:null,preferences:{}});
 let state=empty(),listener=()=>{},blocked=false;
 const clone=v=>structuredClone(v);
 function validEvent(e){return e&&typeof e.id==='string'&&e.id.length>0&&typeof e.title==='string'&&e.title.trim()&&CalendarDates.validDate(e.date)&&Number.isFinite(e.startHour)&&e.startHour>=0&&e.startHour<24&&Number.isFinite(e.duration)&&e.duration>0&&e.duration<=48&&CalendarDates.validDate(CalendarDates.addDays(e.date,Math.floor((e.startHour+e.duration-1/60)/24)));}
 function commit(mutator){
   if(blocked)throw Error('儲存資料無法讀取；請先匯出或修復原資料，未覆寫原內容');
   const next=clone(state);mutator(next);
   if(!next.events.every(validEvent)||new Set(next.events.map(e=>e.id)).size!==next.events.length)throw Error('活動日期、時間或識別碼無效');
   try{CalendarStorage.save(next);}catch{throw Error('無法儲存：儲存空間不足或瀏覽器禁止 localStorage；本次變更未套用');}
   state=next;listener(clone(state));return clone(state);
 }
 const identity=(a,b)=>(a.id&&a.id===b.id)||(a.messageId&&b.messageId&&a.messageId===b.messageId);
 const seen=s=>state.pending.some(p=>identity(p,s))||state.processed.some(p=>identity(p,s))||state.events.some(e=>e.externalId===s.id||(s.messageId&&e.messageId===s.messageId));
 function conflicts(s){
   if(!CalendarDates.validDate(s.date)||CalendarDates.minutes(s.time)===null)return null;
   const start=CalendarDates.dayNumber(s.date)*1440+CalendarDates.minutes(s.time);
   const end=start+s.duration*60;
   return state.events.filter(e=>{const a=CalendarDates.dayNumber(e.date)*1440+e.startHour*60;return start<a+e.duration*60&&end>a;});
 }
 function segments(events){
   return events.flatMap(e=>{const list=[];let remaining=e.duration,start=e.startHour,date=e.date;while(remaining>0.00001){const duration=Math.min(24-start,remaining);list.push({...e,date,startHour:start,duration,continues:date!==e.date});remaining-=duration;start=0;if(remaining>0.00001)date=CalendarDates.addDays(date,1);}return list;});
 }
 function layout(list){
   const lanes=[];const items=[...list].sort((a,b)=>a.startHour-b.startHour||b.duration-a.duration).map(e=>{let lane=lanes.findIndex(end=>end<=e.startHour);if(lane<0)lane=lanes.length;lanes[lane]=e.startHour+e.duration;return {...e,lane};});return items.map(e=>({...e,lanes:Math.max(1,lanes.length)}));
 }
 window.CalendarEvents={
  validEvent,commit,seen,conflicts,segments,layout,snapshot:()=>clone(state),onChange(fn){listener=fn;},
  load(){try{const saved=CalendarStorage.load();if(saved){if(saved.version!==2||!Array.isArray(saved.events)||!saved.events.every(validEvent)||!Array.isArray(saved.pending)||!Array.isArray(saved.processed)||new Set(saved.events.map(e=>e.id)).size!==saved.events.length)throw Error('Invalid saved data');state=saved;if(state.preferences?.timeZone)CalendarDates.setTimeZone(state.preferences.timeZone);}}catch{blocked=true;}return {state:clone(state),blocked};},
  addManual(e){if(!validEvent(e))throw Error('請確認日期、時間與時長');return commit(s=>{s.events.push(e);});},
  update(id,patch){return commit(s=>{const e=s.events.find(e=>e.id===id);if(!e)throw Error('活動不存在');Object.assign(e,patch);});},
  remove(id){return commit(s=>{s.events=s.events.filter(e=>e.id!==id);});},
  enqueue(items){const accepted=[];for(const item of items)if(!seen(item)&&!accepted.some(p=>identity(p,item)))accepted.push(item);if(accepted.length)commit(s=>s.pending.push(...accepted));return accepted.length;},
  recordUnimportant(item){if(item.id&&!seen(item))commit(s=>s.processed.push({id:item.id,messageId:item.messageId,status:'not-important'}));},
  join(item,event){return commit(s=>{if(!s.pending.some(p=>p.id===item.id))throw Error('建議已處理');if(s.events.some(e=>e.id===event.id))throw Error('活動已加入');s.events.push(event);s.pending=s.pending.filter(p=>p.id!==item.id);s.processed.push({id:item.id,messageId:item.messageId,status:'joined'});s.undo={type:'join',suggestion:item,event};});},
  ignore(item){return commit(s=>{s.pending=s.pending.filter(p=>p.id!==item.id);s.processed.push({id:item.id,messageId:item.messageId,status:'ignored'});s.undo={type:'ignore',suggestion:item};});},
  undo(){return commit(s=>{const u=s.undo;if(!u)throw Error('目前沒有可復原的動作');if(u.type==='join')s.events=s.events.filter(e=>e.id!==u.event.id);s.processed=s.processed.filter(p=>!identity(p,u.suggestion));s.pending=s.pending.filter(p=>!identity(p,u.suggestion));s.pending.unshift(u.suggestion);s.undo=null;});},
  setPreference(name,value){return commit(s=>{s.preferences[name]=value;});},
  resetDemo(events){if(!CalendarConfig.testMode)throw Error('範例只能載入測試資料區');return commit(s=>Object.assign(s,empty(),{events:clone(events)}));}
 };
})();
