(function(){
 'use strict';
 const D=CalendarDates;
 const string=(v,max=4000)=>typeof v==='string'&&v.length<=max;
 function normalize(data){
   if(!data||typeof data!=='object'||Array.isArray(data))throw Error('事件必須是物件');
   if(typeof data.isImportant!=='boolean')throw Error('isImportant 必須是布林值');
   if(!data.isImportant)return {important:false,id:string(data.id,128)?data.id:null,messageId:string(data.messageId,128)?data.messageId:null};
   if(!string(data.id,128)||!data.id.trim())throw Error('缺少穩定事件 id（上限128字）');
   if(!string(data.title,500)||!data.title.trim())throw Error('缺少事件名稱 title（上限500字）');
   if(data.messageId!=null&&(!string(data.messageId,128)||!data.messageId.trim()))throw Error('messageId 格式錯誤');
   if(data.description!=null&&!string(data.description,10000))throw Error('description 必須為文字，上限10000字');
   if(data.source!=null&&!string(data.source,500))throw Error('source 必須為文字');
   let date=data.date==null||data.date===''?'':data.date;
   if(date!==''&&!D.validDate(date))throw Error('無效日期：必須為有效 YYYY-MM-DD');
   let time=D.minutes(data.time)!==null?data.time:'';
   let endTime=D.minutes(data.endTime)!==null?data.endTime:'';
   const warnings=[];
   if(!date)warnings.push('缺少日期，請補充後確認');
   if(!time)warnings.push(data.time?'時間格式錯誤，請確認 HH:mm':'尚未提供時間，請補充後確認');
   const hasEnd=data.endTime!=null&&data.endTime!=='';
   if(hasEnd&&!endTime)warnings.push('結束時間格式錯誤，請重新確認');
   let endDate=data.endDate||date;
   if(data.endDate!=null&&data.endDate!==''&&!D.validDate(data.endDate))throw Error('endDate 格式錯誤');
   let duration=1;
   const estimated=!hasEnd;
   if(!hasEnd&&time){const end=D.minutes(time)+60;endTime=D.clock(end);endDate=date&&end>=1440?D.addDays(date,1):date;}
   if(time&&endTime&&date&&endDate){duration=(D.dayNumber(endDate)*1440+D.minutes(endTime)-D.dayNumber(date)*1440-D.minutes(time))/60;if(duration<=0||duration>48)throw Error('結束時間須晚於開始時間；跨日請明確提供 endDate，最長48小時');}
   const validColors=['neonGreen','magenta','electricBlue','brightYellow','mintGreen','coralRed','slateGray'];
   return {important:true,id:data.id,messageId:data.messageId||null,title:data.title.trim(),date,time,endTime,endDate,description:data.description||'',source:data.source||'',colorKey:validColors.includes(data.colorKey)?data.colorKey:'neonGreen',duration,estimated,warnings,tilt:0.8};
 }
 function toEvent(item){
   if(!D.validDate(item.date)||D.minutes(item.time)===null||D.minutes(item.endTime)===null||!D.validDate(item.endDate))throw Error('請補齊有效的日期、開始及結束時間');
   const duration=(D.dayNumber(item.endDate)*1440+D.minutes(item.endTime)-D.dayNumber(item.date)*1440-D.minutes(item.time))/60;
   if(duration<=0||duration>48)throw Error('結束時間須晚於開始時間，最長48小時');
   return {id:'ai:'+item.id,externalId:item.id,messageId:item.messageId,date:item.date,startHour:D.minutes(item.time)/60,duration,title:item.title,colorKey:item.colorKey,tilt:item.tilt,description:item.description,source:item.source,estimated:item.estimated};
 }
 function receive(input){
   const result={received:0,queued:0,duplicates:0,unimportant:0,rejected:0,errors:[]};
   try{
     if(typeof input==='string'){if(input.length>2000000)throw Error('JSON 超過2百萬字元');input=JSON.parse(input);}
     if(input==null)return result;
     const list=Array.isArray(input)?input:input&&Array.isArray(input.events)?input.events:[input];
     if(list.length>1000)throw Error('每批最多1000筆');
     const accepted=[];
     list.forEach((raw,index)=>{result.received++;try{const item=normalize(raw);if(!item.important){result.unimportant++;return;}if(CalendarEvents.seen(item)||accepted.some(a=>a.id===item.id||(a.messageId&&a.messageId===item.messageId))){result.duplicates++;return;}accepted.push(item);}catch(e){result.rejected++;result.errors.push(`第${index+1}筆：${e.message}`);}});
     result.queued=CalendarEvents.enqueue(accepted);CalendarNotifications.pump();
   }catch(e){result.rejected++;result.errors.push(e.message);}
   window.dispatchEvent(new CustomEvent('calendar:receive',{detail:result}));return result;
 }
 window.CalendarReceiver={normalize,toEvent,receive};
 window.receiveAIEvent=receive;window.receiveAIEvents=receive;
})();
