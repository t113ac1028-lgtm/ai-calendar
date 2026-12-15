(function(){
 'use strict';let config={...CalendarConfig.api,headers:{},credentials:'omit'},timer=null,controller=null,running=false,generation=0;
 let current={status:CalendarConfig.testMode?'test':'unconfigured',message:CalendarConfig.testMode?'測試模式':'尚未設定 API'};
 function status(value,message){current={status:value,message};window.dispatchEvent(new CustomEvent('calendar:api-status',{detail:current}));}
 async function request(){
   if(!config.endpoint){status(CalendarConfig.testMode?'test':'unconfigured',CalendarConfig.testMode?'測試模式':'尚未設定 API');return null;}
   if(controller)return null;
   const token=generation;controller=new AbortController();const requestController=controller;
   const timeout=setTimeout(()=>requestController.abort(),config.timeout||12000);
   status('connecting','API 連線中');
   try{
     const headers={...config.headers,...(typeof config.authentication==='function'?await config.authentication():{})};
     if(token!==generation)return null;
     const response=await fetch(config.endpoint,{method:config.method||'GET',headers,credentials:config.credentials||'omit',body:config.body?JSON.stringify(config.body):undefined,signal:requestController.signal});
     if(!response.ok)throw Error(`HTTP ${response.status}`);
     const data=response.status===204?null:await response.json();if(token!==generation)return null;
     const result=receiveAIEvents(config.extractEvents?config.extractEvents(data):data);
     if(result.rejected&&result.queued===0)throw Error(result.errors.join('；'));
     status('connected','API 已連線');return result;
   }catch(e){if(token===generation)status('failed','API 連線失敗：'+(e.name==='AbortError'?'逾時或已取消':e.message));return null;}
   finally{clearTimeout(timeout);if(controller===requestController)controller=null;}
 }
 async function loop(){const token=generation;await request();if(running&&token===generation)timer=setTimeout(loop,Math.max(1000,config.pollingInterval||30000));}
 function stop(){running=false;generation++;clearTimeout(timer);controller?.abort();controller=null;status(CalendarConfig.testMode?'test':config.endpoint?'configured':'unconfigured',CalendarConfig.testMode?'測試模式':config.endpoint?'API 已設定，尚未連線':'尚未設定 API');}
 window.CalendarAPI={configure(next){stop();if(next.endpoint){const u=new URL(next.endpoint,location.href);if(!['https:','http:'].includes(u.protocol))throw Error('Endpoint 必須是 HTTP(S)');next={...next,endpoint:u.href};}config={...config,...next};status(CalendarConfig.testMode?'test':config.endpoint?'configured':'unconfigured',CalendarConfig.testMode?'測試模式':config.endpoint?'API 已設定，尚未連線':'尚未設定 API');},requestOnce:request,start(){if(!config.endpoint){return request();}if(!running){running=true;loop();}},stop,getState:()=>({...current}),deliver(data){return receiveAIEvents(data);}};
 window.addEventListener('message',event=>{
   if(window.parent===window||event.source!==window.parent||event.origin==='null'||!CalendarConfig.allowedMessageOrigins.includes(event.origin))return;
   const msg=event.data;if(!msg||typeof msg!=='object'||msg.type!=='daily-routine.ai-events'||msg.version!==1||typeof msg.requestId!=='string'||msg.requestId.length>128)return;
   const result=receiveAIEvents(msg.payload);
   event.source.postMessage({type:'daily-routine.ai-result',version:1,requestId:msg.requestId,result},event.origin);
 });
})();
