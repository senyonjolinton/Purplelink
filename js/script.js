{
// Down workings (London to Manchester), times of 1Z01. mask: a = every train, n = first nine, f = 1Z01 only. k: s stop, p passing station, j junction
const R=[["London Baker Street","06:28","a","s"],["Finchley Road","06:34","a","p"],["Wembley Park","06:41","a","p"],["Harrow-on-the-Hill","06:49","a","s"],["Moor Park","06:56","a","p"],["Watford South Jn","06:58","n","j"],["Rickmansworth","07:01","a","p"],["Chorleywood","07:04","a","p"],["Chalfont & Latimer","07:09","a","p"],["Amersham","07:13","a","s"],["Great Missenden","07:18","a","p"],["Wendover","07:23","a","p"],["Stoke Mandeville","07:25","a","p"],["Aylesbury","07:29","a","s"],["Aylesbury Vale Parkway","07:35","a","p"],["Claydon","07:51","n","j"],["Winslow","07:56","a","s"],["Bletchley High Level","08:05","a","p"],["Denbigh Hall South Jn","08:08","n","j"],["Denbigh Hall North Jn","08:10","n","j"],["Milton Keynes Central","08:13","a","s"],["Wolverton","08:17","a","p"],["Hanslope Jn","08:21","n","j"],["Roade","08:23","n","j"],["Courteenhall Jn","08:24","n","j"],["Collingtree Road Jn","08:25","n","j"],["Northampton South Jn","08:29","n","j"],["Northampton","08:31","a","s"],["Northampton North Jn","08:33","n","j"],["Long Buckby","08:43","a","p"],["Daventry North Jn","08:48","n","j"],["Hillmorton Jn","08:50","n","j"],["Rugby South Jn","08:52","n","j"],["Rugby","08:55","a","s"],["Rugby North Jn","08:56","n","j"],["Rugby Trent Valley Jn","08:57","n","j"],["Coventry","09:07","a","s"],["Canley","09:10","a","p"],["Tile Hill","09:13","a","p"],["Berkswell","09:16","a","p"],["Hampton-in-Arden","09:20","a","p"],["Birmingham Intl South Jn","09:22","a","j"],["Birmingham International","09:24","a","s"],["Birmingham Intl North Jn","09:25","n","j"],["Marston Green","09:26","a","p"],["Lea Hall","09:27","a","p"],["Stechford","09:28","a","p"],["Aston South Jn","09:32","n","j"],["Aston","09:32","a","p"],["Witton","09:34","a","p"],["Perry Barr","09:35","a","p"],["Perry Barr South Jn","09:36","n","j"],["Perry Barr North Jn","09:36","n","j"],["Hamstead","09:37","a","p"],["Tame Bridge Parkway","09:41","a","s"],["Bescot Stadium","09:43","a","p"],["Bescot Jn","09:43","n","j"],["Darlaston Jn","09:45","n","j"],["Darlaston","09:47","a","p"],["Willenhall","09:48","a","p"],["Portobello Jn (West Mids)","09:50","n","j"],["Wolverhampton","10:00","a","s"],["Wolverhampton North Jn","10:01","n","j"],["Bushbury Jn","10:03","n","j"],["Four Ashes Loop","10:06","n","j"],["Penkridge","10:07","a","p"],["Rickerscote","10:13","n","j"],["Stafford Trent Valley Jn","10:14","n","j"],["Stafford South Jn","10:14","a","j"],["Stafford","10:15","a","s"],["Stafford North Jn","10:15","a","j"],["Stafford Doxey Jn","10:16","a","j"],["Little Bridgeford Jn","10:18","a","j"],["Searchlight Jn","10:19","a","j"],["Yarnfield Jn","10:20","a","j"],["Stone","10:22","a","p"],["Stone Jn","10:22","a","j"],["Stoke-on-Trent","10:28","a","s"],["Congleton","10:40","a","s"],["Bramhall","10:56","a","s"],["Stockport","11:01","a","s"],["Heaton Norris Jn","11:03","f","j"],["Levenshulme","11:04","a","p"],["Slade Lane Jn","11:05","f","j"],["Longsight South Jn","11:05","f","j"],["Longsight North Jn","11:06","f","j"],["Ardwick Jn","11:07","f","j"],["Manchester Piccadilly","11:11","a","s"]];
// London departures 06:28 to 20:28 run to Manchester; 21:28 runs to Wolverhampton, 22:28 to Birmingham International.
// Two early trains start at Birmingham International (07:24 and 08:24) and run to Manchester.
const HC=["1Z01","1Z03","1Z05","1Z07","1Z09","1Z11","1Z13","1Z15","1Z17","1Z21","1Z23","1Z25","1Z27","1Z29","1Z31","1Z33","1Z35"];
// Up workings (Manchester to London), times of 1Z02 in minutes: [station, arrive, depart]; .5 = half minute
const U=[["Manchester Piccadilly",360,360],["Stockport",369.5,370.5],["Bramhall",377,378],["Congleton",398,399],["Stoke-on-Trent",414,415],["Stafford",435,436],["Wolverhampton",452,454],["Tame Bridge Parkway",468,469],["Birmingham International",485,487],["Coventry",496,497],["Rugby",511,512],["Northampton",527,528],["Milton Keynes Central",544,546],["Winslow",560,561],["Aylesbury",582,583],["Amersham",600,601],["Harrow-on-the-Hill",627,628],["London Baker Street",649,649]];
// Manchester departures 06:00 to 20:00 run to London; 21:00 to 23:00 run to Birmingham International only.
// Two early trains start at Birmingham International (06:07 and 07:07) and run to London.
const HU=Array.from({length:18},(_,k)=>"1Z"+String(2+2*k).padStart(2,"0"));
// approximate route miles from Baker Street, used for fares; hubs get a gold marker
const MI={"London Baker Street":0,"Harrow-on-the-Hill":9,"Amersham":24,"Aylesbury":39,"Winslow":52,"Milton Keynes Central":63,"Northampton":78,"Rugby":98,"Coventry":109,"Birmingham International":119,"Tame Bridge Parkway":133,"Wolverhampton":141,"Stafford":157,"Stoke-on-Trent":173,"Congleton":186,"Bramhall":202,"Stockport":206,"Manchester Piccadilly":212};
const HUB=new Set(["London Baker Street","Milton Keynes Central","Birmingham International","Wolverhampton","Manchester Piccadilly"]);
const toM=s=>{const[h,m]=s.split(":");return h*60+ +m};
const fmt=m=>{m=Math.floor(m);return String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(m%60).padStart(2,"0")};
const dur=m=>{m=Math.round(m);return m<60?m+"m":Math.floor(m/60)+"h "+String(m%60).padStart(2,"0")+"m"};
const gbp=x=>"£"+x.toFixed(2);
const r10=x=>Math.round(x*10)/10;
// the 18 stations, London first; N = northbound stops, SB = southbound stops (Manchester first)
const N=R.filter(r=>r[3]==="s").map(r=>({n:r[0],arr:toM(r[1]),dep:toM(r[1])}));
const SB=U.map(u=>({n:u[0],arr:u[1],dep:u[2]}));
const ST=N.map(s=>({n:s.n,mi:MI[s.n]}));
const BHI=SB.findIndex(s=>s.n==="Birmingham International");
const NB=N.findIndex(s=>s.n==="Birmingham International"),NW=N.findIndex(s=>s.n==="Wolverhampton");
// each train: headcode, minutes after the first train's pattern, first and last stop (index in N or SB)
const TN=[{h:"2Z01",off:-120,from:NB,to:N.length-1},{h:"2Z03",off:-60,from:NB,to:N.length-1}]
  .concat(HC.map((h,k)=>({h,off:60*k,from:0,to:k<15?N.length-1:k===15?NW:NB})));
const TS=[{h:"2Z02",off:-120,from:BHI,to:SB.length-1},{h:"2Z04",off:-60,from:BHI,to:SB.length-1}]
  .concat(HU.map((h,k)=>({h,off:60*k,from:0,to:k<15?SB.length-1:BHI})));
const rowPos=n=>R.findIndex(r=>r[0]===N[n].n);
const tag=(x,L,last)=>(x.from>0?'<small>from '+short(L[x.from].n)+'</small>':'')+(x.to<last?'<small>to '+short(L[x.to].n)+'</small>':'');
const short=n=>n==="Birmingham International"?"Birm. Intl":n;
// fares: anchored on Baker Street to Amersham = £8.80 peak, £5.30 off-peak
function peakFare(d){return r10(d<=24?2.8+0.25*d:8.8+0.10*(d-24))}
function offFare(d){return r10(peakFare(d)*0.6)}
const $=id=>document.getElementById(id);

// timetable
let all=false,up=false;
function press(a,b){$(a).setAttribute("aria-pressed","true");$(b).setAttribute("aria-pressed","false")}
function drawTT(){
  let head,body;
  if(!up){
    const rows=R.filter(r=>all||r[3]==="s");
    head=TN.map(x=>x.h+tag(x,N,N.length-1));
    body=rows.map(r=>{const i=R.indexOf(r);return '<tr class="'+r[3]+'"><td>'+r[0]+(r[3]==="p"?' <small>(passes)</small>':'')+'</td>'+TN.map(x=>{
      const a=rowPos(x.from),b=rowPos(x.to);
      return '<td>'+(i<a||i>b?'':(i===b&&x.to<N.length-1?'<i>'+fmt(toM(r[1])+x.off)+'</i>':fmt(toM(r[1])+x.off)))+'</td>'}).join("")+'</tr>'});
  }else{
    head=TS.map(x=>x.h+tag(x,SB,SB.length-1));
    body=SB.map((s,i)=>'<tr class="s"><td>'+s.n+'</td>'+TS.map(x=>'<td>'+(i<x.from||i>x.to?'':i===x.to?'<i>'+fmt(s.arr+x.off)+'</i>':fmt(s.dep+x.off))+'</td>').join("")+'</tr>');
  }
  $("tt").innerHTML='<thead><tr><th scope="col">Station</th>'+head.map(h=>'<th scope="col">'+h+'</th>').join("")+'</tr></thead><tbody>'+body.join("")+'</tbody>';
  $("ttH").textContent=up?"Timetable: Manchester to London":"Timetable: London to Manchester";
  $("vA").disabled=up;$("vA").title=up?"Timing points are shown for trains to Manchester":"";
}
$("dN").onclick=()=>{up=false;press("dN","dS");drawTT()};
$("dS").onclick=()=>{up=true;press("dS","dN");drawTT()};
$("vS").onclick=()=>{all=false;press("vS","vA");drawTT()};
$("vA").onclick=()=>{all=true;press("vA","vS");drawTT()};
drawTT();

// fares table
$("ft").tBodies[0].innerHTML=N.map((s,i)=>i===0?'<tr class="hub"><td>'+s.n+'</td><td>Start</td><td></td><td></td></tr>':
 '<tr class="'+(HUB.has(s.n)?"hub":"")+'"><td>'+s.n+'</td><td class="t">'+dur(s.arr-N[0].dep)+'</td><td class="t pk">'+gbp(peakFare(MI[s.n]))+'</td><td class="t">'+gbp(offFare(MI[s.n]))+'</td></tr>').join("");
$("manOff").textContent=offFare(MI["Manchester Piccadilly"]).toFixed(2);
$("fFrom").textContent=gbp(Math.min(...ST.slice(1).map((s,i)=>offFare(s.mi-ST[i].mi))));

// planner: any two of the 18 stations, either direction, single or return
const f=$("from"),t=$("to");
ST.forEach((s,i)=>f.add(new Option(s.n,i)));
function fillTo(){const keep=t.value===""?-1:+t.value;t.innerHTML="";ST.forEach((s,i)=>{if(i!==+f.value)t.add(new Option(s.n,i))});t.value=(keep>=0&&keep!==+f.value)?keep:(+f.value===ST.length-1?0:ST.length-1)}
f.onchange=fillTo;fillTo();
for(let i=0;i<=8;i++){$("ad").add(new Option(i,i));$("ch").add(new Option(i,i))}
$("ad").value=1;$("ch").value=0;
const now=new Date();
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
$("date").value=iso(now);$("rdate").value=iso(now);
function showRet(){const r=$("ret").value==="r";document.querySelectorAll(".rf").forEach(el=>el.classList.toggle("hide",!r))}
function syncDates(){$("rdate").min=$("date").value;if($("rdate").value<$("date").value)$("rdate").value=$("date").value}
$("date").addEventListener("change",syncDates);
try{const s=JSON.parse(localStorage.getItem("pl-plan3")||"null");if(s){f.value=s.f;fillTo();t.value=s.t;$("ad").value=s.a;$("ch").value=s.c;$("ret").value=s.r;$("rc").value=typeof s.rc==="string"?s.rc:"";if(s.ra)$("rafter").value=s.ra}}catch(e){}
showRet();syncDates();

function isPeak(day,dep){const wk=day>=1&&day<=5;return wk&&(dep<570||(dep>=960&&dep<1140))}
const dayOf=v=>{const [y,mo,d]=(v||"").split("-").map(Number);return y?new Date(y,mo-1,d).getDay():now.getDay()};
const longDate=v=>{const [y,mo,d]=v.split("-").map(Number);return new Date(y,mo-1,d).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})};
// trains between two stations leaving at or after `after` (minutes)
function journeys(a,b,after){
  const south=a>b,L=south?SB:N,T=south?TS:TN;
  const ia=L.findIndex(s=>s.n===ST[a].n),ib=L.findIndex(s=>s.n===ST[b].n);
  const all=T.filter(x=>x.from<=ia&&x.to>=ib).map(x=>({h:x.h,off:x.off,dep:L[ia].dep+x.off,arr:L[ib].arr+x.off})).sort((p,q)=>p.dep-q.dep);
  return {L,ia,ib,len:L[ib].arr-L[ia].dep,dist:Math.abs(ST[b].mi-ST[a].mi),first:all[0],trains:all.filter(x=>Math.floor(x.dep)>=after)};
}
let P=null; // state of the last search
const RC={sv:"16-17 Saver",yp:"16-25 Railcard",26:"26-30 Railcard",sr:"Senior Railcard",ds:"Disabled Persons Railcard",hm:"HM Forces Railcard",gc:"Gold Card",nw:"Network Railcard"};
function priceLeg(pk,dist,ret){
  const base=pk?peakFare(dist):offFare(dist),m=ret?0.9:1;
  const disc=!P.rc||(P.rc==="nw"&&pk)?0:P.rc==="sv"?0.5:1/3;
  const ae=r10(base*m*(1-disc)),ce=r10(base*m*0.5);
  return {ae,ce,total:ae*P.ad+ce*P.ch};
}
function card(J,x,i,leg,day){
  const pk=isPeak(day,x.dep),pr=priceLeg(pk,J.dist,leg!=="s");
  const stops=J.L.slice(J.ia,J.ib+1);
  const lbl=leg==="s"?"single, total":leg==="o"?"outward, total":"return, total";
  const lines=(P.ad?'<tr><td>'+P.ad+' adult'+(P.ad>1?'s':'')+(P.rc?(P.rc==="nw"&&pk?' (Network Railcard not valid at peak times)':' with '+RC[P.rc]):'')+' × '+gbp(pr.ae)+'</td><td class="t">'+gbp(pr.ae*P.ad)+'</td></tr>':'')+
    (P.ch?'<tr><td>'+P.ch+' child'+(P.ch>1?'ren':'')+' × '+gbp(pr.ce)+'</td><td class="t">'+gbp(pr.ce*P.ch)+'</td></tr>':'');
  return '<details class="trip" data-leg="'+leg+'" data-i="'+i+'"><summary><span class="tt t">'+fmt(x.dep)+'<small>to</small>'+fmt(x.arr)+'</span>'+
    '<span class="meta"><span>'+x.h+'</span><span>'+dur(J.len)+'</span><span class="pill'+(pk?' pk':'')+'">'+(pk?'Peak':'Off-peak')+'</span>'+(leg!=="s"?'<span class="pill chosen">Chosen</span><span class="pill gone">Leaves before you arrive</span>':'')+'</span>'+
    '<span class="price"><b class="t">'+gbp(pr.total)+'</b><span>'+lbl+'</span></span></summary>'+
    '<div class="tdetail"><ol class="calls">'+stops.map((s,j)=>'<li><span>'+s.n+'</span><span class="t">'+fmt((j===stops.length-1?s.arr:s.dep)+x.off)+'</span></li>').join("")+'</ol>'+
    '<div><table class="fare"><tbody>'+lines+'<tr class="tot"><td>'+(leg==="s"?'Total single':leg==="o"?'Outward total':'Return total')+'</td><td class="t">'+gbp(pr.total)+'</td></tr></tbody></table>'+
    '<p class="note">'+(pk?'Peak fare: this train leaves in the busy hours. Off-peak trains cost '+gbp(offFare(J.dist))+' per adult single.':'Off-peak fare. Peak trains cost '+gbp(peakFare(J.dist))+' per adult single.')+(leg!=="s"?' Return tickets are 10% off each way.':'')+' No booking fee.</p>'+
    (leg!=="s"?'<button type="button" class="btn main pick">'+(leg==="o"?'Choose this outward train':'Choose this return train')+'</button>':'')+'</div></div></details>';
}
function search(e){
  if(e)e.preventDefault();
  const a=+f.value,b=+t.value,ret=$("ret").value==="r";
  P={a,b,ret,ad:+$("ad").value,ch:+$("ch").value,rc:$("rc").value};
  try{localStorage.setItem("pl-plan3",JSON.stringify({f:a,t:b,a:P.ad,c:P.ch,r:$("ret").value,rc:P.rc,ra:$("rafter").value}))}catch(e){}
  const out=$("res");
  if(P.ad+P.ch===0){out.innerHTML='<p class="note">Add at least one passenger.</p>';return}
  const d1=$("date").value||iso(now),d2=$("rdate").value||d1;
  const after=$("after").value?toM($("after").value):0;
  const O=journeys(a,b,after);
  P.day1=dayOf(d1);P.same=d1===d2;P.O=O;
  const head=(J,x,y,when)=>'<div class="rhead"><h3>'+x+' to '+y+'</h3><p>'+when+' · '+dur(J.len)+' · direct · '+(J.ib-J.ia===1?'non-stop':(J.ib-J.ia-1)+' stop'+(J.ib-J.ia>2?'s':'')+' in between')+'</p></div>';
  const none=(J,x,t0)=>'<p class="note">No more trains from '+x+' after '+fmt(t0)+' that day. The first one leaves at '+fmt(J.first.dep)+'.</p>';
  let html=(ret?'<h3 class="legh">Outward</h3>':'')+head(O,ST[a].n,ST[b].n,longDate(d1));
  html+=O.trains.length?O.trains.map((x,i)=>card(O,x,i,ret?"o":"s",P.day1)).join(""):none(O,ST[a].n,after);
  if(ret){
    if(d2<d1){out.innerHTML=html+'<p class="note">The return date must be on or after the outward date.</p>';return}
    const rafter=$("rafter").value?toM($("rafter").value):0;
    const B=journeys(b,a,rafter);
    P.day2=dayOf(d2);P.B=B;
    html+='<h3 class="legh">Return</h3>'+head(B,ST[b].n,ST[a].n,longDate(d2));
    html+=B.trains.length?B.trains.map((x,i)=>card(B,x,i,"r",P.day2)).join(""):none(B,ST[b].n,rafter);
    html+='<div class="rtotal" id="rtot" aria-live="polite"></div>';
    P.so=O.trains.length?0:-1;P.sr=-1;
  }
  out.innerHTML=html;
  if(ret)pick();
}
// keep the chosen outward and return trains valid and show the total
function pick(){
  const O=P.O,B=P.B,o=O.trains[P.so];
  const ok=i=>!(P.same&&o&&B.trains[i].dep<o.arr);
  if(P.sr<0||!ok(P.sr))P.sr=B.trains.findIndex((x,i)=>ok(i));
  document.querySelectorAll('#res .trip').forEach(el=>{
    const i=+el.dataset.i,leg=el.dataset.leg;
    el.classList.toggle("sel",leg==="o"?i===P.so:i===P.sr);
    const gone=leg==="r"&&!ok(i);el.classList.toggle("gone",gone);
    const btn=el.querySelector(".pick");if(btn)btn.disabled=gone;
  });
  const tot=$("rtot");if(!tot)return;
  if(!o){tot.innerHTML='<span>No outward train found. Try an earlier time or another date.</span>';return}
  if(P.sr<0){tot.innerHTML='<span>No return train leaves '+ST[P.b].n+' after you arrive at '+fmt(o.arr)+'. Try a later return date.</span>';return}
  const r=B.trains[P.sr];
  const po=priceLeg(isPeak(P.day1,o.dep),O.dist,true).total,prr=priceLeg(isPeak(P.day2,r.dep),B.dist,true).total;
  tot.innerHTML='<span>Out '+fmt(o.dep)+' ('+o.h+') '+gbp(po)+'<br>Back '+fmt(r.dep)+' ('+r.h+') '+gbp(prr)+'</span><span class="sum"><b class="t">'+gbp(po+prr)+'</b>return, all passengers</span>';
}
$("res").addEventListener("click",e=>{
  const btn=e.target.closest(".pick");if(!btn||btn.disabled)return;
  const el=btn.closest(".trip");
  if(el.dataset.leg==="o")P.so=+el.dataset.i;else P.sr=+el.dataset.i;
  el.open=false;pick();
});
$("pform").addEventListener("submit",search);
$("ret").addEventListener("change",showRet);
["rc","ret","ad","ch"].forEach(id=>$(id).addEventListener("change",()=>{if($("res").innerHTML)search()}));

// next departures from each end
function nextDep(){
  const d=new Date(),m=d.getHours()*60+d.getMinutes();
  [[N,TN,"nextT","nextL","London Baker Street"],[SB,TS,"nextT2","nextL2","Manchester Piccadilly"]].forEach(([L,T,bt,bl,name])=>{
    const ts=T.filter(x=>x.from===0),x=ts.find(x=>L[0].dep+x.off>=m);
    if(!x){$(bt).textContent=fmt(L[0].dep+ts[0].off);$(bl).textContent="First train tomorrow from "+name}
    else{$(bt).textContent=fmt(L[0].dep+x.off);$(bl).textContent="Next from "+name+" ("+x.h+(x.to<L.length-1?", to "+L[x.to].n:"")+")"}
  });
}
nextDep();setInterval(nextDep,30000);
}
