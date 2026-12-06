"use strict";
const T = {
es:{nav:["Resumen","Explorar","Comparar","Datos","Cómo está hecho","Caso de estudio"],theme:["Modo oscuro","Modo claro"],upd:"Actualizado",src:"Fuente",code:"código",
 months:["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],nd:"s. d.",
 sumDek:"Seis series mensuales del Banco Central. La fila marcada es la que más se movió en doce meses, medida contra su propia variación habitual.",
 cols:["Indicador","Último","Var. 12 meses","24 meses","Dato"],most:"mayor cambio",open:"Abrir en el explorador",ipcT:"Inflación acumulada en 12 meses, % · el sombreado marca el episodio de precios altos",
 reading:"Lectura",def:"Definición",range:"Rango meta del BCRP: 1 % a 3 %",defIpc:"Cuánto subieron los precios en Lima Metropolitana frente al mismo mes del año anterior. Se compone a partir de las doce variaciones mensuales.",readIpc:"La línea describe lo ocurrido. No anticipa lo que viene.",
 expH:"Hasta tres series, el mismo eje de tiempo",pick:"Indicadores",search:"Buscar por nombre",max:"Máximo de 3 indicadores. Quita uno para elegir otro.",nomatch:"Ningún indicador con ese nombre.",period:"Rango",ranges:[["1","1 año"],["3","3 años"],["5","5 años"],["10","10 años"],["all","Todo"]],from:"Desde",to:"Hasta",tr:"Transformación",lv:"Nivel",yoy:"Var. anual %",idx:"Índice base 100",base:"Base",
 csv:"Descargar CSV",link:"Copiar enlace de esta vista",copied:"Enlace copiado",reset:"Restablecer",points:"puntos",last:"última actualización",
 noSel:["Sin indicadores seleccionados","Elige al menos uno para dibujar la serie."],noRange:["No hay datos en este rango","Amplía las fechas o usa «Todo»."],err:["No se pudieron leer los datos","Falló la lectura de los archivos JSON. Revisa la conexión y vuelve a intentarlo."],retry:"Reintentar",loading:"Leyendo series",
 stale:d=>`El último dato es de ${d}, hace más de 60 días. Puede haber cifras más recientes en BCRPData.`,gap:"Los cortes en la línea son meses sin dato; no se interpolan.",noIdx:"La tasa de referencia no se convierte a índice: es un porcentaje de política, se muestra en nivel.",
 arrows:"Pasa el cursor, arrastra con el dedo o usa las flechas ← →.",chartAria:"Gráfico de líneas. Use las flechas para recorrer los meses.",
 cmpH:"Dos periodos, la misma serie",cmpDek:"Ambos tramos empiezan en cero meses para compararlos de frente.",periodA:"Periodo A",periodB:"Periodo B",mean:"Media",sd:"Desviación estándar",diff:"B − A",monthN:"meses desde el inicio",ind:"Indicador",
 corrH:"Qué series se movieron juntas",corrDek:"Correlación de Pearson sobre la variación a 12 meses, entre −1 y 1.",causal:"Correlación no es causalidad. Dos series pueden moverse juntas por una tercera causa o por azar.",few:"Menos de 24 meses en común: no leer",strong:["fuerte","moderada","débil"],dir:["en el mismo sentido","en sentido contrario"],n:"meses",corrRead:(a,b,r,s,d)=>`El par con relación más marcada es ${a} y ${b} (${r}): asociación ${s}, ${d}.`,
 dataH:"Los datos, mes por mes",date:"Fecha",dict:"Diccionario de series",dh:["Serie","Unidad","Frecuencia","Código BCRP","Primer dato","Último dato","Nota"],monthly:"mensual",sortHint:"Toca un encabezado para ordenar.",
 footer:"Miguel Andrés Baldeón Mora · Junior Developer (Data & Automation) · Perú · disponible para trabajo remoto",honest:"Series públicas del BCRP. Sin pronósticos ni recomendaciones de inversión."},
en:{nav:["Summary","Explore","Compare","Data","How it is built","Case study"],theme:["Dark mode","Light mode"],upd:"Updated",src:"Source",code:"code",
 months:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],nd:"n/a",
 sumDek:"Six monthly series from Peru's Central Bank. The marked row moved the most over twelve months, measured against its own usual variation.",
 cols:["Indicator","Latest","12-month change","24 months","Date"],most:"largest change",open:"Open in the explorer",ipcT:"12-month inflation, % · shading marks the high-price episode",
 reading:"Reading",def:"Definition",range:"BCRP target range: 1% to 3%",defIpc:"How much prices in Metropolitan Lima rose against the same month a year earlier. Compounded from the twelve monthly changes.",readIpc:"The line describes what happened. It does not anticipate what comes next.",
 expH:"Up to three series on one time axis",pick:"Indicators",search:"Search by name",max:"Limit of 3 indicators. Remove one to pick another.",nomatch:"No indicator with that name.",period:"Range",ranges:[["1","1 year"],["3","3 years"],["5","5 years"],["10","10 years"],["all","All"]],from:"From",to:"To",tr:"Transformation",lv:"Level",yoy:"Annual change %",idx:"Index, base 100",base:"Base",
 csv:"Download CSV",link:"Copy link to this view",copied:"Link copied",reset:"Reset",points:"points",last:"last update",
 noSel:["No indicators selected","Pick at least one to draw the series."],noRange:["No data in this range","Widen the dates or use “All”."],err:["The data could not be read","Reading the JSON files failed. Check the connection and try again."],retry:"Retry",loading:"Reading series",
 stale:d=>`The latest figure is from ${d}, more than 60 days ago. BCRPData may have newer values.`,gap:"Breaks in the line are months without data; they are not interpolated.",noIdx:"The policy rate is not turned into an index: it is itself a percentage, shown as level.",
 arrows:"Hover, drag with a finger or use the ← → keys.",chartAria:"Line chart. Use the arrow keys to move through months.",
 cmpH:"Two periods, one series",cmpDek:"Both stretches start at month zero so they can be read side by side.",periodA:"Period A",periodB:"Period B",mean:"Mean",sd:"Standard deviation",diff:"B − A",monthN:"months since start",ind:"Indicator",
 corrH:"Which series moved together",corrDek:"Pearson correlation of 12-month changes, from −1 to 1.",causal:"Correlation is not causation. Two series can move together because of a third factor or by chance.",few:"Fewer than 24 shared months: do not read",strong:["strong","moderate","weak"],dir:["in the same direction","in opposite directions"],n:"months",corrRead:(a,b,r,s,d)=>`The most marked pair is ${a} and ${b} (${r}): ${s} association, ${d}.`,
 dataH:"The data, month by month",date:"Date",dict:"Series dictionary",dh:["Series","Unit","Frequency","BCRP code","First","Last","Note"],monthly:"monthly",sortHint:"Select a heading to sort.",
 footer:"Miguel Andrés Baldeón Mora · Junior Developer (Data & Automation) · Peru · available for remote work",honest:"Public BCRP series. No forecasts or investment advice."}};
const LINKS={github:"https://github.com/AndresBaldeonMora",linkedin:"https://www.linkedin.com/in/andresbaldeonmora/",cv:""};
const params=new URLSearchParams(location.search);
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const S={lang:params.get("lang")||store.get("tp-lang")||"es",theme:params.get("theme")||store.get("tp-theme")||"light",data:null,error:false,q:"",sort:{k:0,d:-1},cmp:{id:"ipc_var",a:["2015-01","2019-12"],b:["2021-01","2025-10"]},corr:null,copied:false};
const root=document.getElementById("root");
const L=()=>T[S.lang];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt=(v,d=1)=>v==null?L().nd:v.toLocaleString(S.lang==="es"?"es-PE":"en-US",{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:"always"}).replace("-","−");
const mon=m=>`${L().months[+m.slice(5)-1]} ${m.slice(0,4)}`;
const tx=t=>typeof t==="string"?t:t[S.lang];
const name=id=>S.data.by[id].short||S.data.by[id].name;
const dec=id=>S.data.by[id].decimals??1;
const kind=id=>S.data.by[id].kind;

async function load(){
  S.error=false;S.data=null;render();
  if(params.get("demo")==="loading")return;
  try{
    const get=async u=>{const r=await fetch(u);if(!r.ok)throw new Error(u);return r.json()};
    if(params.get("demo")==="error")throw new Error("demo");
    const [cat,ins]=await Promise.all([get("data/catalog.json"),get("data/insights.json")]);
    const series={},by={};
    await Promise.all(cat.indicators.map(async i=>{by[i.id]=i;series[i.id]=new Map((await get(`data/series/${i.id}.json`)).points)}));
    const months=[...new Set(Object.values(series).flatMap(m=>[...m.keys()]))].sort();
    S.cmp.b[1]=months.at(-1);S.data={cat,ins,by,series,months};
  }catch(e){console.warn(e);S.error=true}
  render();
}
function values(id,t="level",base){
  const {months,series}=S.data, raw=months.map(m=>series[id].get(m)??null);
  const pct=kind(id)==="pct_monthly", rate=kind(id)==="rate";
  if(t==="yoy")return raw.map((v,i)=>{
    if(i<(pct?11:12)||v==null)return null;
    if(pct){const w=raw.slice(i-11,i+1);return w.includes(null)?null:(w.reduce((p,x)=>p*(1+x/100),1)-1)*100}
    const p=raw[i-12];return p==null?null:rate?v-p:(v/p-1)*100});
  if(t==="idx"&&!rate){
    let lv=raw;
    if(pct){let a=100;lv=raw.map(v=>v==null?null:(a*=1+v/100))}
    let b=months.findIndex(m=>m>=base);while(b>=0&&b<lv.length&&lv[b]==null)b++;
    const ref=lv[b];return lv.map(v=>v==null||!ref?null:v/ref*100)}
  return raw;
}
const unit=(id,t)=>t==="idx"&&kind(id)!=="rate"?`${L().idx}`:t==="yoy"?(kind(id)==="rate"?(S.lang==="es"?"cambio en puntos porcentuales":"change in percentage points"):"%"):S.data.by[id].unit;

function ticks(lo,hi,n=4){const raw=(hi-lo)/n||1,p=10**Math.floor(Math.log10(raw)),step=[1,2,2.5,5,10].find(k=>k*p>=raw)*p;const out=[];for(let v=Math.ceil(lo/step)*step;v<=hi+1e-9;v+=step)out.push(+v.toFixed(6));return[out,step]}
const charts=new Map();
function chartBox(key,cfg){charts.set(key,cfg);return `<div class="chart" data-chart="${key}" tabindex="0" role="img" aria-label="${esc(cfg.aria||L().chartAria)}"></div>`}
function draw(el){
  const c=charts.get(el.dataset.chart);if(!c)return;
  const W=el.clientWidth;if(W<120)return;const H=c.h||(W<500?220:300),narrow=W<500;
  const R=c.series.some(s=>s.label)?(narrow?66:150):8,Lm=46,top=c.notes&&!narrow?30:10,bot=22;
  const n=c.x.length,all=c.series.flatMap(s=>s.v).filter(v=>v!=null);
  let lo=Math.min(...all,...(c.band||[])),hi=Math.max(...all,...(c.band||[]));const pad=(hi-lo)*.08||1;lo-=pad;hi+=pad;
  const X=i=>Lm+(W-Lm-R)*(n<2?0:i/(n-1)),Y=v=>top+(H-top-bot)*(1-(v-lo)/(hi-lo));
  const [tk,step]=ticks(lo,hi),dec=step<1?(step<.1?2:1):0;
  let g="";
  if(c.band)g+=`<rect x="${Lm}" y="${Y(c.band[1])}" width="${W-Lm-R}" height="${Y(c.band[0])-Y(c.band[1])}" style="fill:var(--grid)"/>`;
  if(c.hl){const a=c.x.findIndex(m=>m>=c.hl[0]);let b=c.x.findIndex(m=>m>=c.hl[1]);if(b<0)b=n-1;if(a>=0&&b>a)g+=`<rect x="${X(a)}" y="${top}" width="${X(b)-X(a)}" height="${H-top-bot}" style="fill:var(--band)"/>`}
  for(const v of tk)g+=`<line x1="${Lm}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" style="stroke:var(--grid)"/><text x="${Lm-7}" y="${Y(v)+4}" text-anchor="end">${fmt(v,dec)}</text>`;
  const nx=narrow?3:6;
  for(let k=0;k<nx;k++){const i=Math.round(k*(n-1)/(nx-1));g+=`<text x="${X(i)}" y="${H-5}" text-anchor="${k===0?"start":k===nx-1?"end":"middle"}">${c.xfmt?c.xfmt(c.x[i]):mon(c.x[i])}</text>`}
  const ends=[];
  for(const s of c.series){
    let d="",pen=false,li=-1;
    s.v.forEach((v,i)=>{if(v==null){pen=false;return}d+=`${pen?"L":"M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`;pen=true;li=i});
    g+=`<path d="${d}" fill="none" stroke-linejoin="round" style="stroke:var(${s.color});stroke-width:${s.w||1.5}px;${s.dash?`stroke-dasharray:${s.dash}`:""}"/>`;
    if(s.label&&li>=0)ends.push({x:X(li),y:Y(s.v[li]),s});
    let i=s.v.findIndex((v,k)=>v==null&&k>0&&s.v[k-1]!=null);
    if(i>0&&s.v.slice(i).some(v=>v!=null))g+=`<text x="${X(i)}" y="${Y(s.v[i-1])-10}">${L().nd}</text>`;
  }
  ends.sort((a,b)=>a.y-b.y);ends.forEach((e,i)=>{if(i&&e.y-ends[i-1].y<28)e.y=ends[i-1].y+28});
  for(const e of ends){const lab=narrow?e.s.label.split(" ")[0]:e.s.label;
    g+=`<text class="lab" x="${e.x+7}" y="${e.y+1}" style="fill:var(${e.s.color})">${esc(lab)}</text><text x="${e.x+7}" y="${e.y+14}">${fmt(e.s.v.filter(v=>v!=null).at(-1),e.s.dec??1)}</text>`}
  if(c.notes&&!narrow)c.notes.forEach((nt,k)=>{const i=c.x.indexOf(nt.date),v=c.series[0].v[i];if(i<0||v==null)return;
    const px=X(i),py=Y(v),high=py<H/2,ty=high?14:Math.min(H-bot-6,py+30),right=px>W*.6;
    g+=`<line x1="${px}" x2="${px}" y1="${high?ty+5:ty-12}" y2="${high?py-5:py+5}" style="stroke:var(--ink)"/><circle cx="${px}" cy="${py}" r="3" style="fill:var(--ink)"/><text class="ann" x="${px+(right?-5:5)}" y="${ty}" text-anchor="${right?"end":"start"}">${esc(tx(nt.text))}</text>`});
  g+=`<g class="cross" visibility="hidden"><line y1="${top}" y2="${H-bot}" style="stroke:var(--ink)"/></g>`;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${g}</svg>`;
  el._g={X,Y,n,Lm,R,W};
  if(el.dataset.at!=null)cross(el,+el.dataset.at);
}
function cross(el,i){
  const c=charts.get(el.dataset.chart),G=el._g;if(!G)return;i=Math.max(0,Math.min(G.n-1,i));el.dataset.at=i;
  document.querySelectorAll(`[data-sync="${c.sync}"] .chart`).forEach(o=>{const oc=charts.get(o.dataset.chart),OG=o._g,x=OG.X(i);o.dataset.at=i;
    const g=o.querySelector(".cross");g.setAttribute("visibility","visible");
    g.innerHTML=`<line x1="${x}" x2="${x}" y1="10" y2="${o.firstChild.getAttribute("height")-22}" style="stroke:var(--ink)"/>`+oc.series.map(s=>s.v[i]==null?"":`<circle cx="${x}" cy="${OG.Y(s.v[i])}" r="3.5" style="fill:var(${s.color})"/>`).join("")});
  const out=document.querySelector(`[data-readout="${c.sync}"]`);
  if(out){const list=[...document.querySelectorAll(`[data-sync="${c.sync}"] .chart`)].flatMap(o=>charts.get(o.dataset.chart).series);
    out.innerHTML=`<b>${c.xfmt?c.xfmt(c.x[i]):mon(c.x[i])}</b>`+list.map(s=>`<span><i style="border-color:var(${s.color})"></i>${esc(s.label||s.name)} ${fmt(s.v[i],s.dec??1)}</span>`).join("")}
}
function spark(v){const w=110,h=26,d=v.slice(-24),f=d.filter(x=>x!=null),lo=Math.min(...f),hi=Math.max(...f);let p="",pen=false;
  d.forEach((x,i)=>{if(x==null){pen=false;return}p+=`${pen?"L":"M"}${(i*w/23).toFixed(1)} ${(h-2-(x-lo)/(hi-lo||1)*(h-4)).toFixed(1)}`;pen=true});
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true" style="vertical-align:middle"><path d="${p}" fill="none" style="stroke:var(--ink)" stroke-width="1.2"/></svg>`}

const srcLine=ids=>`<p class="src">${L().src}: ${S.data.cat.source} · ${L().code} ${ids.map(i=>`${esc(name(i))} ${esc(S.data.by[i].bcrp_code)}`).join(", ")} · ${L().upd} ${S.data.cat.updated}</p>`;
const note=(h,body)=>`<div class="note"><h3>${h}</h3>${body}</div>`;
const msg=(t,extra="")=>`<div class="msg" role="status"><strong>${t[0]}</strong>${t[1]}${extra}</div>`;
function staleWarn(){const last=S.data.months.at(-1),[y,m]=last.split("-").map(Number),today=params.get("hoy")?new Date(params.get("hoy")):new Date();
  return (today-new Date(y,m,0))/864e5>60?`<p class="warn" role="status">${L().stale(mon(last))}</p>`:""}

function vSummary(){
  const l=L(),{cat,ins,months}=S.data,head=ins.find(i=>i.headline)||ins[0];
  const rows=cat.indicators.map(i=>{const v=values(i.id),y=values(i.id,"yoy"),k=v.findLastIndex(x=>x!=null);
    const ch=y[k],hist=y.filter(x=>x!=null),m=hist.reduce((a,b)=>a+b,0)/hist.length,sd=Math.sqrt(hist.reduce((a,b)=>a+(b-m)**2,0)/hist.length)||1;
    const prev=y[k-12],score=ch==null||prev==null?0:Math.abs(ch-prev)/sd;return{i,v,k,ch,score}});
  const hot=rows.reduce((a,b)=>b.score>a.score?b:a).i.id;
  const y=values("ipc_var","yoy"),start=y.findIndex(x=>x!=null);
  const chLabel=(id,c)=>c==null?l.nd:(c>0?"+":"")+fmt(c,1)+(kind(id)==="rate"?" pp":" %");
  return `<h1>${esc(tx(head.text))}</h1><p class="dek">${l.sumDek}</p>
  <div class="scroll"><table class="press"><thead><tr>${l.cols.map((c,k)=>`<th scope="col"${k>2?' class="opt-col"':""}>${c}</th>`).join("")}</tr></thead><tbody>
  ${rows.map(r=>`<tr class="${r.i.id===hot?"hot":""}"><td><a href="#/explorar?i=${r.i.id}">${esc(name(r.i.id))}</a><small>${esc(r.i.unit)}${r.i.id===hot?` · ${l.most}`:""}<span class="m-only"> · ${mon(months[r.k])}</span></small></td><td class="num">${fmt(r.v[r.k],dec(r.i.id))}</td><td>${chLabel(r.i.id,r.ch)}</td><td class="opt-col">${spark(r.v)}</td><td class="opt-col">${mon(months[r.k])}</td></tr>`).join("")}
  </tbody></table></div>${srcLine(cat.indicators.map(i=>i.id))}
  <div class="cols"><section><h2>${esc(tx(head.notes?.[0]?.text||""))}</h2><p class="panel-t">${l.ipcT}</p>
   <div class="readout" data-readout="sum" aria-live="polite">${l.arrows}</div>
   <div data-sync="sum">${chartBox("sum",{sync:"sum",h:340,x:months.slice(start),band:[1,3],hl:[head.highlight_from,head.highlight_to],notes:head.notes,series:[{v:y.slice(start),color:"--s0",w:2.4,label:"IPC 12m",dec:1}]})}</div>
   ${srcLine(["ipc_var"])}<p><a href="#/explorar?i=ipc_var&t=yoy">${l.open}</a></p></section>
  <aside class="margin" style="padding-top:36px">${note(l.reading,`<p class="read">${l.range}. ${l.readIpc}</p>`)}${note(l.def,`<p>${l.defIpc}</p>`)}</aside></div>`;
}
function query(){
  const q=new URLSearchParams(location.hash.split("?")[1]||""),M=S.data.months;
  const ids=(q.has("i")?q.get("i").split(","):["tc","cobre"]).filter(i=>S.data.by[i]).slice(0,3);
  const [from,to]=(q.get("r")||`${M.at(-120)||M[0]}:${M.at(-1)}`).split(":");
  return{ids,from,to,t:q.get("t")||"level",base:q.get("b")||from};
}
function go(patch){const q={...query(),...patch};history.replaceState(null,"",`#/explorar?i=${q.ids.join(",")}&r=${q.from}:${q.to}&t=${q.t}${q.t==="idx"?`&b=${q.base}`:""}`);S.copied=false;render()}
function slice(q){const M=S.data.months,idx=M.map((m,i)=>i).filter(i=>M[i]>=q.from&&M[i]<=q.to);return{x:idx.map(i=>M[i]),cols:q.ids.map(id=>{const v=values(id,q.t,q.base);return idx.map(i=>v[i])})}}
function vExplore(){
  const l=L(),q=query(),M=S.data.months,{x,cols}=slice(q),full=q.ids.length>=3;
  const list=S.data.cat.indicators.filter(i=>(i.name+" "+name(i.id)).toLowerCase().includes(S.q.toLowerCase()));
  const a=Math.max(0,M.findIndex(m=>m>=q.from)),b=Math.max(0,M.findLastIndex(m=>m<=q.to));
  const mini=q.ids[0]?values(q.ids[0]):values("tc");
  const controls=`<form class="controls" onsubmit="return false">
  <fieldset><legend>${l.pick} (${q.ids.length}/3)</legend><input type="search" data-q placeholder="${l.search}" aria-label="${l.search}" value="${esc(S.q)}">
   ${list.map(i=>`<label class="opt"><input type="checkbox" data-ind="${i.id}" ${q.ids.includes(i.id)?"checked":""} ${full&&!q.ids.includes(i.id)?"disabled":""}><span>${esc(name(i.id))}</span></label>`).join("")||`<p>${l.nomatch}</p>`}
   ${full?`<p class="warn" role="status">${l.max}</p>`:""}</fieldset>
  <fieldset><legend>${l.period}</legend><div class="seg">${l.ranges.map(([k,t])=>{const f=k==="all"?M[0]:M[Math.max(0,M.length-12*k)];return`<button type="button" data-from="${f}" aria-pressed="${q.from===f&&q.to===M.at(-1)}">${t}</button>`}).join("")}</div>
   <div class="brush mini"><svg viewBox="0 0 200 40" preserveAspectRatio="none" height="40" aria-hidden="true"><rect x="${a/(M.length-1)*200}" width="${(b-a)/(M.length-1)*200}" height="40" style="fill:var(--markbg)"/>${(()=>{const f=mini.filter(v=>v!=null),lo=Math.min(...f),hi=Math.max(...f);let d="",p=0;mini.forEach((v,i)=>{if(v==null){p=0;return}d+=`${p?"L":"M"}${(i/(M.length-1)*200).toFixed(1)} ${(37-(v-lo)/(hi-lo||1)*34).toFixed(1)}`;p=1});return`<path d="${d}" fill="none" style="stroke:var(--ink)" vector-effect="non-scaling-stroke"/>`})()}</svg>
   <input type="range" min="0" max="${M.length-1}" value="${a}" data-brush="from" aria-label="${l.from}" aria-valuetext="${mon(M[a])}"><input type="range" min="0" max="${M.length-1}" value="${b}" data-brush="to" aria-label="${l.to}" aria-valuetext="${mon(M[b])}"></div>
   <div style="font-size:13px">${l.from} <b>${mon(q.from)}</b> · ${l.to} <b>${mon(q.to)}</b></div></fieldset>
  <fieldset><legend>${l.tr}</legend>${[["level",l.lv],["yoy",l.yoy],["idx",l.idx]].map(([k,t])=>`<label class="opt"><input type="radio" name="t" data-t="${k}" ${q.t===k?"checked":""}><span>${t}</span></label>`).join("")}
   ${q.t==="idx"?`<label>${l.base} <input type="month" data-base value="${q.base}" min="${M[0]}" max="${M.at(-1)}"></label>`:""}</fieldset></form>`;
  let body,count=cols.flat().filter(v=>v!=null).length;
  if(!q.ids.length)body=msg(l.noSel);
  else if(!count)body=msg(l.noRange);
  else{
    const groups=new Map();
    q.ids.forEach((id,k)=>{const u=unit(id,q.t);if(!groups.has(u))groups.set(u,[]);groups.get(u).push({id,v:cols[k],color:`--s${k}`,label:name(id),w:k===0?2.4:1.4,dash:k===2?"6 3":"",dec:q.t==="level"?dec(id):1})});
    body=`<div class="readout" data-readout="ex" aria-live="polite">${l.arrows}</div><div data-sync="ex">${[...groups].map(([u,series],k)=>`<p class="panel-t">${series.map(s=>esc(s.label)).join(" · ")}, ${esc(u)}</p>${chartBox("ex"+k,{sync:"ex",x,series,h:groups.size>1?(groups.size>2?170:220):360})}`).join("")}</div>
    ${cols.some(c=>c.includes(null))?`<p class="src">${l.gap}</p>`:""}${q.t==="idx"&&q.ids.includes("tasa_ref")?`<p class="src">${l.noIdx}</p>`:""}`;
  }
  const first=q.ids.length&&count?(()=>{const f=cols[0].find(v=>v!=null),z=cols[0].findLast(v=>v!=null),d=dec(q.ids[0]);return S.lang==="es"?`${name(q.ids[0])}: de ${fmt(f,q.t==="level"?d:1)} a ${fmt(z,q.t==="level"?d:1)} entre ${mon(x[0])} y ${mon(x.at(-1))}`:`${name(q.ids[0])}: from ${fmt(f,q.t==="level"?d:1)} to ${fmt(z,q.t==="level"?d:1)} between ${mon(x[0])} and ${mon(x.at(-1))}`})():l.expH;
  return `<h1>${esc(first)}</h1>${controls}${body}
  <div class="status">N = ${count} ${l.points} · ${l.last} ${S.data.cat.updated} · ${S.data.cat.source} · ${l.code} ${q.ids.map(i=>esc(S.data.by[i].bcrp_code)).join(", ")||"—"}</div>
  <div class="actions"><button class="lk" data-act="csv" ${count?"":"disabled"}>${l.csv}</button><button class="lk" data-act="link">${S.copied?l.copied:l.link}</button><button class="lk" data-act="reset">${l.reset}</button></div>`;
}
const stats=v=>{const f=v.filter(x=>x!=null),m=f.reduce((a,b)=>a+b,0)/f.length;return f.length?[m,Math.sqrt(f.reduce((a,b)=>a+(b-m)**2,0)/f.length)]:[null,null]};
function pearson(a,b){const p=a.map((x,i)=>[x,b[i]]).filter(([x,y])=>x!=null&&y!=null),n=p.length;if(n<3)return[null,n];
  const mx=p.reduce((s,q)=>s+q[0],0)/n,my=p.reduce((s,q)=>s+q[1],0)/n;let xy=0,xx=0,yy=0;for(const[x,y]of p){xy+=(x-mx)*(y-my);xx+=(x-mx)**2;yy+=(y-my)**2}return[xx&&yy?xy/Math.sqrt(xx*yy):null,n]}
function vCompare(){
  const l=L(),M=S.data.months,c=S.cmp,all=values(c.id,kind(c.id)==="pct_monthly"?"yoy":"level"),d=kind(c.id)==="pct_monthly"?1:dec(c.id);
  const cut=([f,t])=>all.filter((_,i)=>M[i]>=f&&M[i]<=t),A=cut(c.a),B=cut(c.b),n=Math.max(A.length,B.length);
  const pad=v=>Array.from({length:n},(_,i)=>v[i]??null),x=Array.from({length:n},(_,i)=>i+1);
  const sa=stats(A),sb=stats(B),yr=p=>`${p[0].slice(0,4)}–${p[1].slice(0,4)}`,u=kind(c.id)==="pct_monthly"?(S.lang==="es"?"% a 12 meses":"% over 12 months"):S.data.by[c.id].unit;
  const month=(k,i,lab)=>`<label>${lab} <input type="month" data-cmp="${k}${i}" value="${c[k][i]}" min="${M[0]}" max="${M.at(-1)}"></label>`;
  const h=sa[0]==null||sb[0]==null?l.cmpH:S.lang==="es"?`${name(c.id)}: la media fue ${sb[0]>sa[0]?"mayor":"menor"} en ${yr(c.b)} que en ${yr(c.a)}`:`${name(c.id)}: the mean was ${sb[0]>sa[0]?"higher":"lower"} in ${yr(c.b)} than in ${yr(c.a)}`;
  const ids=S.corr||S.data.cat.indicators.map(i=>i.id),ch=ids.map(i=>values(i,"yoy"));
  let best=null;const rows=ids.slice(1).map((id,r)=>`<tr><th scope="row">${esc(name(id))}</th>${ids.slice(0,-1).map((o,k)=>{if(k>r)return"<td></td>";const[v,nn]=pearson(ch[r+1],ch[k]);
      if(v==null||nn<24)return`<td><span class="na">${l.few}</span></td>`;if(!best||Math.abs(v)>Math.abs(best[2]))best=[o,id,v];
      return`<td style="background:color-mix(in srgb,var(${v>0?"--s0":"--s1"}) ${Math.round(Math.abs(v)*26)}%,var(--bg))"><b>${v>0?"+":""}${fmt(v,2)}</b><small>${nn} ${l.n}</small></td>`}).join("")}</tr>`).join("");
  const read=best?l.corrRead(name(best[0]),name(best[1]),fmt(best[2],2),l.strong[Math.abs(best[2])>.7?0:Math.abs(best[2])>.4?1:2],l.dir[best[2]>0?0:1]):"";
  return `<h1>${esc(h)}</h1><p class="dek">${l.cmpDek}</p>
  <div class="cols"><section><div class="actions" style="border-top:1px solid var(--ink)"><label>${l.ind} <select data-cmp="id">${S.data.cat.indicators.map(i=>`<option value="${i.id}" ${i.id===c.id?"selected":""}>${esc(name(i.id))}</option>`).join("")}</select></label></div>
   <div class="actions"><b>A</b>${month("a",0,l.from)}${month("a",1,l.to)}</div><div class="actions"><b>B</b>${month("b",0,l.from)}${month("b",1,l.to)}</div>
   <p class="panel-t">${esc(name(c.id))}, ${esc(u)} · ${l.monthN}</p><div class="readout" data-readout="cmp" aria-live="polite">${l.arrows}</div>
   <div data-sync="cmp">${chartBox("cmp",{sync:"cmp",x,xfmt:i=>`${S.lang==="es"?"mes":"month"} ${i}`,series:[{v:pad(A),color:"--s1",label:yr(c.a),dec:d,dash:"6 3"},{v:pad(B),color:"--s0",label:yr(c.b),w:2.4,dec:d}]})}</div>${srcLine([c.id])}</section>
  <aside class="margin">${[[l.mean,0],[l.sd,1]].map(([t,k])=>note(t,`<table><tr><td>A</td><td>${fmt(sa[k],d)}</td></tr><tr><td>B</td><td>${fmt(sb[k],d)}</td></tr><tr><td><b>${l.diff}</b></td><td><b>${sa[k]==null||sb[k]==null?l.nd:fmt(sb[k]-sa[k],d)}</b></td></tr></table>`)).join("")}</aside></div>
  <h2>${l.corrH}</h2><p class="dek">${l.corrDek}</p><fieldset><legend>${l.pick}</legend><div class="actions">${S.data.cat.indicators.map(i=>`<label class="opt"><input type="checkbox" data-corr="${i.id}" ${ids.includes(i.id)?"checked":""}><span>${esc(name(i.id))}</span></label>`).join("")}</div></fieldset>
  <div class="cols"><section>${ids.length<2?msg(l.noSel):`<div class="scroll"><table class="matrix"><thead><tr><td></td>${ids.slice(0,-1).map(i=>`<th scope="col">${esc(name(i)).replace("Reservas internacionales netas","RIN")}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>`}${srcLine(ids)}</section>
  <aside class="margin">${note(l.reading,`<p class="read">${esc(read)}</p>`)}<p class="warn">${l.causal}</p></aside></div>`;
}
function vData(){
  const l=L(),q=query(),M=S.data.months,ids=S.data.cat.indicators.map(i=>i.id),from=S.dFrom||M.at(-24),to=S.dTo||M.at(-1);
  const vals=ids.map(i=>values(i));let rows=M.map((m,i)=>[m,...vals.map(v=>v[i])]).filter(r=>r[0]>=from&&r[0]<=to);
  const{k,d}=S.sort;rows.sort((a,b)=>a[k]==null?1:b[k]==null?-1:(a[k]>b[k]?1:a[k]<b[k]?-1:0)*d);
  const th=(t,i)=>`<th scope="col" aria-sort="${S.sort.k===i?(S.sort.d>0?"ascending":"descending"):"none"}"><button class="lk" data-sort="${i}" style="font:inherit;text-transform:inherit">${esc(t)}${S.sort.k===i?(S.sort.d>0?" ↑":" ↓"):""}</button></th>`;
  return `<h1>${l.dataH}</h1><div class="actions" style="border-top:1px solid var(--ink)"><label>${l.from} <input type="month" data-d="dFrom" value="${from}"></label><label>${l.to} <input type="month" data-d="dTo" value="${to}"></label><button class="lk" data-act="csvall">${l.csv}</button><span class="src" style="border:0">${l.sortHint}</span></div>
  ${rows.length?`<div class="scroll" tabindex="0" style="max-height:560px;overflow:auto"><table><thead><tr>${[l.date,...ids.map(name)].map((t,i)=>th(t.replace("Reservas internacionales netas","RIN"),i)).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((v,i)=>i===0?`<td>${mon(v)}</td>`:v==null?`<td class="na">${l.nd}</td>`:`<td>${fmt(v,dec(ids[i-1]))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:msg(l.noRange)}
  ${srcLine(ids)}<h2>${l.dict}</h2><div class="scroll"><table><thead><tr>${l.dh.map(t=>`<th scope="col">${t}</th>`).join("")}</tr></thead><tbody>${S.data.cat.indicators.map(i=>`<tr><td>${esc(i.name)}</td><td>${esc(i.unit)}</td><td>${l.monthly}</td><td>${esc(i.bcrp_code)}</td><td>${mon(i.first)}</td><td>${mon(i.last)}</td><td class="wrapc">${esc(tx(i.aggregation))}${i.conversion?" "+esc(tx(i.conversion)):""}</td></tr>`).join("")}</tbody></table></div>`;
}
const links=()=>{const a=[["GitHub",LINKS.github],["LinkedIn",LINKS.linkedin],["CV",LINKS.cv]].filter(x=>x[1]);return a.length?`<p>${a.map(([t,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${t}</a>`).join(" · ")}</p>`:""};
const flow=es=>`<ol class="flow">${(es?[["API BCRPData","Series públicas del Banco Central."],["Script en Python","Descarga, convierte fechas, revisa la calidad y calcula las frases."],["JSON estático","Catálogo, series y frases calculadas."],["Navegador","Lee los archivos y dibuja en SVG."]]:[["BCRPData API","Public series from the Central Bank."],["Python script","Downloads, parses dates, runs quality checks and computes the sentences."],["Static JSON","Catalogue, series and computed sentences."],["Browser","Reads the files and draws SVG."]]).map(([a,b])=>`<li><b>${a}</b><br>${b}</li>`).join("")}</ol>`;
function qualityTable(es){const ind=S.data.cat.indicators;
  const h=es?["Serie","Puntos","Sin dato","Fuera de rango","Fechas duplicadas"]:["Series","Points","No data","Out of range","Duplicate dates"];
  return `<div class="scroll"><table><thead><tr>${h.map(t=>`<th scope="col">${t}</th>`).join("")}</tr></thead><tbody>${ind.map(i=>`<tr><td>${esc(name(i.id))}</td><td>${i.quality.points}</td><td>${i.quality.no_data}</td><td>${i.quality.out_of_range.length}</td><td>${i.quality.duplicates}</td></tr>`).join("")}</tbody></table></div>`}
function vHow(){const es=S.lang==="es";return `<h1>${es?"Un script, unos archivos y un navegador":"One script, a few files and a browser"}</h1>
 <p class="dek">${es?"No hay servidor ni base de datos: los números se calculan antes de publicar.":"No server and no database: figures are prepared before publishing."}</p>${flow(es)}
 <div class="cols"><section class="prose"><h2>${es?"Control de calidad":"Quality"}</h2><p><code>${es?"pruebas automáticas (pytest)":"automated tests (pytest)"}</code> · <code>${es?"flujo de CI definido (GitHub Actions)":"CI workflow defined (GitHub Actions)"}</code> · <code>${es?"análisis estático (ruff, bandit)":"static analysis (ruff, bandit)"}</code></p>
 <p>${es?"Cada descarga se revisa antes de escribir: el título de la serie debe coincidir con el esperado, las fechas duplicadas se cuentan, los valores fuera de un rango plausible se descartan y los meses sin dato quedan vacíos, sin interpolar. Resultado de la última descarga:":"Each download is checked before writing: the series title must match the expected one, duplicate dates are counted, values outside a plausible range are dropped and months without data stay empty, never interpolated. Result of the latest download:"}</p>${qualityTable(es)}${srcLine(S.data.cat.indicators.map(i=>i.id))}
 <h2>Stack</h2><p>${es?"Python (solo biblioteca estándar), JSON estático, JavaScript sin librerías de gráficos, GitHub Actions.":"Python (standard library only), static JSON, JavaScript with no chart libraries, GitHub Actions."}</p></section>
 <aside class="margin">${note(es?"Autor":"Author",`<p><b>Miguel Andrés Baldeón Mora</b><br>Junior Developer (Data &amp; Automation)<br>${es?"Perú · disponible para trabajo remoto":"Peru · available for remote work"}</p>${links()}`)}</aside></div>`}
function bestPair(){const ids=S.data.cat.indicators.map(i=>i.id),ch=ids.map(i=>values(i,"yoy"));let b=null;
  for(let r=1;r<ids.length;r++)for(let k=0;k<r;k++){const[v,n]=pearson(ch[r],ch[k]);if(v!=null&&n>=24&&(!b||Math.abs(v)>Math.abs(b[2])))b=[ids[k],ids[r],v,n]}return b}
function learned(es){
  const {cat,ins}=S.data,head=ins.find(i=>i.headline)||ins[0],ind=cat.indicators,out=[];
  if(head){const pk=head.notes?.[0];out.push(es?`La inflación mensual no se lee sola: el BCRP publica la variación de cada mes y la cifra que se cita es la de doce meses, que hay que componer. Con estos datos: ${tx(head.text)}.${pk?` ${tx(pk.text)} (${mon(pk.date)}).`:""}`:`Monthly inflation cannot be read alone: the BCRP publishes each month's change and the figure people quote is the twelve-month one, which has to be compounded. With these data: ${tx(head.text)}.${pk?` ${tx(pk.text)} (${mon(pk.date)}).`:""}`)}
  const cu=ind.find(i=>i.conversion),tcn=ind.find(i=>i.id==="tc");
  if(cu)out.push(es?`${name(cu.id)} llega en centavos de dólar por libra y se divide entre 100; sin esa conversión el control de rango habría descartado todos los valores. ${tcn?`El ${name(tcn.id).toLowerCase()} es el promedio del mes, no el cierre, así que no coincide con la cotización de un día concreto.`:""}`:`${name(cu.id)} arrives in US cents per pound and is divided by 100; without that conversion the range check would have dropped every value. ${tcn?`The ${name(tcn.id).toLowerCase()} is the monthly average, not the close, so it does not match a given day's quote.`:""}`);
  const lastM=ind.map(i=>i.last).sort().at(-1),late=ind.filter(i=>i.last<lastM);
  if(late.length)out.push(es?`${late.map(i=>name(i.id)).join(", ")} termina${late.length>1?"n":""} en ${mon(late[0].last)} y las demás en ${mon(lastM)}. No relleno el mes que falta.`:`${late.map(i=>name(i.id)).join(", ")} end${late.length>1?"":"s"} in ${mon(late[0].last)} and the others in ${mon(lastM)}. I do not fill the missing month.`);
  const tot=k=>ind.reduce((a,i)=>a+(Array.isArray(i.quality[k])?i.quality[k].length:i.quality[k]),0),pts=tot("points"),nd=tot("no_data"),oor=tot("out_of_range"),dup=tot("duplicates");
  out.push(es?(nd+oor+dup===0?`En los ${pts} puntos de la última descarga no hubo meses sin dato, valores fuera de rango ni fechas duplicadas desde ${mon(cat.start)}. El estado «s. d.» está resuelto en la interfaz, pero con estas series hoy no aparece.`:`En los ${pts} puntos de la última descarga hubo ${nd} meses sin dato, ${oor} valores fuera de rango y ${dup} fechas duplicadas; los vacíos se muestran como «s. d.».`)
    :(nd+oor+dup===0?`Across the ${pts} points of the latest download there were no months without data, out-of-range values or duplicate dates since ${mon(cat.start)}. The “n/a” state is handled in the interface but does not show up with these series today.`:`Across the ${pts} points of the latest download there were ${nd} months without data, ${oor} out-of-range values and ${dup} duplicate dates; gaps are shown as “n/a”.`));
  const bp=bestPair();
  if(bp)out.push(es?`El par con la relación más marcada en variación anual es ${name(bp[0])} y ${name(bp[1])} (r = ${fmt(bp[2],2)} sobre ${bp[3]} meses). Describe cómo se movieron, no por qué.`:`The pair with the most marked relationship in annual change is ${name(bp[0])} and ${name(bp[1])} (r = ${fmt(bp[2],2)} over ${bp[3]} months). It describes how they moved, not why.`);
  return out}
function vCase(){const es=S.lang==="es",y=values("ipc_var","yoy"),M=S.data.months,s=y.findIndex(v=>v!=null);
 const P=es?[["El problema","Las series del BCRP son públicas, pero llegan sueltas: cada una con su unidad, su código y su manera de escribir las fechas. Para responder algo tan simple como si el cobre y el tipo de cambio se movieron juntos hay que descargar, limpiar y graficar a mano."],["Qué hace","Termómetro Perú reúne seis series mensuales. Resume el último dato, deja explorar hasta tres a la vez, compara dos periodos y muestra qué pares se movieron juntos. Todo se puede descargar en CSV."],["Cómo funciona","Un script en Python pide las series a BCRPData, comprueba que cada código siga siendo la serie esperada, marca los meses sin dato y escribe archivos JSON. La página solo los lee. Los gráficos son SVG escrito a mano, porque quería controlar dónde va cada etiqueta."],["Qué aprendí de los datos",learned(true)],["Límites","Son seis series mensuales, no un retrato de la economía. No hay pronósticos. La correlación se calcula sobre variaciones anuales, que comparten meses entre sí y pueden hacer ver relaciones más firmes de lo que son. Los datos se actualizan cuando corre el script, no en vivo, y no verifiqué las cifras contra otra fuente distinta de BCRPData."]]
 :[["The problem","BCRP series are public, but they arrive one by one, each with its own unit, code and date format. Answering something as simple as whether copper and the exchange rate moved together means downloading, cleaning and charting by hand."],["What it does","Termómetro Perú gathers six monthly series. It summarises the latest figure, lets you explore up to three at once, compares two periods and shows which pairs moved together. Everything can be downloaded as CSV."],["How it works","A Python script requests the series from BCRPData, checks that each code is still the expected series, marks months without data and writes JSON files. The page only reads them. Charts are hand-written SVG, because I wanted to decide where every label goes."],["What the data taught me",learned(false)],["Limits","Six monthly series are not a portrait of an economy. There are no forecasts. Correlation uses annual changes, which share months with each other and can make relationships look firmer than they are. Data updates when the script runs, not live, and I did not check the figures against any source other than BCRPData."]];
 const sec=([h,p])=>`<h2>${h}</h2>${(Array.isArray(p)?p:[p]).map(t=>`<p>${esc(t)}</p>`).join("")}`;
 return `<h1>${es?"Seis series del Banco Central, legibles en una tarde":"Six Central Bank series, readable in one afternoon"}</h1><div class="prose">${P.slice(0,3).map(sec).join("")}</div>${flow(es)}
 <p class="panel-t">${L().ipcT}</p><div data-sync="cs">${chartBox("cs",{sync:"cs",h:230,x:M.slice(s),band:[1,3],series:[{v:y.slice(s),color:"--s0",w:2.2,label:"IPC 12m"}]})}</div>${srcLine(["ipc_var"])}
 <div class="prose">${P.slice(3).map(sec).join("")}${links()?`<h2>${es?"Enlaces":"Links"}</h2>${links()}`:""}</div>`}

const ROUTES=[["#/",vSummary],["#/explorar",vExplore],["#/comparar",vCompare],["#/datos",vData],["#/hecho",vHow],["#/caso",vCase]];
function render(){
  const l=L(),path=(location.hash||"#/").split("?")[0],i=Math.max(0,ROUTES.findIndex(r=>r[0]===path));
  document.documentElement.lang=S.lang;document.title=S.lang==="es"?"Termómetro Perú · La economía peruana con datos del BCRP":"Termómetro Perú · Peru's economy with BCRP data";charts.clear();
  const f=document.activeElement,key=f&&root.contains(f)?[...f.attributes].filter(a=>a.name.startsWith("data-")&&a.name!=="data-at").map(a=>`[${a.name}="${CSS.escape(a.value)}"]`).join(""):"";
  const body=S.error?`<h1>${l.err[0]}</h1>`+msg(["",l.err[1]],`<p><button class="lk" data-act="retry">${l.retry}</button></p>`)
   :!S.data?`<div aria-busy="true" aria-label="${l.loading}"><div class="sk" style="height:44px;width:62%;margin-top:34px"></div><div class="sk" style="width:46%"></div>${'<div class="sk" style="height:30px"></div>'.repeat(6)}<div class="sk" style="height:300px;margin-top:30px"></div><p class="src">${l.loading}…</p></div>`
   :staleWarn()+ROUTES[i][1]();
  root.innerHTML=`<div class="tp" data-theme="${S.theme}"><div class="wrap">
  <header><div class="mast"><a class="brand" href="#/">Termómetro Perú</a><nav class="nav" aria-label="Principal">${l.nav.map((t,k)=>`<a href="${ROUTES[k][0]}" ${k===i?'aria-current="page"':""}>${t}</a>`).join("")}</nav>
  <div class="tools"><button class="lk" data-act="lang" aria-label="${S.lang==="es"?"Switch to English":"Cambiar a español"}">${S.lang==="es"?"<b>ES</b> / EN":"ES / <b>EN</b>"}</button><button class="lk" data-act="theme">${l.theme[S.theme==="light"?0:1]}</button></div></div>
  <div class="dateline"><span>${S.data?`${l.upd} ${S.data.cat.updated} · ${l.src}: ${S.data.cat.source}`:"BCRPData"}</span></div></header>
  <main>${body}</main><footer class="foot">${l.honest}<br>${l.footer}</footer></div></div>`;
  root.querySelectorAll(".chart").forEach(draw);
  if(key)root.querySelector(key)?.focus();
}
function csv(ids,x,cols){const text=["fecha,"+ids.join(","),...x.map((m,i)=>[m,...cols.map(c=>c[i]??"")].join(","))].join("\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"text/csv"}));a.download="termometro-peru.csv";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)}
root.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const d=b.dataset;
    if(d.act==="lang"){S.lang=S.lang==="es"?"en":"es";store.set("tp-lang",S.lang);render()}
  if(d.act==="theme"){S.theme=S.theme==="light"?"dark":"light";store.set("tp-theme",S.theme);render()}
  if(d.act==="retry")load();
  if(d.from)go({from:d.from,to:S.data.months.at(-1)});
  if(d.act==="reset"){S.q="";history.replaceState(null,"","#/explorar");S.copied=false;render()}
  if(d.act==="link")navigator.clipboard?.writeText(location.href).then(()=>{S.copied=true;render()});
  if(d.act==="csv"){const q=query(),s=slice(q);csv(q.ids,s.x,s.cols)}
  if(d.act==="csvall"){const ids=S.data.cat.indicators.map(i=>i.id);csv(ids,S.data.months,ids.map(i=>values(i)))}
  if(d.sort!=null){const k=+d.sort;S.sort={k,d:S.sort.k===k?-S.sort.d:1};render()}
});
root.addEventListener("change",e=>{
  const t=e.target,d=t.dataset;
  if(d.ind){const q=query();go({ids:t.checked?[...q.ids,d.ind].slice(0,3):q.ids.filter(i=>i!==d.ind)})}
  if(d.t)go({t:d.t});
  if(d.base!=null&&t.value)go({base:t.value});
  if(d.brush){const M=S.data.months,q=query();let f=d.brush==="from"?M[+t.value]:q.from,to=d.brush==="to"?M[+t.value]:q.to;if(f>to)[f,to]=[to,f];go({from:f,to})}
  if(d.cmp&&t.value){if(d.cmp==="id")S.cmp.id=t.value;else S.cmp[d.cmp[0]][+d.cmp[1]]=t.value;render()}
  if(d.corr){const all=S.data.cat.indicators.map(i=>i.id),set=new Set(S.corr||all);t.checked?set.add(d.corr):set.delete(d.corr);S.corr=all.filter(i=>set.has(i));render()}
  if(d.d&&t.value){S[d.d]=t.value;render()}
});
root.addEventListener("input",e=>{if(e.target.dataset.q!=null){S.q=e.target.value;const p=e.target.selectionStart;render();const n=root.querySelector("[data-q]");n.focus();n.setSelectionRange(p,p)}});
function pointer(e){const el=e.target.closest?.(".chart");if(!el||!el._g)return;const{Lm,R,W,n}=el._g,x=e.clientX-el.getBoundingClientRect().left;cross(el,Math.round((x-Lm)/(W-Lm-R)*(n-1)))}
root.addEventListener("pointermove",pointer);root.addEventListener("pointerdown",pointer);
root.addEventListener("keydown",e=>{const el=e.target.closest?.(".chart");if(!el||!el._g)return;const at=el.dataset.at==null?el._g.n-1:+el.dataset.at,s=e.shiftKey?12:1;
  const to={ArrowLeft:at-s,ArrowRight:at+s,Home:0,End:el._g.n-1}[e.key];if(to!=null){e.preventDefault();cross(el,to)}});
addEventListener("hashchange",()=>{S.copied=false;render();scrollTo(0,0)});
let rw=0;new ResizeObserver(()=>{if(root.clientWidth!==rw){rw=root.clientWidth;root.querySelectorAll(".chart").forEach(draw)}}).observe(root);
load();
