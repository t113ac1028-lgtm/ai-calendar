(function(){
 'use strict';let ui=null,busy=false,activeId=null;
 function pump(){if(!ui||busy)return;const head=CalendarEvents.snapshot().pending[0];if(head){if(activeId!==head.id){activeId=head.id;ui.render(head);}}else{activeId=null;ui.hide();}ui.count(CalendarEvents.snapshot().pending.length);}
 function finish(message){busy=true;ui.dismiss(()=>{busy=false;activeId=null;ui.toast(message,true);pump();});}
 function action(type){if(busy||!activeId)return;try{if(type==='join'){const item=ui.read();const event=CalendarReceiver.toEvent(item);CalendarEvents.join(item,event);ui.added(event);finish(`已加入「${item.title}」(${item.date})`);}else{const original=CalendarEvents.snapshot().pending.find(p=>p.id===activeId);CalendarEvents.ignore(original);finish('已忽略此則 AI 建議');}}catch(e){ui.error(e.message);}}
 window.CalendarNotifications={configure(adapter){ui=adapter;},pump,join:()=>action('join'),ignore:()=>action('ignore'),undo(){if(busy)return;try{CalendarEvents.undo();busy=true;ui.dismiss(()=>{busy=false;activeId=null;pump();ui.toast('已復原，請重新確認建議',false);});}catch(e){ui.error(e.message);}},get busy(){return busy;}};
})();
