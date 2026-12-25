(function(root){
function rng(seed){return function(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
function makeData(n=360){let r=rng(42), rows=[];for(let i=0;i<n;i++){
 let amount=Math.round(2000+r()*98000), terms=[15,30,45,60][Math.floor(r()*4)], history=Math.round(r()*35), overdue=Math.round(r()*12), frequency=Math.round(1+r()*18);
 let delay=Math.max(0,Math.round(history*.65+overdue*1.3+amount/18000-terms*.12-frequency*.28+6+(r()-.5)*15));
 rows.push({amount,terms,history,overdue,frequency,delay});
}return rows}
function features(v){return [v.amount/100000,v.terms/60,v.history/35,v.overdue/12,v.frequency/20].map(x=>Math.max(0,Math.min(2,x)))}
function train(){
 let data=makeData(), r=rng(123), layers=[5,12,8,1], W=[],B=[];
 for(let l=1;l<layers.length;l++){W.push(Array.from({length:layers[l]},()=>Array.from({length:layers[l-1]},()=> (r()-.5)*.5)));B.push(Array(layers[l]).fill(0))}
 function forward(x){let a=[x];for(let l=0;l<W.length;l++) a.push(W[l].map((w,j)=>{let z=B[l][j]+w.reduce((s,v,k)=>s+v*a[l][k],0);return l===2?1/(1+Math.exp(-z)):Math.tanh(z)}));return a}
 let trainSet=data.slice(0,288),test=data.slice(288);
 for(let ep=0;ep<220;ep++){
  for(let i=trainSet.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[trainSet[i],trainSet[j]]=[trainSet[j],trainSet[i]]}
  for(let row of trainSet){
   let a=forward(features(row)), d=[[],[],[]], target=Math.min(row.delay/60,.99), o=a[3][0];
   d[2]=[(o-target)*o*(1-o)];
   for(let l=1;l>=0;l--) d[l]=a[l+1].map((v,k)=>(1-v*v)*W[l+1].reduce((s,w,j)=>s+w[k]*d[l+1][j],0));
   for(let l=0;l<3;l++) for(let j=0;j<W[l].length;j++){B[l][j]-=.025*d[l][j];for(let k=0;k<W[l][j].length;k++) W[l][j][k]-=.025*d[l][j]*a[l][k]}
  }
 }
 function predict(row){let days=Math.round(forward(features(row))[3][0]*60*10)/10;return {days,risk:days>=15?'High':days>=7?'Medium':'Low'}}
 let errors=test.map(v=>predict(v).days-v.delay);
 return {predict,metrics:{n:test.length,mae:errors.reduce((s,e)=>s+Math.abs(e),0)/errors.length,rmse:Math.sqrt(errors.reduce((s,e)=>s+e*e,0)/errors.length)},sample:data.slice(288,296)};
}
const api={makeData,train}; if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelayModel=api;
})(typeof globalThis!=='undefined'?globalThis:this);
