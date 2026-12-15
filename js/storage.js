(function(){
 'use strict';
 const mode=CalendarConfig.testMode?'test':'production';
 const key=`ai_calendar_demo_v1_${mode}`;
 let adapter={load:()=>localStorage.getItem(key),save:data=>localStorage.setItem(key,data)};
 window.CalendarStorage={key,mode,load(){const raw=adapter.load();if(raw==null)return null;return typeof raw==='string'?JSON.parse(raw):structuredClone(raw);},save(state){adapter.save(JSON.stringify(state));},setAdapter(next){if(typeof next?.load!=='function'||typeof next?.save!=='function')throw Error('Storage adapter needs synchronous load/save');adapter=next;}};
})();
