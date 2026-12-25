const PAYMENT_BENCHMARKS={
 world:{period:'2025 observations · Published February 2026',unit:'days after due date',
  values:[['World average',19],['India',43],['United States',25],['Europe',18],['Netherlands',12]],
  source:'Sidetrade Data Lake, February 2026 analysis',url:'https://www.sidetrade.com/news/sidetrade-data-lake-2025/'},
 india:{period:'2025 observations · Published February 2026',unit:'days after due date',
  values:[['India',43],['World average',19]],
  source:'Sidetrade Data Lake, February 2026 analysis',url:'https://www.sidetrade.com/news/sidetrade-data-lake-2025/'},
 survey:{period:'2026 survey · Fieldwork March–April 2026',unit:'% of surveyed firms reporting late payments',
  values:[['India',94],['Asia Pacific',91]],
  source:'Coface APAC Payment Survey 2026',url:'https://www.coface.com.sg/news-economy-and-insights/coface-apac-payment-survey-2026-india-s-growth-story-faces-a-payment-risk-reality-check'}
};
function benchmarkChart(data,cap){
 let holder=el('div','benchmark-chart'),ns='http://www.w3.org/2000/svg';
 const mk=(tag,attrs,text)=>{let n=document.createElementNS(ns,tag);for(let [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(text!==undefined)n.textContent=text;return n};
 let svg=mk('svg',{viewBox:'0 0 760 335',role:'img','aria-label':data.unit+': '+data.values.map(([n,v])=>n+' '+v).join(', ')});
 let left=58,right=738,top=28,bottom=267,scale=v=>bottom-v/cap*(bottom-top);
 for(let i=0;i<=5;i++){let val=cap*i/5,y=scale(val);
  svg.append(mk('line',{x1:left,y1:y,x2:right,y2:y,stroke:'#dce5ed','stroke-width':1}));
  svg.append(mk('text',{x:left-10,y:y+4,'text-anchor':'end',fill:'#63778b','font-size':12},Math.round(val)+(cap===100?'%':'')));
 }
 let step=(right-left)/data.values.length,bar=Math.min(100,step*.58);
 data.values.forEach(([label,val],i)=>{
  let x=left+step*(i+.5),y=scale(val),color=label==='India'?'#087d7a':label==='World average'?'#4967cf':'#8ba4c6';
  let rect=mk('rect',{x:x-bar/2,y,width:bar,height:bottom-y,rx:7,fill:color,class:'chart-bar'});
  svg.append(rect, mk('text',{x,y:y-8,'text-anchor':'middle',fill:'#17283b','font-size':16,'font-weight':700},val+(cap===100?'%':' d')));
  let parts=label==='United States'?['United','States']:label==='World average'?['World','average']:label==='Asia Pacific'?['Asia','Pacific']:[label];
  parts.forEach((p,j)=>svg.append(mk('text',{x,y:290+j*16,'text-anchor':'middle',fill:'#42566d','font-size':13},p)));
 });
 holder.append(svg);return holder;
}
function benchmarkPanel(data,cap,title){
 let p=el('section','panel benchmark-panel');
 add(p,el('div','eyebrow',data.period),el('h3','',title),el('p','muted',data.unit),benchmarkChart(data,cap));
 let foot=el('p','note','Source: '),link=el('a','',data.source);link.href=data.url;link.target='_blank';link.rel='noopener noreferrer';add(foot,link);add(p,foot);return p;
}
function worldPayments(){
 let v=page('World payment delays','Compare observed B2B payment delays across selected markets.','PAYMENT BENCHMARKS');
 add(v,benchmarkPanel(PAYMENT_BENCHMARKS.world,50,'Average delay by market'));
 let note=el('section','panel benchmark-note');add(note,el('h3','','About this comparison'),el('p','muted','The world figure is the Sidetrade dataset average. Selected markets are shown for context. These are reported observations, not live predictions.'));
 add(note,btn('Open live predictor →',()=>go('demo')));add(v,note);return v;
}
function indiaPayments(){
 let v=page('India payment delays','India benchmarks and the latest available survey indicators.','PAYMENT BENCHMARKS');
 add(v,benchmarkPanel(PAYMENT_BENCHMARKS.india,50,'India vs world · average delay'));
 add(v,benchmarkPanel(PAYMENT_BENCHMARKS.survey,100,'2026 survey · firms reporting late payments'));
 let note=el('section','panel benchmark-note');add(note,el('h3','','Reading these charts'),el('p','muted','The first chart measures days after the due date. The second measures the share of surveyed firms reporting late payments during the previous 12 months. The two measures come from different studies.'));
 add(note,btn('Estimate an invoice delay →',()=>go('demo')));add(v,note);return v;
}
