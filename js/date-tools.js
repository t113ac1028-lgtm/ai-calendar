(function () {
  'use strict';
  const validZone = z => { try { new Intl.DateTimeFormat('en',{timeZone:z}).format();return true; } catch { return false; } };
  let zone=CalendarConfig.timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Taipei';
  if(!validZone(zone)) zone='Asia/Taipei';
  const dateValid=s=>{
    if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;
    const [y,m,d]=s.split('-').map(Number);
    return y>=100 && y<=9999 && m>=1 && m<=12 && d>=1 && d<=new Date(y,m,0).getDate();
  };
  const parts=(now=new Date())=>Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));
  const today=(now)=>{const p=parts(now);return `${p.year}-${p.month}-${p.day}`;};
  const parse=s=>{if(!dateValid(s))throw Error('日期必須是有效的 YYYY-MM-DD（0100～9999 年）');const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12);};
  const iso=d=>`${String(d.getFullYear()).padStart(4,'0')}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const minutes=s=>typeof s==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(s)?Number(s.slice(0,2))*60+Number(s.slice(3)):null;
  const clock=m=>{m=Math.round(m);return `${String(Math.floor((m%1440+1440)%1440/60)).padStart(2,'0')}:${String((m%60+60)%60).padStart(2,'0')}`;};
  const dayNumber=s=>{const d=parse(s);return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;};
  const addDays=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d);};
  window.CalendarDates={validDate:dateValid,parse,iso,today,minutes,clock,dayNumber,addDays,get timeZone(){return zone;},nowHour:()=>{const p=parts();return Number(p.hour)+Number(p.minute)/60;},setTimeZone(z){if(!validZone(z))throw Error('無效時區');zone=z;}};
})();
