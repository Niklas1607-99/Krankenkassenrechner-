/*
 * Kassen-Simulator – Rechenlogik und Grafiken
 * Unterrichtssimulation zur gesetzlichen Krankenversicherung (PuG, FOS 12, Bayern)
 *
 * Teil 1  Warum die Masse?     Zufallsjahr für 25 bis 74,5 Mio. Versicherte, Gentherapie als Extremfall
 * Teil 2  Zukunft 2035         Beitragssatz aus Alterung, Kostentrend und Versichertenkreis
 * Teil 3  Wer zahlt wie viel?  Arbeitnehmeranteil bei verschiedenen Löhnen, Beitragsbemessungsgrenze
 *
 * Wird am Ende von index.html eingebunden, die Gestaltung steht in kassen-simulator.css.
 * Keine Abhängigkeiten, läuft offline.
 * Alle Werte sind Modellannahmen (Stand 2026), siehe README.md.
 */
(()=>{
const $=s=>document.querySelector(s);
const fmt=(n,d=0)=>n.toLocaleString('de-DE',{minimumFractionDigits:d,maximumFractionDigits:d});
const eur=(n,d=0)=>fmt(n,d)+' €';
const big=n=>n>=1e9?fmt(n/1e9,1)+' Mrd. €':n>=1e6?fmt(n/1e6,1)+' Mio. €':eur(n);
// Tabs
const tabs=[...document.querySelectorAll('nav button[data-t]')];
function show(t){tabs.forEach(b=>b.classList.toggle('on',b.dataset.t==t));document.querySelectorAll('.tab').forEach(s=>s.classList.toggle('on',s.id=='t'+t));}
tabs.forEach(b=>b.onclick=()=>show(b.dataset.t));
$('#qbtn').onclick=()=>$('#qd').showModal();
// ---------- Teil 1 ----------
const CAT=[{n:'Arzt, Medikamente',p:.80,k:1200,c:'#9AA3AE'},{n:'Krankenhaus',p:.15,k:8000,c:'#2E5C8A'},{n:'schwere Erkrankung',p:.04,k:40000,c:'#C66A12'},{n:'Hochkostenfall',p:.01,k:100000,c:'#B03A2E'}];
const MEAN=CAT.reduce((s,c)=>s+c.p*c.k,0); // 4760
const SIZES=[{n:25,l:'Unsere Klasse: 25'},{n:1000,l:'Unsere Schule: 1.000'},{n:100000,l:'Eine Großstadt: 100.000'},{n:74500000,l:'Ganz Deutschland (GKV): 74,5 Mio.'}];
let N=25,last=null,hist=[];
$('#legend').innerHTML=CAT.map(c=>'<span><i style="background:'+c.c+'"></i>'+c.n+' ('+eur(c.k)+')</span>').join('')+'<span><i style="background:#6B4F8A"></i>Gentherapie (1,9 Mio. €)</span>';
$('#sizes').innerHTML=SIZES.map((s,i)=>'<button data-i="'+i+'"'+(i==0?' class="on"':'')+'>'+s.l+'</button>').join('');
document.querySelectorAll('#sizes button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#sizes button').forEach(x=>x.classList.remove('on'));b.classList.add('on');N=SIZES[+b.dataset.i].n;hist=[];last=null;draw();});
function gauss(){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}
function year(){ // liefert counts je Kategorie (und bei kleinem N die Einzelpersonen)
  if(N<=100000){const ppl=new Uint8Array(N);const cnt=[0,0,0,0];for(let i=0;i<N;i++){const r=Math.random();let c=0,acc=CAT[0].p;while(r>acc&&c<3){c++;acc+=CAT[c].p;}ppl[i]=c;cnt[c]++;}return {cnt,ppl};}
  const cnt=CAT.map(c=>Math.max(0,Math.round(N*c.p+gauss()*Math.sqrt(N*c.p*(1-c.p)))));return {cnt,ppl:null};
}
function cost(cnt){return cnt.reduce((s,n,i)=>s+n*CAT[i].k,0);}
function sim1(){const y=year();y.gene=false;y.cost=cost(y.cnt);last=y;hist.push(y.cost/N);if(hist.length>10)hist.shift();draw();conceal();}
function sim10(){hist=[];for(let i=0;i<10;i++){const y=year();y.cost=cost(y.cnt);hist.push(y.cost/N);last=y;}draw();conceal();}
function gene(){if(!last){const y=year();y.cost=cost(y.cnt);last=y;}if(last.gene){reveal();return;}last={...last,gene:true,cost:last.cost+1.9e6};if(hist.length)hist[hist.length-1]=last.cost/N;else hist.push(last.cost/N);draw();conceal();}
function conceal(){if($('#hide').checked){$('#res').classList.add('hidden');$('#rev').style.display='inline-block';}}
function reveal(){$('#res').classList.remove('hidden');$('#rev').style.display='none';}
$('#rev').onclick=reveal;$('#b1').onclick=sim1;$('#b10').onclick=sim10;$('#bg').onclick=gene;
function draw(){
  $('#nlab').textContent=SIZES.find(s=>s.n==N).l.replace(':',' –');
  const svg=$('#viz');let s='';
  if(N<=1000){ // Personen als Punkte
    const cols=N==25?13:50,rows=Math.ceil(N/cols),W=1000,H=400,cw=W/cols,ch=N==25?170:Math.min(H/rows,cw);
    const r=N==25?34:Math.min(cw,ch)*0.42;
    for(let i=0;i<N;i++){const x=(i%cols+.5)*cw,y=(Math.floor(i/cols)+.5)*ch+(N==25?50:0);const c=last&&last.ppl?CAT[last.ppl[i]].c:'#D7DCE3';
      if(N==25){s+='<circle cx="'+x+'" cy="'+(y-r*0.9)+'" r="'+r*0.45+'" fill="'+c+'"/><rect x="'+(x-r*0.55)+'" y="'+(y-r*0.35)+'" width="'+r*1.1+'" height="'+r*1.3+'" rx="'+r*0.3+'" fill="'+c+'"/>';}
      else s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';}
    if(last&&last.gene){const i=N==25?6:Math.floor(N/2),x=(i%cols+.5)*cw,y=(Math.floor(i/cols)+.5)*ch+(N==25?50:0);s+='<circle cx="'+x+'" cy="'+(N==25?y-5:y)+'" r="'+(N==25?r*1.5:r*2.6)+'" fill="none" stroke="#6B4F8A" stroke-width="6"/>';}
  } else { // gestapelter Balken nach Kosten
    if(last){const tot=last.cost;let x=0;const W=1000;
      const parts=CAT.map((c,i)=>({c:c.c,v:last.cnt[i]*c.k,n:last.cnt[i],l:c.n}));if(last.gene)parts.push({c:'#6B4F8A',v:1.9e6,n:1,l:'Gentherapie'});
      s+='<text x="0" y="40" font-size="30" fill="#5b6270">Wofür das Geld ausgegeben wird (Anteil an allen Ausgaben)</text>';
      parts.forEach(p=>{const w=W*p.v/tot;s+='<rect x="'+x+'" y="70" width="'+Math.max(w,0)+'" height="120" fill="'+p.c+'"/>';if(w>90)s+='<text x="'+(x+8)+'" y="140" font-size="28" fill="#fff" font-weight="700">'+fmt(100*p.v/tot)+' %</text>';x+=w;});
      s+='<text x="0" y="245" font-size="27" fill="#1d1d1f">'+fmt(100*last.cnt[3]/N,1)+' % der Versicherten sind Hochkostenfälle ('+fmt(last.cnt[3])+' Menschen).</text>';
      s+='<text x="0" y="283" font-size="27" fill="#1d1d1f">Sie verursachen '+fmt(100*last.cnt[3]*CAT[3].k/tot)+' % aller Kosten.</text>';
      s+='<text x="0" y="321" font-size="27" fill="#1d1d1f">'+fmt(100*last.cnt[0]/N)+' % brauchten nur Arzt und Medikamente.</text>';
    } else s+='<text x="0" y="200" font-size="34" fill="#5b6270">Zu viele Menschen für Punkte: Hier zeigt der Balken, wofür das Geld ausgegeben wird.</text>';
  }
  svg.innerHTML=s;
  if(!last){['#need','#ein','#aus','#erg'].forEach(k=>$(k).textContent='–');$('#chart').innerHTML='';$('#spread').textContent='';return;}
  const ein=N*MEAN,aus=last.cost,erg=ein-aus;
  $('#need').textContent=eur(aus/N);$('#ein').textContent=big(ein);$('#aus').textContent=big(aus);
  $('#erg').innerHTML='<span class="'+(erg>=0?'pos':'neg')+'">'+(erg>=0?'+ ':'− ')+big(Math.abs(erg))+'</span>'+(last.gene?'<div class="note">Gentherapie allein: '+eur(1.9e6/N,N>1e6?2:0)+' pro Kopf</div>':'');
  // 10-Jahres-Chart
  const W=600,H=260,top=20,bot=40,L=78,max=12000,bw=(W-L)/10;let c='';
  const yv=v=>top+(H-top-bot)*(1-Math.min(v,max)/max);
  [0,4000,8000,12000].forEach(v=>{c+='<line x1="'+L+'" x2="'+W+'" y1="'+yv(v)+'" y2="'+yv(v)+'" stroke="#e5e8ed"/><text x="'+(L-6)+'" y="'+(yv(v)+5)+'" font-size="15" fill="#5b6270" text-anchor="end">'+fmt(v)+' €</text>';});
  hist.forEach((v,i)=>{const d=(v-MEAN)/MEAN,col=Math.abs(d)<0.01?'#9AA3AE':d>0?'#B03A2E':'#2E7D4F';const x0=L+i*bw;c+='<rect x="'+(x0+bw*0.18)+'" y="'+yv(v)+'" width="'+bw*0.64+'" height="'+(H-bot-yv(v))+'" fill="'+col+'" rx="3"/>';if(v>max)c+='<text x="'+(i>=8?x0+bw*0.98:x0+bw*0.5)+'" y="'+(top-5)+'" font-size="13" text-anchor="'+(i>=8?'end':'middle')+'" fill="#B03A2E" font-weight="700">'+fmt(Math.round(v/1000))+' Tsd. €</text>';c+='<text x="'+(x0+bw*.5)+'" y="'+(H-bot+20)+'" font-size="15" text-anchor="middle" fill="#5b6270">J'+(i+1)+'</text>';});
  c+='<line x1="'+L+'" x2="'+W+'" y1="'+yv(MEAN)+'" y2="'+yv(MEAN)+'" stroke="#1d1d1f" stroke-width="2.5" stroke-dasharray="8 6"/><text x="'+(W-4)+'" y="'+(yv(MEAN)-6)+'" font-size="15" text-anchor="end">Beitrag 4.760 €</text>';
  $('#chart').innerHTML=c;
  if(hist.length>1){const mn=Math.min(...hist),mx=Math.max(...hist);$('#spread').textContent='Nötiger Beitrag in '+hist.length+' Jahren: zwischen '+eur(mn)+' und '+eur(mx)+' pro Kopf.';}else $('#spread').textContent='';
}
// ---------- Teil 2 ----------
const K_OLD=3.5,R_OLD=0.5,A0=0.20,YRS=9;
let kreis='heute';
document.querySelectorAll('#kreis button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#kreis button').forEach(x=>x.classList.remove('on'));b.classList.add('on');kreis=b.dataset.k;calc();});
['#sAlt','#sGc','#sGw'].forEach(id=>$(id).oninput=calc);
function calc(){
  const a1=+$('#sAlt').value/100,gc=+$('#sGc').value/100,gw=+$('#sGw').value/100;
  $('#vAlt').textContent=fmt(a1*100)+' %';$('#vGc').textContent=fmt(gc*100,1)+' %';$('#vGw').textContent=fmt(gw*100,1)+' %';
  const Cx=a=>(1-a)+a*K_OLD,Ix=a=>(1-a)+a*R_OLD;
  const fDemo=(Cx(a1)/Cx(A0))/(Ix(a1)/Ix(A0)),fTrend=Math.pow((1+gc)/(1+gw),YRS);
  const fK=kreis=='ab'?(1-0.05*0.85)/(1-0.05*1.25):kreis=='bv'?(1+0.111*0.85)/(1+0.111*1.25):1;
  const r0=17.5,r1=r0*fDemo,r2=r1*fTrend,r3=r2*fK;
  $('#rate').textContent=fmt(r3,1)+' %';
  $('#anna').textContent=eur(2800*r3/200,2);$('#annaAG').textContent=eur(2800*r3/200,2);
  // Wasserfall
  const steps=[{l:['2026'],v:r0,abs:true},{l:['mehr','Ältere'],v:r1-r0},{l:['Kosten','> Löhne'],v:r2-r1},{l:kreis=='heute'?['Versicherte','wie heute']:kreis=='ab'?['Ab-','wanderung']:['Bürger-','versicherung'],v:r3-r2},{l:['2035'],v:r3,abs:true}];
  const W=640,H=300,top=30,bot=62,L=50,lo=15,hi=Math.max(24,r3+1),y=v=>top+(H-top-bot)*(1-(v-lo)/(hi-lo)),bw=(W-L)/steps.length;let s='',run=0;
  [16,18,20,22,24].filter(v=>v<=hi).forEach(v=>{s+='<line x1="'+L+'" x2="'+W+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#e5e8ed"/><text x="'+(L-6)+'" y="'+(y(v)+5)+'" font-size="14" fill="#5b6270" text-anchor="end">'+v+' %</text>';});
  s+='<line x1="'+L+'" x2="'+W+'" y1="'+y(20)+'" y2="'+y(20)+'" stroke="#6B4F8A" stroke-dasharray="6 5" stroke-width="2"/>';
  steps.forEach((st,i)=>{const x=L+i*bw+bw*0.16,w=bw*0.68;let a,b,col;
    if(st.abs){a=lo;b=st.v;col=i==0?'#9AA3AE':'#2E5C8A';run=st.v;}else{a=run;b=run+st.v;run=b;col=st.v>=0?'#B03A2E':'#2E7D4F';}
    const y1=y(Math.max(a,b)),y2=y(Math.min(a,b));s+='<rect x="'+x+'" y="'+y1+'" width="'+w+'" height="'+Math.max(2,y2-y1)+'" fill="'+col+'" rx="3"/>';
    s+='<text x="'+(x+w/2)+'" y="'+(y1-6)+'" font-size="17" font-weight="700" text-anchor="middle">'+(st.abs?fmt(st.v,1)+' %':(st.v>=0?'+':'−')+fmt(Math.abs(st.v),1))+'</text>';
    st.l.forEach((t,j)=>{s+='<text x="'+(x+w/2)+'" y="'+(H-bot+20+j*17)+'" font-size="14" text-anchor="middle" fill="#5b6270">'+t+'</text>';});});
  $('#wf').innerHTML=s;
}
// Altersprofil
(()=>{const d=[['unter 15',2620],['15–29',2390],['30–44',3130],['45–64',5590],['65–84',12300],['85 +',30150]];const W=1000,H=190,bw=W/d.length,max=31000;let s='';
  d.forEach((e,i)=>{const h=(H-60)*e[1]/max,x=i*bw+bw*0.2;s+='<rect x="'+x+'" y="'+(H-30-h)+'" width="'+bw*0.6+'" height="'+h+'" fill="'+(i>=4?'#B03A2E':'#2E5C8A')+'" rx="3"/><text x="'+(x+bw*0.3)+'" y="'+(H-34-h)+'" font-size="24" text-anchor="middle" font-weight="700">'+fmt(e[1])+' €</text><text x="'+(x+bw*0.3)+'" y="'+(H-6)+'" font-size="23" text-anchor="middle" fill="#5b6270">'+e[0]+'</text>';});
  $('#age').innerHTML=s;})();
// ---------- Teil 3 ----------
(()=>{const BBG=5812.5,rate=17.5;const ppl=[['Jonas, Azubi',1150],['Anna, Mediengestalterin',2800],['an der Obergrenze',5812.5],['Sophie, Art Director',8000],['Geschäftsführer',12000]];
  const W=1000,H=380,lx=270,max=12000;let s='';
  const xb0=lx+(W-lx-230)*BBG/max;s+='<line x1="'+xb0+'" x2="'+xb0+'" y1="10" y2="'+(H-10)+'" stroke="#B03A2E" stroke-width="2.5" stroke-dasharray="7 5"/><text x="'+(xb0+6)+'" y="'+(H-4)+'" font-size="16" fill="#B03A2E">Obergrenze 5.812,50 €</text>';
  ppl.forEach((p,i)=>{const y=20+i*70,an=Math.min(p[1],BBG)*rate/200,pct=100*an/p[1];const wInc=(W-lx-230)*p[1]/max,wCap=(W-lx-230)*Math.min(p[1],BBG)/max;
    s+='<text x="0" y="'+(y+32)+'" font-size="22">'+p[0]+'</text><text x="0" y="'+(y+56)+'" font-size="18" fill="#5b6270">'+eur(p[1],p[1]%1?2:0)+' brutto</text>';
    s+='<rect x="'+lx+'" y="'+(y+10)+'" width="'+wInc+'" height="40" fill="#e5e8ed" rx="4"/><rect x="'+lx+'" y="'+(y+10)+'" width="'+wCap+'" height="40" fill="#2E5C8A" rx="4"/>';
    s+='<text x="'+(lx+wInc+12)+'" y="'+(y+30)+'" font-size="22" font-weight="700">'+eur(an,2)+'</text><text x="'+(lx+wInc+12)+'" y="'+(y+52)+'" font-size="18" fill="'+(pct<8.74?'#B03A2E':'#5b6270')+'">= '+fmt(pct,2)+' % des Lohns</text>';
    if(p[1]>=6450)s+='<text x="'+(lx+8)+'" y="'+(y+37)+'" font-size="17" fill="#fff" font-weight="700">darf in die PKV</text>';});
  
  $('#pay').innerHTML=s;})();
// Tasten
document.addEventListener('keydown',e=>{if(e.target.tagName=='INPUT'&&e.target.type=='range')return;
  if(e.key=='1'||e.key=='2'||e.key=='3')show(e.key);else if(e.key==' '){e.preventDefault();sim1();}else if(e.key=='z'||e.key=='Z')sim10();else if(e.key=='g'||e.key=='G')gene();else if(e.key=='a'||e.key=='A')reveal();});
draw();calc();
})();
