(function(){
  'use strict';
  const byId=id=>document.getElementById(id);
  const scenarios=[
    ['meeting','單筆會議建議','今天的會議，加入後跳至指定時間'],
    ['queue','三筆通知佇列','依序處理三則建議，互不覆蓋'],
    ['same-day','同日多筆活動','同一天的不同活動可各自加入'],
    ['conflict','時間衝突（2 步）','先加入第一筆，第二筆會顯示衝突'],
    ['next-month','跨月份活動','加入後切換至下個月'],
    ['next-year','跨年＋凌晨活動','明年一月 00:30 的行程'],
    ['duplicate','重複資料去重','同一 ID 傳兩次，只顯示一則'],
    ['chat','一般閒聊','不產生行事曆通知']
  ];
  function refresh(){const s=CalendarEvents.snapshot();byId('demo-queue-status').textContent=`已加入 ${s.events.length} 筆 · 待處理 ${s.pending.length} 則`;}
  function runScenario(key){
    if(!CalendarConfig.testMode){CalendarUI.error('請先切換到測試資料區，Demo 不會寫入正式資料。');return null;}
    const today=CalendarDates.today(),runId=crypto.randomUUID();
    const make=(n,title,date=today,time='15:00',endTime='16:00')=>({id:`demo:${key}:${runId}:${n}`,messageId:`demo-msg:${key}:${runId}:${n}`,isImportant:true,title,date,time,endTime,description:'這是開發測試版的模擬分析結果，請自行確認後加入或忽略。',source:'Demo 模擬聊天室',colorKey:['neonGreen','magenta','electricBlue'][n%3]});
    let data;
    switch(key){
      case 'meeting':data=make(0,'小組專題討論（Demo）');break;
      case 'queue':data=[make(0,'第一則：進度同步',today,'09:00','10:00'),make(1,'第二則：介面討論',today,'11:30','12:15'),make(2,'第三則：API 對接',today,'17:00','18:00')];break;
      case 'same-day':data=[make(0,'同日活動 A：視覺討論',today,'13:00','14:00'),make(1,'同日活動 B：原型測試',today,'16:30','17:15')];break;
      case 'conflict':data=[make(0,'先加入：專案基準會議',today,'15:00','16:00'),make(1,'重疊會議：需使用者確認',today,'15:30','16:30')];break;
      case 'next-month':{const d=CalendarDates.parse(today);d.setDate(1);d.setMonth(d.getMonth()+1);d.setDate(5);data=make(0,'下月成果檢視',CalendarDates.iso(d),'10:30','11:30');break;}
      case 'next-year':{const y=CalendarDates.parse(today).getFullYear()+1;data=make(0,'新年度凌晨測試',`${y}-01-03`,'00:30','01:15');break;}
      case 'duplicate':{const item=make(0,'重複事件只保留一次');data=[item,{...item}];break;}
      case 'chat':data={id:`demo:chat:${runId}`,isImportant:false,title:'今天午餐吃什麼？'};break;
      default:CalendarUI.error('未知的測試案例');return null;
    }
    const result=receiveAIEvents(data);
    byId('demo-scenario-result').textContent=`${scenarios.find(s=>s[0]===key)[1]}：接收 ${result.received} 筆、待確認 ${result.queued}、重複 ${result.duplicates}、一般閒聊 ${result.unimportant}、拒絕 ${result.rejected}。`+(key==='conflict'?' 請先加入第一筆，再檢查第二張卡片的衝突提示。':'');
    refresh();
    if(result.unimportant)CalendarUI.toast('一般閒聊：不新增活動、不顯示新通知',false);
    if(result.queued){window.scrollTo({top:0,behavior:'smooth'});byId('ai-card-box').scrollTop=0;}
    return result;
  }
  function reset(){
    if(!CalendarConfig.testMode)return;
    if(CalendarNotifications.busy){CalendarUI.toast('通知動畫處理中，請稍候再重設',false);return;}
    try{CalendarEvents.resetDemo([]);CalendarNotifications.pump();closeQuickModal();currentAiSuggestion=null;freshlyAddedId=null;byId('search-events-input').value='';jumpToToday();refresh();byId('demo-scenario-result').textContent='測試行程、通知佇列、處理紀錄與復原紀錄已清空；正式資料不受影響。';CalendarUI.toast('已重設 Demo 測試資料',false);}catch(e){CalendarUI.error(e.message);}
  }
  window.CalendarDemo.runScenario=runScenario;window.CalendarDemo.refresh=refresh;window.CalendarDemo.reset=reset;
  window.addEventListener('DOMContentLoaded',()=>{
    byId('demo-lab').hidden=!CalendarConfig.testMode;
    for(const [key,title,help]of scenarios){const b=document.createElement('button');b.type='button';b.className='demo-scenario-button';b.dataset.demoScenario=key;b.textContent=title;b.title=help;b.onclick=()=>runScenario(key);byId('demo-scenario-buttons').append(b);}
    byId('demo-reset').onclick=reset;byId('demo-rich-data').onclick=()=>{if(!CalendarNotifications.busy){resetAllDemoData();refresh();}};
    refresh();
  });
})();
