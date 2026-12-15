(function(){
 'use strict';
 const sample=(id,title,date,time='15:00',extra={})=>({id,messageId:'msg-'+id,isImportant:true,title,date,time,endTime:'16:00',description:'確認專題開發進度及工作分配',source:'專題小組聊天室',...extra});
 const today=CalendarDates.today(),nextMonth=CalendarDates.parse(today);nextMonth.setMonth(nextMonth.getMonth()+1,5);
 const fixtures={
  '重要事件':sample('demo-meeting','小組專題討論',today),
  '一般閒聊':{id:'demo-chat',isImportant:false,title:'晚餐吃什麼？'},
  '同日多筆':{events:[sample('demo-a','前端討論',today),sample('demo-b','API 對接',today,'17:30',{endTime:'18:15'})]},
  '不同月份':sample('demo-next-month','下月進度討論',CalendarDates.iso(nextMonth)),
  '跨年未來事件':sample('demo-future','2032 新年度規劃','2032-01-03','00:30',{endTime:'01:15'}),
  '重複事件':[sample('demo-repeat','重複資料檢查',today),sample('demo-repeat','重複資料檢查',today)],
  '錯誤日期':sample('demo-invalid','無效日期','2027-02-29'),
  '缺少必要欄位':{id:'demo-incomplete',isImportant:true,date:today},
  '時間衝突':sample('demo-conflict','與前端討論重疊',today,'15:30',{endTime:'16:30'}),
  '連續多筆通知':[sample('demo-queue1','第一則',today),sample('demo-queue2','第二則',today),sample('demo-queue3','第三則',today)],
  '使用者加入':sample('demo-join','請按加入確認',today),
  '使用者忽略':sample('demo-ignore','請按忽略',today),
  '缺少日期及時間':{id:'demo-review',isImportant:true,title:'請確認討論日期及時間',description:'未擅自推測日期與時間'},
  '預估時長':{id:'demo-estimate',isImportant:true,title:'未提供結束時間',date:today,time:'23:30'},
  'HTML安全文字':sample('demo-xss','<img src=x onerror=alert(1)>',today,'14:00',{endTime:'14:30',description:'<script>alert("不得執行")</script>'})
 };
 let index=0;
 window.CalendarDemo={fixtures,simulate(){if(!CalendarConfig.testMode){CalendarUI.error('模擬功能只寫入測試資料區，請先切換為測試模式');return;}const item=AI_MULTIYEAR_SUGGESTIONS[index++%AI_MULTIYEAR_SUGGESTIONS.length];receiveAIEvent({id:item.id,isImportant:true,title:item.title,date:item.date,time:CalendarDates.clock(item.startHour*60),endTime:CalendarDates.clock((item.startHour+item.duration)*60),description:item.desc,source:'原始模擬 AI 建議',colorKey:item.colorKey});}};
 window.addEventListener('DOMContentLoaded',()=>{const select=document.getElementById('test-case-select');for(const label of Object.keys(fixtures)){const option=document.createElement('option');option.textContent=label;select.append(option);}const fill=()=>document.getElementById('ai-json-input').value=JSON.stringify(fixtures[select.value],null,2);select.onchange=fill;fill();document.getElementById('json-test-submit').onclick=()=>{receiveAIEvents(document.getElementById('ai-json-input').value);};document.getElementById('demo-seed-load').onclick=resetAllDemoData;});
})();
