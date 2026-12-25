const $=id=>document.getElementById(id);
const navItems=[
 ['overview','Overview','◈'],['invoices','Invoice library','▤'],['benchmarks','Benchmarks','▥'],
 ['hardware','Hardware demo','▣'],['solutions','Solutions','◇'],['model','Model & results','◉'],
 ['world-payments','World payment delays','◎'],['india-payments','India payment delays','◈'],['sensex','SENSEX market','↗'],['demo','Live predictor','▷'],['presentation','Presentation','▧']
];
const groups={invoices:[2,3,4],benchmarks:[5],hardware:[6,7,12],solutions:[8,9,10],model:[11,13,14,15]};
const el=(tag,cls,txt)=>{let e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
function add(parent,...children){children.forEach(c=>parent.append(c));return parent}
function btn(label,fn,cls='primary'){let b=el('button',cls,label);b.type='button';b.onclick=fn;return b}
function go(route){if(location.hash==='#'+route)render();else location.hash=route}
function page(title,sub,kicker='DATA INTELLIGENCE'){
 let v=el('div','view'),h=el('div','pagehead');
 add(h,el('div','eyebrow',kicker),el('h2','',title),el('p','',sub));add(v,h);return v;
}
function video(){
 let wrap=el('div','video-wrap'),v=el('video','video');
 v.src='assets/Hardware_Demo.mp4';v.poster='assets/Hardware_Poster.png';
 v.controls=true;v.muted=true;v.playsInline=true;v.autoplay=true;v.loop=true;v.preload='metadata';
 add(wrap,v,el('div','caption','3D scanner demonstration · 7.5 seconds · simulated output'));return wrap;
}
function media(m){
 if(m.type==='video')return video();
 let im=el('img','mediaimg');im.src=m.src;im.alt='Presentation illustration';im.loading='lazy';return im;
}
function rows(body){
 let wrap=el('div','stack');
 for(let i=0;i<body.length;i+=2){
  let r=el('div','rowcard');add(r,el('h3','',body[i]||''),el('p','',body[i+1]||''));add(wrap,r);
 }return wrap;
}
function slideContent(s,dark=false){
 if(s.number===1){
  let p=el('div',dark?'slidepanel':'panel');
  add(p,el('div','eyebrow','PROJECT PRESENTATION'),el('h2','',s.title),el('p','',s.subtitle));
  for(let t of s.body)if(t!=='1')add(p,el('p','muted',t));
  return p;
 }
 if(s.number===16){let p=el('div',dark?'slidepanel':'panel');add(p,el('div','calligraphy','Thank You'),el('p','muted',s.subtitle));return p}

 let panel=el('div',dark?'slidepanel':'panel'),head=el('div','pagehead');
 add(head,el('div','eyebrow','SECTION '+String(s.number).padStart(2,'0')),el('h2','',s.title),el('p','muted',s.subtitle));add(panel,head);
 let m=s.media.find(x=>x.type==='video')||s.media.find(x=>x.type==='image');
 let body=rows(s.body.filter(x=>x!==String(s.number)&&!x.startsWith('EDUCATIONAL PROTOTYPE')));
 if(m){let grid=el('div','two');add(grid,media(m),body);add(panel,grid)}else add(panel,body);
 return panel;
}
function overview(){
 let v=el('div','view'),hero=el('section','hero'),copy=el('div');
 add(copy,el('div','eyebrow','PAYMENT ANALYTICS'),el('h1','','Invoice payment delay predictor'),el('p','','Explore invoice risk, see the scanner in action and test a local neural network with sample payment data.'));
 let actions=el('div','actions');add(actions,btn('Try live predictor →',()=>go('demo')),btn('Explore solutions',()=>go('solutions'),'secondary'));add(copy,actions);
 add(hero,copy,video());add(v,hero);
 let head=el('div','sectionhead');add(head,el('h2','','Explore the workspace'),el('span','muted','16 presentation sections'));add(v,head);
 let grid=el('div','grid');
 for(let [k,t,d,r] of [
 ['01','Invoice library','Review sample invoices and the fields used for prediction.','invoices'],
 ['02','Benchmark graph','Compare the supplied regional overdue-invoice figures.','benchmarks'],
 ['03','Hardware demo','Watch the scanner assemble, scan and show an alert.','hardware'],
 ['04','Prevention strategies','Explore reminders, payment terms and financing options.','solutions'],
 ['05','Model evaluation','Inspect the training setup and synthetic test results.','model'],
 ['06','Presentation','Browse every slide in presentation order.','presentation']]){
  let c=el('article','card');add(c,el('div','kicker',k+' / EXPLORE'),el('h3','',t),el('p','',d),btn('Open section →',()=>go(r),'link'));add(grid,c);
 }add(v,grid);return v;
}
function section(route){
 let titles={invoices:['Invoice library','Sample records and invoice context.'],benchmarks:['Benchmark analysis','Regional figures from the supplied presentation graph.'],hardware:['Hardware demonstration','A simulated scanner and its proposed physical architecture.'],solutions:['Payment delay solutions','Practical prevention and review actions.'],model:['Model & results','Training, evaluation and example predictions.']};
 let v=page(...titles[route]);
 let list=el('div','stack');
 for(let n of groups[route]){
  let s=SLIDES[n-1];
  if(route==='benchmarks'){
   add(list,slideContent(s));let c=el('div','panel');add(c,el('h3','','Overdue invoice comparison'));
   let bars=el('div','graphbars');
   for(let [label,val] of [['India',63],['Central & Eastern Europe',53],['Global average',51],['Western Europe',47],['Asia average',44],['United States',43]]){
    let row=el('div','barrow'),track=el('div','bartrack'),fill=el('i');fill.style.width=val+'%';add(track,fill);add(row,el('span','',label),track,el('strong','',val+'%'));add(bars,row);
   }add(c,bars,el('p','note','Figures transcribed from the supplied graph. Its source and reporting period were not provided.'));add(list,c);
  }else add(list,slideContent(s));
 }add(v,list);return v;
}
let trained=null;
function getModel(){if(!trained)trained=DelayModel.train();return trained}
function demo(){
 let v=page('Live payment delay predictor','Enter invoice details to run the neural network locally in your browser.','INTERACTIVE DEMO');
 let grid=el('div','two'),form=el('form','panel'),result=el('div','panel');
 add(form,el('h3','','Invoice inputs'),el('p','note','Use the sample values or enter your own.'));
 let fields=el('div','formgrid'),inputs={};let defs=[
 ['amount','Invoice amount',0,200000,45000],['terms','Payment terms (days)',1,120,30],
 ['history','Historical delay (days)',0,70,18],['overdue','Prior overdue count',0,24,6],
 ['frequency','Monthly frequency',1,40,8]];
 for(let [id,label,min,max,val] of defs){
  let l=el('label','',label),inp=el('input');Object.assign(inp,{id:'f_'+id,type:'number',min,max,value:val,required:true});inputs[id]=inp;add(l,inp);add(fields,l);
 }add(form,fields);
 let submit=el('button','primary','Run prediction');submit.type='submit';submit.style.marginTop='17px';add(form,submit);
 add(result,el('h3','','Prediction output'));let output=el('div');add(result,output);
 function show(){
  try{
   let m=getModel(),input=Object.fromEntries(defs.map(([id])=>[id,Number(inputs[id].value)])),p=m.predict(input);
   output.replaceChildren();
   let box=el('div','result'),bar=el('div','riskbar'),fill=el('div','riskfill');
   let color={Low:'#42d69e',Medium:'#ffc45b',High:'#ff6c77'}[p.risk];fill.style.width=Math.min(100,p.days/30*100)+'%';fill.style.background=color;add(bar,fill);
   let risk=el('strong','',p.risk+' risk');risk.style.color=color;
   add(box,el('div','eyebrow','ESTIMATED DELAY'),el('div','big',p.days.toFixed(1)+' days'),bar,risk,el('p','',p.risk==='High'?'Prioritise a human review of the invoice.':p.risk==='Medium'?'Consider a friendly reminder.':'Monitor through the normal process.'));
   add(output,box);let met=el('div','metrics');
   for(let [val,label] of [[m.metrics.mae.toFixed(2),'MAE · days'],[m.metrics.rmse.toFixed(2),'RMSE · days'],[m.metrics.n,'Test invoices']]){
    let c=el('div','metric');add(c,el('strong','',val),el('small','',label));add(met,c);
   }add(output,met);
  }catch(e){add(output,el('p','error','Prediction unavailable: '+e.message))}
 }
 form.onsubmit=e=>{e.preventDefault();show()};add(grid,form,result);add(v,grid,el('p','note','Educational model trained on 288 synthetic invoices and tested on 72. Risk thresholds are illustrative. Predictions outside the training range may be unreliable.'));show();return v;
}
let slideIndex=0,autoTimer=null;
function presentation(){
 let v=page('Presentation mode','Browse the complete 16-slide deck. Use the arrow keys to move between slides.');
 let host=el('div'),progress=el('div','progress'),bar=el('i');add(progress,bar);
 let controls=el('div','controls'),prev=btn('← Previous',()=>moveSlide(-1),'secondary'),next=btn('Next →',()=>moveSlide(1),'primary'),count=el('strong');
 let auto=btn('Auto advance',()=>{
  if(autoTimer){clearInterval(autoTimer);autoTimer=null;auto.textContent='Auto advance'}
  else{auto.textContent='Stop auto';autoTimer=setInterval(()=>{if(slideIndex===15)slideIndex=0;else slideIndex++;updateSlides()},10000)}
 },'ghost');
 function updateSlides(){host.replaceChildren(slideContent(SLIDES[slideIndex],true));bar.style.width=(slideIndex+1)/16*100+'%';count.textContent=(slideIndex+1)+' / 16';prev.disabled=slideIndex===0;next.disabled=slideIndex===15}
 function moveSlide(d){slideIndex=Math.max(0,Math.min(15,slideIndex+d));updateSlides()}
 window.slideMove=moveSlide;window.slideRefresh=updateSlides;
 add(controls,prev,count,next);add(v,host,progress,controls,auto);updateSlides();return v;
}
function render(){
 stopSensex();
 let route=location.hash.slice(1)||'overview';if(!navItems.some(x=>x[0]===route))route='overview';
 if(autoTimer){clearInterval(autoTimer);autoTimer=null}
 $('nav').replaceChildren();
 for(let [key,label,icon] of navItems){let a=el('a',key===route?'active':'');a.href='#'+key;if(key===route)a.setAttribute('aria-current','page');add(a,el('span','navicon',icon),el('span','',label));add($('nav'),a)}
 $('current').textContent=navItems.find(x=>x[0]===route)[1];
 $('sidebar').classList.remove('open');$('menu').setAttribute('aria-expanded','false');
 $('main').replaceChildren(route==='overview'?overview():route==='world-payments'?worldPayments():route==='india-payments'?indiaPayments():route==='sensex'?sensex():route==='demo'?demo():route==='presentation'?presentation():section(route));
 window.scrollTo(0,0);
}
$('menu').onclick=()=>{let b=$('sidebar').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(b))};
$('present').onclick=()=>go('presentation');
window.addEventListener('hashchange',render);
window.addEventListener('keydown',e=>{
 if((location.hash||'')==='#presentation'&&!['INPUT','BUTTON','TEXTAREA'].includes(document.activeElement.tagName)){
  if(e.key==='ArrowRight'){e.preventDefault();window.slideMove(1)}
  if(e.key==='ArrowLeft'){e.preventDefault();window.slideMove(-1)}
 }
 if(e.key==='Escape')$('sidebar').classList.remove('open');
});
render();

