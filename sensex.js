let sensexTimer=null, sensexAbort=null;
function stopSensex(){
 if(sensexTimer){clearInterval(sensexTimer);sensexTimer=null}
 if(sensexAbort){sensexAbort.abort();sensexAbort=null}
}
function drawSensexChart(host,points,positive,period){
 host.replaceChildren();
 if(!points||points.length<2){host.append(el('p','muted','Chart data is unavailable for this range.'));return}
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 svg.setAttribute('viewBox','0 0 800 290');svg.setAttribute('role','img');svg.setAttribute('aria-label','Sensex price chart');
 const make=(tag,attrs,text)=>{let n=document.createElementNS(ns,tag);for(let [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(text!==undefined)n.textContent=text;return n};
 let vals=points.map(p=>p[1]),lo=Math.min(...vals),hi=Math.max(...vals),pad=(hi-lo)*.08||1;lo-=pad;hi+=pad;
 let x=i=>75+i/(points.length-1)*705,y=v=>245-(v-lo)/(hi-lo)*220;
 for(let i=0;i<=4;i++){
  let val=lo+(hi-lo)*i/4,yy=y(val);
  svg.append(make('line',{x1:75,y1:yy,x2:780,y2:yy,stroke:'#dce5ed','stroke-width':1}));
  svg.append(make('text',{x:65,y:yy+4,'text-anchor':'end',fill:'#63778b','font-size':11},Math.round(val).toLocaleString('en-IN')));
 }
 let color=positive?'#087d7a':'#c53c47';
 let d=points.map((p,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(p[1]).toFixed(1)).join(' ');
 svg.append(make('path',{d:d+' L780 245 L75 245 Z',fill:color,'fill-opacity':'.10'}));
 svg.append(make('path',{d,fill:'none',stroke:color,'stroke-width':2.8,'stroke-linejoin':'round','stroke-linecap':'round'}));
 for(let i of [0,Math.floor((points.length-1)/2),points.length-1]){
  let options=period==='1d'?{hour:'2-digit',minute:'2-digit'}:{month:'short',day:'numeric'};
  let label=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',...options}).format(new Date(points[i][0]*1000));
  svg.append(make('text',{x:x(i),y:274,'text-anchor':i===0?'start':i===points.length-1?'end':'middle',fill:'#63778b','font-size':11},label));
 }
 host.append(svg);
}
function sensex(){
 let v=page('SENSEX market monitor','Automatically refreshed BSE SENSEX index data for the market overview.','MARKET DATA');
 let panel=el('section','panel market-panel'),top=el('div','market-top'),identity=el('div');
 add(identity,el('div','eyebrow','S&P BSE SENSEX · ^BSESN'),el('div','market-price','—'),el('div','market-change muted','Waiting for quote'));
 let status=el('span','market-status','Connecting');add(top,identity,status);add(panel,top);
 let ranges=el('div','rangebuttons'),chart=el('div','market-chart'),meta=el('p','note'),message=el('p','market-message');add(panel,ranges,chart,meta,message);
 let period='1d',last=null,request=0;
 let price=identity.children[1],change=identity.children[2];
 const fmt=n=>Number(n).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
 const time=n=>new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'medium'}).format(new Date(n*1000))+' IST';
 function buttons(){
  ranges.replaceChildren();
  for(let [key,label] of [['1d','1D'],['5d','5D'],['1mo','1M'],['1y','1Y']]){
   let b=btn(label,()=>{period=key;buttons();load()},key===period?'range active':'range');
   b.setAttribute('aria-pressed',String(key===period));add(ranges,b);
  }
 }
 async function load(){
  if(location.protocol==='file:'){
   status.textContent='Server required';message.textContent='To load market data, close this file view and run start.bat from the website folder. Then open http://127.0.0.1:8000/#sensex.';return;
  }
  let seq=++request;
  if(sensexAbort)sensexAbort.abort();
  sensexAbort=new AbortController();
  status.textContent='Updating';message.textContent='';
  try{
   let res=await fetch(new URL('api/sensex?range='+period,location.href).href,{signal:sensexAbort.signal,cache:'no-store'});
   if(!res.ok)throw Error('Feed unavailable');
   let d=await res.json();if(seq!==request)return;last=d;
   price.textContent=fmt(d.price);
   let diff=Number.isFinite(d.previousClose)?d.price-d.previousClose:null;
   change.textContent=diff===null?'Previous close unavailable':(diff>=0?'+':'−')+fmt(Math.abs(diff))+' ('+(diff>=0?'+':'−')+Math.abs(diff/d.previousClose*100).toFixed(2)+'%) vs previous close';
   change.style.color=diff===null?'':diff>=0?'#087d7a':'#c53c47';
   status.textContent='Auto-refresh · delayed';
   meta.textContent='Quote time '+time(d.quoteTime)+' · Checked '+time(Date.parse(d.fetchedAt)/1000)+' · Source: Yahoo Finance';
   drawSensexChart(chart,d.points,diff===null||diff>=0,period);
  }catch(e){
   if(e.name==='AbortError'||seq!==request)return;
   status.textContent=last?'Stale quote':'Feed unavailable';
   message.textContent=last?'Showing the last successful quote. Retrying automatically.':'Live data requires the local market server or a hosted data service. Use the source link below to view SENSEX.';
  }
 }
 buttons();load();if(location.protocol!=='file:')sensexTimer=setInterval(load,60000);
 let source=el('p','note','Quotes may be delayed or unavailable outside market hours. This is an educational market monitor.');
 let link=el('a','','View source on Yahoo Finance');link.href='https://finance.yahoo.com/quote/%5EBSESN/';link.target='_blank';link.rel='noopener noreferrer';
 let info=el('section','panel');add(info,el('h3','','Market data source'),source,link);
 add(v,panel,info);return v;
}
