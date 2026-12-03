{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const stage=$('#stage'), credit=$('#credit'), tip=$('#tip');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=(x,d=1)=>x==null?'—':x.toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
const I='img/';
const scenes={}; let SH={},HERO={},FR={},EP=[],CA=[];
const RS=['dec','line1','line2','line3','line4','grid','trip','duo','bars','sq','france','epci','carreaux','quad','strip','tl','pair'];
function mk(id,html,cls=''){const d=document.createElement('div');d.className='scene '+cls+(RS.includes(id)?' R':'');d.id='sc-'+id;d.innerHTML=html;stage.appendChild(d);return d}
function svgL(w,h,layers,extra=''){return `<svg class="fill" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">${layers}${extra}</svg>`}
const P=(arr,cls)=>(arr||[]).map(d=>`<path class="${cls}" d="${d}"/>`).join('');

function build(){
  mk('blank','');
  // héros : champ devenu lotissement
  const h=$('#sc-hero')||mk('hero',`<img class="fill y11" src="${I}hero_2011.jpg" alt=""><img class="fill y24" src="${I}hero_2024.jpg" alt="">`+
    svgL(1600,1000,`<g class="gl">${P(HERO.lot,'b')}</g><g class="gp">${P(HERO.parc,'pd')}</g>`)+`<div class="yr"></div>`);
  // grille de vignettes
  const tiles=[...Array(16).keys()].map(i=>{const k='g'+String(i).padStart(2,'0'),s=SH[k];
    return `<div class="tile" data-i="${i}"><img src="${I}${k}.jpg" alt="" loading="lazy"><svg viewBox="0 0 ${s.w} ${s.h}" preserveAspectRatio="xMidYMid slice">${P(s.L.b,'b')}${P(s.L.b,'hz')}</svg></div>`}).join('');
  mk('grid',`<div class="grid" style="--c:4">${tiles}</div>`);
  // triptyque
  const T=(k,img,cap,cls='b')=>{const s=SH[k];return `<figure><div class="tile lit"><img src="${I}${img}.jpg" alt=""><svg viewBox="0 0 ${s.w} ${s.h}" preserveAspectRatio="xMidYMid slice">${P(s.L.b,cls)}</svg></div><figcaption>${cap}</figcaption></figure>`};
  mk('trip',`<div class="trip">${T('hangar','hangar','Hangar agricole sur une prairie')}${T('parc','parc','Terrain rendu à l’herbe','pd')}${T('jardin','jardin','Jardin arboré','pd')}</div>`);
  const ch=SH.chantier; mk('chantier',`<img class="fill" src="${I}chantier.jpg" alt="">`+svgL(ch.w,ch.h,P(ch.L.b,'b')));
  mk('duo',`<div class="duo"><figure><img src="${I}toulouse.jpg" alt=""><figcaption>Toulouse</figcaption></figure><figure><img src="${I}metz.jpg" alt=""><figcaption>Metz</figcaption></figure></div>`);
  const C=(img,k,t,v,m)=>`<div class="card" style="background-image:linear-gradient(rgba(10,15,107,.86),rgba(10,15,107,.86)),url(${I}${img}.jpg);background-size:cover"><span class="k">${k}</span><h3>${t}</h3><span class="m">${m}</span><span class="v">${v}</span></div>`;
  mk('dec',`<div class="dec">${C('toulouse','Cour administrative d\u2019appel de Bordeaux · 15 février 2022','Plan local d\u2019urbanisme intercommunal de Toulouse Métropole','Annulation confirmée','Consommation passée surestimée ou mal expliquée')}${C('metz','Tribunal administratif de Strasbourg · 24 juillet 2025','Plan local d\u2019urbanisme intercommunal de Metz Métropole','Annulation · appel en cours','Écart non justifié entre deux sources')}</div>`);
  mk('zoom3',`<img class="fill" src="${I}zoom3.jpg" alt="">`);
  mk('zoom',`<img class="fill z" src="${I}zoom2.jpg" alt=""><img class="fill z" src="${I}zoom3.jpg" alt=""><img class="fill z" src="${I}hero_2024.jpg" alt="">`);
  // Créteil
  const c=SH.creteil;
  mk('creteil',`<img class="fill cg" src="${I}creteil.jpg" alt=""><img class="fill cc" src="${I}creteil_c.jpg" alt="" style="opacity:0">`+
    svgL(c.w,c.h,`<defs><clipPath id="clh">${P(c.L.herbe,'')}</clipPath></defs><image class="pj" href="${I}creteil_c.jpg" width="${c.w}" height="${c.h}" clip-path="url(#clh)" style="opacity:0;transition:opacity .8s"/>`+
      `<g class="li l1">${P(c.L.imp,'b')}</g><g class="li l2" style="--f:#fff">${(c.L.lig||[]).map(d=>`<path d="${d}" style="fill:rgba(255,255,255,.55);stroke:#fff;stroke-width:1.5;vector-effect:non-scaling-stroke"/>`).join('')}</g>`+
      `<g class="li l3">${(c.L.herbe||[]).map(d=>`<path d="${d}" class="pd"/>`).join('')}</g><g class="li la">${(c.L.all||[]).map(d=>`<path d="${d}" style="fill:none;stroke:#fff;stroke-width:1.2;vector-effect:non-scaling-stroke"/>`).join('')}</g>`)+
    `<div class="legend lg"><em style="background:#3B4BFF"></em>sols imperméables<em style="background:#fff"></em>arbres<em style="border:2px dashed #fff"></em>pelouses</div>`);
  mk('quad',`<div class="grid" style="--c:2">${['Que montre-t-elle ?','Avec quelle finesse ?','À quelle date ?','À quel prix ?'].map((t,i)=>`<div class="tile lit q${i}"><img src="${I}${i==2?'hero_2018':'creteil'}.jpg" alt=""><svg viewBox="0 0 ${c.w} ${c.h}" preserveAspectRatio="xMidYMid slice">${i==0?P(c.L.imp,'b'):i==1?(c.L.all||[]).map(d=>`<path d="${d}" style="fill:none;stroke:#fff;stroke-width:1.5;vector-effect:non-scaling-stroke"/>`).join(''):''}</svg><span class="cap" style="left:8px;bottom:8px">${t}</span>${i==2?'<span class="yr">2018</span>':''}</div>`).join('')}</div>`);
  // France
  const fr=FR.d.map(([k,d,y2,y1])=>`<path data-k="${k}" data-y="${y2}" d="${d}"/>`).join('');
  mk('france',`<svg class="fill fr" viewBox="-20 -20 ${FR.w+40} ${FR.h+340}" preserveAspectRatio="xMidYMid meet"><defs><clipPath id="frc">${FR.d.map(x=>`<path d="${x[1]}"/>`).join('')}</clipPath></defs>
    <g class="two">${[[0,.053,'5,3 %'],[FR.w*.52,.093,'9,3 %']].map(([ox,p,t])=>{const n=Math.round(FR.pts.length*p);return `<g transform="translate(${ox} 180) scale(.48)">${FR.pts.map((q,i)=>`<circle cx="${q[0]}" cy="${q[1]}" r="${FR.r}" fill="${i<n?'#3B4BFF':'#2a3190'}"/>`).join('')}<text x="${FR.w/2}" y="${FR.h+70}" text-anchor="middle" fill="#fff" font-size="60">${t}</text></g>`}).join('')}</g>
    <g class="map" stroke="#0A0F6B" stroke-width="1.2">${fr}</g></svg><div class="legend lgf"></div>`);
  // barres
  mk('bars',`<img class="fill" src="${I}idf.jpg" alt="" style="opacity:.25"><div class="bars"><div class="bar oc"><strong></strong><i></i><span>Vue du ciel<br>(carte de l’IGN)</span></div><div class="bar ff"><strong></strong><i></i><span>Données<br>fiscales</span></div></div><div class="legend">hectares par an</div>`);
  // intercommunalités
  mk('epci',`<svg class="fill ep" preserveAspectRatio="xMidYMid meet"></svg><div class="legend lge"></div><div class="ctrl" hidden><button data-m="ff" aria-pressed="true">Données fiscales</button><button data-m="ocs" aria-pressed="false">Carte IGN, brute</button><button data-m="net" aria-pressed="false">Carte IGN, nette</button></div>`);
  drawEpci();
  // carreaux du Nord
  mk('carreaux',`<svg class="fill" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid meet">${carreaux()}</svg>`);
  // signature 3
  const s3=SH.sig3;
  mk('sig3',`<img class="fill a" src="${I}sig3_2021.jpg" alt=""><img class="fill bimg" src="${I}sig3.jpg" alt="" style="opacity:0">`+svgL(s3.w,s3.h,`<g class="hzg" style="opacity:0;transition:opacity .8s">${P(s3.L.b,'hz')}</g><g class="cl" style="opacity:0;transition:opacity .8s">${(s3.L.b||[]).map(d=>`<path d="${d}" style="fill:none;stroke:#fff;stroke-width:2;vector-effect:non-scaling-stroke"/>`).join('')}</g>`)+`<div class="yr"></div>`);
  mk('sq','<div class="sq"></div><div class="legend lgs"></div>');
  mk('strip',`<div class="grid" style="--c:5">${['2011','2014','2018','2021','2024'].map(y=>`<div class="tile lit"><img src="${I}hero_${y}.jpg" alt=""><span class="cap" style="left:6px;top:6px">${y}</span></div>`).join('')}</div>`);
  mk('pair',`<div class="duo"><figure><img src="${I}chantier.jpg" alt=""><svg class="fill" viewBox="0 0 ${ch.w} ${ch.h}" preserveAspectRatio="xMidYMid slice">${P(ch.L.b,'b')}</svg><figcaption>Un chantier : compté vu du ciel</figcaption></figure><figure><img src="${I}hero_2024.jpg" alt=""><svg class="fill" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">${P(HERO.parc,'pd')}</svg><figcaption>Un lotissement : la parcelle entière</figcaption></figure></div>`);
  mk('tl',`<svg class="fill" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid meet"><line x1="170" y1="300" x2="830" y2="300" stroke="#fff" stroke-width="2"/>${[[170,'2021','La loi fixe le cap'],[500,'2031','Deux fois moins de terres prises'],[830,'2050','Zéro artificialisation nette']].map(([x,y,t])=>`<circle cx="${x}" cy="300" r="12" fill="#3B4BFF" stroke="#fff" stroke-width="3"/><text x="${x}" y="262" text-anchor="middle" fill="#fff" font-size="30">${y}</text><text x="${x}" y="350" text-anchor="middle" fill="#B9BFE6" font-size="17">${t}</text>`).join('')}</svg>`);
  lines();
}

function drawEpci(){
  const s=$('#sc-epci svg'); const n=EP.length, c=44, r=Math.ceil(n/c), g=16;
  s.setAttribute('viewBox',`-40 -30 ${c*g+80} ${r*g+60}`);
  s.innerHTML=EP.map((e,i)=>`<rect x="${(i%c)*g}" y="${Math.floor(i/c)*g}" width="${g-3}" height="${g-3}" data-i="${i}"/>`).join('');
  s.addEventListener('pointermove',ev=>{const t=ev.target.closest('rect');if(!t){tip.style.display='none';return}
    const e=EP[+t.dataset.i]; tip.style.display='block';
    tip.innerHTML=`<b>${esc(e[1])}</b><br>Vue du ciel : ${fmt(e[4])} ha/an<br>Données fiscales : ${fmt(e[5])} ha/an`;
    const R=stage.getBoundingClientRect(); tip.style.left=Math.min(ev.clientX-R.left+12,R.width-250)+'px'; tip.style.top=(ev.clientY-R.top+12)+'px'});
  s.addEventListener('pointerleave',()=>tip.style.display='none');
  $$('#sc-epci .ctrl button').forEach(b=>b.addEventListener('click',()=>{$$('#sc-epci .ctrl button').forEach(x=>x.setAttribute('aria-pressed',x===b));paintEpci(b.dataset.m)}));
}
function paintEpci(m){
  const rs=$$('#sc-epci rect'), L=$('#sc-epci .lge');
  rs.forEach((r,i)=>{const e=EP[i];let f='#2a3190';
    if(m==='ratio'){ if(e[4]>=2&&e[5]>=2){const q=Math.log2(e[4]/e[5]);f=q>.58?'#3B4BFF':q>0?'#7c86ff':q>-.58?'#c9cdf5':'#ffffff'} else f='#151a6e'}
    else if(m==='gray') f='#3a418f';
    else if(m==='ff'||m==='ocs'||m==='net'){const k={ff:6,ocs:7,net:8}[m]; f=e[k]==null?'#151a6e':e[k]?'#3B4BFF':'#3a418f'}
    else if(m==='flip'){ f=e[6]==null?'#151a6e':(e[6]!==e[7])?'#ffffff':'#1d2380'}
    else if(m==='mix'){ f=e[6]==null?'#151a6e':e[6]&&e[7]?'#3B4BFF':e[6]||e[7]?'#ffffff':'#2a3190'}
    r.setAttribute('fill',f)});
  L.innerHTML={ratio:'Vue du ciel, par rapport aux données fiscales :<em style="background:#fff"></em>moins des 2/3<em style="background:#c9cdf5"></em>un peu moins<em style="background:#7c86ff"></em>un peu plus<em style="background:#3B4BFF"></em>plus de 1,5 fois',
    gray:'Chaque carré : une intercommunalité',ff:'<em style="background:#3B4BFF"></em>tient l’objectif',ocs:'<em style="background:#3B4BFF"></em>tient l’objectif',net:'<em style="background:#3B4BFF"></em>tient l’objectif',
    flip:'<em style="background:#fff"></em>le verdict change selon l’outil',mix:''}[m]||'';
}
function carreaux(){
  const xs=CA.map(c=>c[0]),ys=CA.map(c=>c[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const W=x1-x0+1,H=y1-y0+1,s=Math.min(440/W,470/H);
  const one=(ox,k,col)=>CA.map(c=>{const v=c[k];if(v<=0)return'';const o=Math.min(1,.15+v/4);return `<rect x="${ox+(c[0]-x0)*s}" y="${40+(y1-c[1])*s}" width="${s}" height="${s}" fill="${col}" fill-opacity="${o.toFixed(2)}"/>`}).join('');
  return `<text x="250" y="24" text-anchor="middle" fill="#fff" font-size="18">Vue du ciel</text><text x="750" y="24" text-anchor="middle" fill="#fff" font-size="18">Données fiscales</text>${one(30,2,'#3B4BFF')}${one(530,3,'#ffffff')}<text x="500" y="548" text-anchor="middle" fill="#B9BFE6" font-size="15">Nord, carrés de 1 km, 2021-2025</text>`;
}
function lines(){
  const T=(x,y,t,c='#fff',fs=14,anc='start')=>`<text x="${x}" y="${y}" font-size="${fs}" text-anchor="${anc}" style="fill:${c}">${esc(t)}</text>`;
  const st=(x,y,t,sub,pg)=>`<circle class="st" cx="${x}" cy="${y}" r="10"/>${T(x+22,y+5,t)}${sub?T(x+22,y+24,sub,pg?'#FF5A36':'#B9BFE6',12.5):''}`;
  const arr=(x,y,t,c='#fff')=>`<rect x="${x-10}" y="${y-22}" width="${t.length*8.6+22}" height="34" fill="#0A0F6B" stroke="${c}" stroke-width="2"/>${T(x+1,y,t,c,14)}`;
  const tr=(d,c,L=900,extra='')=>`<path class="tr" style="--L:${L};stroke:${c}${extra}" d="${d}"/>`;
  const L=(id,body)=>mk(id,`<svg class="fill" viewBox="0 0 720 640" preserveAspectRatio="xMidYMid meet">${body}</svg>`,'line draw');
  L('line1',tr('M220 70 Q220 110 60 120 V560','#3B4BFF')+tr('M220 70 Q220 110 380 120 V560','#fff')+`<circle class="st" cx="220" cy="62" r="12"/>`+T(250,40,'Mesurer la consommation, 2021-2031','#B9BFE6',13)+
    T(82,150,'Petite commune rurale','#B9BFE6',13)+st(60,200,'Données fiscales','préremplies par un outil en ligne')+st(60,290,'Les élus vérifient','sur le terrain')+st(60,380,'La DDT aide','35 % des communes : moins de','1')+T(82,422,'2 500 m² consommés en 3 ans','#FF5A36',12.5)+arr(50,590,'Rapport débattu')+
    T(402,150,'Avec carte régionale','#B9BFE6',13)+st(380,200,'Reprend la carte régionale','')+st(380,290,'Complète avec','les données fiscales')+T(402,333,'deux cartes : confusion, coût','#FF5A36',12.5)+st(380,400,'Justifie chaque écart','à Metz, un plan annulé',1)+arr(370,590,'Document cohérent'));
  L('line2',tr('M120 40 V150','#7c86a8',200)+tr('M120 150 V560','#3B4BFF')+T(146,70,'Jusqu’en 2031 : données fiscales','#B9BFE6',13)+`<line x1="90" y1="150" x2="150" y2="150" stroke="#fff" stroke-width="3"/>`+T(160,155,'2031 : la règle change','#fff',15)+
    st(120,240,'Une carte du sol et de son usage','')+st(120,340,'Applique les corrections','sinon : 2 377 au lieu de 1 216 ha/an',1)+st(120,440,'Raccorde les deux sources','sinon : 17 % des verdicts changent',1)+arr(110,590,'Chiffre fiable et recalculable'));
  L('line3',tr('M240 40 V170','#fff',200)+tr('M240 190 Q240 230 90 240 V560','#3B4BFF')+tr('M240 190 Q240 230 420 240 V560','#fff')+T(262,45,'La carte ne correspond pas au terrain','#B9BFE6',13)+
    st(240,100,'Photo trop ancienne ?','Objet trop petit ?')+`<rect x="228" y="168" width="24" height="24" transform="rotate(45 240 180)" fill="#0A0F6B" stroke="#fff" stroke-width="3"/>`+T(268,185,'Une vraie erreur','#fff',13)+
    T(112,272,'Carte nationale','#B9BFE6',13)+st(90,320,'DDT, puis IGN','')+st(90,410,'Fenêtre d’environ','20 jours, non continue',1)+arr(80,590,'Suite incertaine','#FF5A36')+
    T(442,272,'Carte régionale','#B9BFE6',13)+st(420,320,'Module de correction','de la région')+arr(410,590,'La région corrige'));
  L('line4',tr('M360 50 Q360 90 70 110 V560','#3B4BFF')+tr('M360 50 V560','#fff')+tr('M360 50 Q360 90 610 110 V300','#7c86a8',400)+tr('M610 330 V560','#3B4BFF',300,';stroke-dasharray:2 16')+`<circle class="st" cx="360" cy="44" r="12"/>`+T(384,30,'Commune urbaine','#B9BFE6',13)+
    T(92,150,'Imperméabilisation','#B9BFE6',13)+st(70,230,'La carte suffit','')+arr(50,590,'Indicateur obtenu')+
    T(382,150,'Nature en ville','#B9BFE6',13)+st(360,230,'La carte','')+st(360,320,'+ relevés laser','arbres isolés trop',1)+T(382,363,'petits pour la carte','#FF5A36',12.5)+arr(340,590,'Végétation suivie')+
    T(596,128,'Îlots de chaleur','#B9BFE6',13,'end')+`<line x1="585" y1="315" x2="635" y2="315" stroke="#FF5A36" stroke-width="6"/>`+T(610,290,'la carte s’arrête','#FF5A36',12.5,'middle')+st(610,400,'Images','thermiques')+arr(560,590,'Îlots repérés'));
}
// ---- états
let cur=null, curV=null, ztimer=null;
function show(s,v,step){
  const el=$('#sc-'+s); if(!el)return;
  if(cur!==s){$$('.scene.on').forEach(x=>x.classList.remove('on'));el.classList.add('on');cur=s}
  if(curV===s+v)return; curV=s+v;
  const ctrl=$('#sc-epci .ctrl');
  if(s==='hero'){const y11=v==='11';$('.y11',el).style.opacity=y11?1:0;$('.y24',el).style.opacity=y11?0:1;
    $('.yr',el).textContent=y11?'2011':'2024';
    $('.gl',el).style.opacity=(v==='24b'||v==='emp'||v==='both')?1:0;$('.gp',el).style.opacity=(v==='parc'||v==='both')?1:0;}
  if(s==='grid'){const g=$('.grid',el);g.classList.toggle('dim',v==='one');$$('.tile',el).forEach((t,i)=>{t.classList.toggle('lit',v!=='one'||i===5);t.classList.toggle('h',v==='hatch'&&i%2===0)})}
  if(s==='zoom'){clearInterval(ztimer);const z=$$('.z',el);let k=0;z.forEach((im,i)=>im.style.opacity=i?0:1);ztimer=setInterval(()=>{k++;if(k>2){clearInterval(ztimer);return}z.forEach((im,i)=>im.style.opacity=i===k?1:0)},1500)}
  if(s==='creteil'){const sh=(c,o)=>$$(c,el).forEach(x=>x.style.opacity=o);
    sh('.li',0);$('.pj',el).style.opacity=0;$('.cg',el).style.opacity=1;$('.lg',el).style.display='none';el.querySelector('svg').style.transform='';el.querySelector('.cg').style.transform='';
    if(v==='layers'){$('.lg',el).style.display='';[['.l1',0],['.l2',700],['.l3',1400]].forEach(([c,t])=>setTimeout(()=>{if(curV===s+v)sh(c,1)},t))}
    if(v==='scan'){const a=$('.la',el);a.style.opacity=1;a.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:2200,easing:'ease-out',fill:'both'})}
    if(v==='proj'){$('.pj',el).style.opacity=1}
    if(v==='out'){sh('.la',1);['svg','.cg'].forEach(q=>{const x=el.querySelector(q);x.style.transition='transform 1.2s';x.style.transformOrigin='40% 45%';x.style.transform='scale(2.2)'})}}
  if(s==='france'){const sv=$('svg',el),two=$('.two',el),map=$('.map',el),lg=$('.lgf',el);two.style.display=v==='two'?'':'none';sv.setAttribute('viewBox',v==='two'?`-10 150 ${FR.w*1.02+20} ${FR.h*0.62}`:`-30 -30 ${FR.w+60} ${FR.h+90}`);map.style.display=v==='two'?'none':'';lg.innerHTML='';
    const ps=$$('.map path',el);
    if(v==='fill'){ps.forEach(p=>{p.setAttribute('fill','#2a3190')});const o=[...ps].sort((a,b)=>a.dataset.y-b.dataset.y);o.forEach((p,i)=>setTimeout(()=>{if(curV===s+v)p.setAttribute('fill','#3B4BFF')},i*28))}
    if(v==='years'){const c={2021:'#ffffff',2022:'#c9cdf5',2023:'#7c86ff',2024:'#3B4BFF',2025:'#2433c9'};ps.forEach(p=>p.setAttribute('fill',c[p.dataset.y]||'#2a3190'));lg.innerHTML='Année de la dernière photo : '+Object.entries(c).map(([y,f])=>`<em style="background:${f}"></em>${y}`).join('')}
    if(v==='ge'||v==='reg'){const ge=['08','10','51','52','54','55','57','67','68','88'],idf=['75','77','78','91','92','93','94','95'];ps.forEach(p=>p.setAttribute('fill',ge.includes(p.dataset.k)||(v==='reg'&&idf.includes(p.dataset.k))?'#3B4BFF':'#2a3190'));lg.innerHTML=v==='ge'?'<em style="background:#3B4BFF"></em>Grand Est':'<em style="background:#3B4BFF"></em>Île-de-France et Grand Est'}}
  if(s==='bars'){const d={nat:[22000,18900],idf:[1186,693],metz:[655,337]}[v];const m=d[0]*1.05;const oi=$('.oc i',el);oi.style.height=(d[0]/m*100)+'%';oi.classList.toggle('rg',v==='metz');$('.ff i',el).style.height=(d[1]/m*100)+'%';
    const lab={nat:['Vue du ciel<br>(carte de l\u2019IGN)','Données<br>fiscales','hectares par an'],idf:['Vue du ciel<br>(carte de l\u2019IGN)','Données<br>fiscales','hectares par an'],metz:['Estimation<br>du plan','Portail<br>national','hectares consommés, 2013-2022']}[v];
    $('.oc span',el).innerHTML=lab[0];$('.ff span',el).innerHTML=lab[1];$('.legend',el).textContent=lab[2];
    $('.oc strong',el).textContent=v==='nat'?'≈ 22 000':v==='metz'?'618 ou 655':'1 186';$('.ff strong',el).textContent=v==='nat'?'≈ 18 900':v==='metz'?'337':'693';
    const im=$('img',el);im.src=I+(v==='metz'?'metz.jpg':'idf.jpg');im.style.opacity=v==='nat'?.08:.28}
  if(s==='epci'){ctrl.hidden=!step.dataset.ctrl;if(step.dataset.ctrl){const b=$('#sc-epci button[aria-pressed=true]');paintEpci(b.dataset.m)}else paintEpci(v)}
  if(s==='sig3'){const a=v==='a';$('.a',el).style.opacity=a?1:0;$('.bimg',el).style.opacity=a?0:1;$('.hzg',el).style.opacity=v==='b'?1:0;$('.cl',el).style.opacity=0;$('.yr',el).textContent=a?'2021':'2024';
    if(v==='clear'){$('.hzg',el).style.opacity=1;setTimeout(()=>{if(curV===s+v){$('.hzg',el).style.opacity=0;$('.cl',el).style.opacity=1}},900)}}
  if(s==='sq'){const box=$('.sq',el),lg=$('.lgs',el);box.classList.toggle('pages',v.startsWith('pages'));let h='',t='';
    if(v==='dep'){for(let i=0;i<160;i++)h+=`<i class="${i<72?'v':''}"></i>`;t='Chaque carré : 1 000 signalements.<em style="background:#3B4BFF"></em>retenus (45 %)'}
    if(v==='depeq'){for(let i=0;i<160;i++)h+=`<i class="v"></i>`;t=''}
    if(v==='docs'){const g=[[55,'w'],[21,'r'],[19,''],[1,'v'],[1,'p']];g.forEach(([n,c])=>{for(let i=0;i<n;i++)h+=`<i class="${c}"></i>`});t='Chaque carré : un document. <em style="background:#fff"></em>données fiscales (55)<em style="background:#8a93ff"></em>carte régionale (21)<em style="background:#3B4BFF"></em>carte de l\u2019IGN (1)'}
    if(v==='pages'||v==='pagesb'){for(let i=0;i<49;i++)h+=`<i class="${v==='pagesb'?'v':i<18?'w':''}"></i>`;t=v==='pages'?'<em style="background:#fff"></em>rapport issu du modèle en ligne (18 sur 49)':''}
    box.innerHTML=h;lg.innerHTML=t}
  credit.textContent=step.dataset.c||'';
}

// ---- défilement
function wire(){
  const steps=$$('#steps > [data-s]');
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){const t=e.target;show(t.dataset.s,t.dataset.v||'',t);
    let c=t.dataset.chap?t:null,p=t;while(!c&&(p=p.previousElementSibling))if(p.dataset&&p.dataset.chap)c=p;$('#chapnow').textContent=c?c.dataset.chap:''}})},{rootMargin:'-45% 0px -45% 0px'});
  steps.forEach(s=>io.observe(s));
  const pr=$('#prog');addEventListener('scroll',()=>{const h=document.documentElement;pr.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
  show('hero','24',steps[0]);
}

// ---- recherche
let COM=null;
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[-']/g,' ');
async function loadCom(){if(COM)return COM;const r=await fetch('data/communes.json');COM=(await r.json()).map(c=>[...c,norm(c[1])]);return COM}
$('#q').addEventListener('focus',loadCom,{once:true});
$('#q').addEventListener('input',async e=>{const q=norm(e.target.value.trim()),ul=$('#res');if(q.length<2){ul.innerHTML='';return}
  const C=await loadCom();const m=C.filter(c=>c[5].startsWith(q)).concat(C.filter(c=>!c[5].startsWith(q)&&c[5].includes(q))).slice(0,6);
  ul.innerHTML=m.length?m.map(c=>`<li><b>${esc(c[1])}</b> (${esc(c[0].slice(0,2))})<span>Vue du ciel : ${fmt(c[2],2)} ha/an · Données fiscales : ${fmt(c[3],2)} ha/an · ${esc(c[4])}</span></li>`).join(''):'<li>Aucune commune trouvée.</li>'});

// ---- chargement
Promise.all(['shapes','hero','france','epci','carreaux59'].map(n=>fetch('data/'+n+'.json').then(r=>r.json())))
 .then(([a,b,c,d,e])=>{SH=a;HERO=b;FR=c;EP=d;CA=e;build();wire()})
 .catch(err=>{credit.textContent='Chargement impossible des données.';console.error(err)});
}
