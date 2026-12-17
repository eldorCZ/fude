{
const $=id=>document.getElementById(id), S=window.STROKES, NS='http://www.w3.org/2000/svg';
const today=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
const kata=s=>[...s].map(c=>c>='ぁ'&&c<='ん'?String.fromCharCode(c.charCodeAt(0)+96):c).join('');
const plur=(n,a,b,c)=>n+' '+(n===1?a:n>1&&n<5?b:c);

/* ---------- obsah ---------- */
const ROWS=[['あいうえお','a i u e o'],['かきくけこ','ka ki ku ke ko'],['さしすせそ','sa shi su se so'],['たちつてと','ta chi tsu te to'],['なにぬねの','na ni nu ne no'],['はひふへほ','ha hi fu he ho'],['まみむめも','ma mi mu me mo'],['やゆよ','ya yu yo'],['らりるれろ','ra ri ru re ro'],['わをん','wa o n'],['がぎぐげご','ga gi gu ge go'],['ざじずぜぞ','za ji zu ze zo'],['だぢづでど','da ji zu de do'],['ばびぶべぼ','ba bi bu be bo'],['ぱぴぷぺぽ','pa pi pu pe po']];
const MN={'あ':'Řekni „ááá“: doktor ti maluje křížek a pod něj velkou smyčku.','い':'Dvě tyčky vedle sebe, jako „ii“. Levá je delší a dole má háček.','う':'Hlava skloněná pod čárkou. Oblouk se vyklene doprava a teprve dole se stočí doleva.','え':'Pták volá „éé“: nahoře hlava, dole dlouhý ocas.','お':'„Ó!“ Kolem sloupku se motá kroužek, vpravo nahoře je čárka navíc.','か':'Kapka: čárka vpravo nahoře je kapka.','き':'Klíč: dvě příčky jsou jeho zuby.','く':'Kukačka otevírá zobák doprava: ku-ku!','け':'Kečupová lahev: vlevo svislá stěna, vpravo štítek.','こ':'Koleje: dvě vodorovné čáry pod sebou.','さ':'Samuraj s jedním mečem. Od き se liší tím, že má jen jednu příčku.','し':'Háček na udici ve vodě. Ššš, ať nevyplašíš ryby.','す':'Suk na provaze: visí z tyče a uprostřed má smyčku.','せ':'Sedačka z boku: opěradlo, sedák a nohy.','そ':'Sólo sjezd na lyžích: cik, cak a dole oblouk.','た':'Najdeš v něm latinské t a vedle malé a: ta.','ち':'Připomíná pětku. Čí je ta pětka?','つ':'Cunami: jedna velká vlna se převaluje.','て':'Teče voda: nahoře trubka, proud se stáčí dolů.','と':'Torero se prohýbá, shora na něj míří roh.','な':'Námořnický uzel: kříž, čárka a dole smyčka.','に':'Nit: vlevo jehla, vpravo dva kousky nitě.','ぬ':'Nudle zamotaná do smyčky. Znak め tu smyčku na konci nemá.','ね':'Neposedná kočka u sloupku, ocas stočený do smyčky.','の':'Jako zákazová značka: kolečko s čárou. Anglicky „no“.','は':'Hasič: vlevo tyč, vpravo hadice se smyčkou.','ひ':'Hihňající se pusa od ucha k uchu.','ふ':'Hora Fudži s obláčky po stranách.','へ':'Hezký kopec: krátké stoupání, dlouhé klesání.','ほ':'Hotel o patro vyšší než は: má nahoře čárku navíc.','ま':'Máma: dvě příčky jsou paže, smyčka dole sukně.','み':'Míša slaví 21. Tvar připomíná číslo 21.','む':'Kráva dělá „mú“: smyčka je čumák, čárka vpravo ucho.','め':'Oko s řasou; „me“ japonsky opravdu znamená oko. Na konci nemá smyčku, tu má ぬ.','も':'Mořská udice: háček し se dvěma návnadami.','や':'Jak s rohy skloněnými k útoku.','ゆ':'„Jů!“ Ryba vyskočila z vody.','よ':'Jojo: provázek a dole smyčka.','ら':'Rapper v kšiltovce, hrbí se nad mikrofonem.','り':'Rivalové stojí proti sobě: kratší a delší.','る':'Ruleta: dráha končí smyčkou s kuličkou.','れ':'Jako ね, jen konec vykopne ven: rekord!','ろ':'Jako る, ale bez kuličky. Rohlík, ze kterého někdo ukousl.','わ':'Wattová žárovka: vpravo kulaté bříško. Nemá smyčku jako ね.','を':'V přepisu se píše i „wo“, vyslovuje se „o“. Používá se jen jako částice předmětu.','ん':'Vypadá jako psací n. Jediná souhláska, která stojí sama.'};
const KN={'シ':'Dvě čárky pod sebou, dlouhý tah jde zdola nahoru. U ツ je to naopak.','ツ':'Dvě čárky vedle sebe, dlouhý tah jde shora dolů. U シ je to naopak.','ソ':'Čárka stojí svisle, dlouhý tah jde shora dolů. U ン jde zdola nahoru.','ン':'Čárka leží, dlouhý tah jde zdola nahoru. U ソ jde shora dolů.'};
const W=window.WORDS.map(([k,j,r,c])=>({k,j,r,c}));
const THEMES=[['telo','Tělo','体',0,8,'目'],['priroda','Příroda','自然',8,16,'山'],['zvirata','Zvířata','動物',16,22,'猫'],['jidlo','Jídlo','食べ物',22,28,'ご飯'],['cestovani','Cestování','旅',28,34,'電車'],['doma','Doma','家',34,40,'傘']];
const ROM={};ROWS.forEach(([c,r])=>r.split(' ').forEach((x,i)=>ROM[c[i]]=x));
const kItem=(c,k)=>({t:'k',key:'k:'+(k?kata(c):c),h:c,ch:k?kata(c):c,r:ROM[c],kat:k});
const wItem=w=>({t:'w',key:'w:'+w.j,...w});
const LES={};
for(const s of 'hk')ROWS.forEach(([c],i)=>LES[s+i]=[...c].map(x=>kItem(x,s==='k')));
THEMES.forEach(t=>LES[t[0]]=W.slice(t[3],t[4]).map(wItem));
window.LESSONS.forEach(l=>LES['l'+l.n]=[...[...l.z].map(c=>kItem(c)),...l.s.map(j=>wItem(W.find(w=>w.j===j)))]);
const ALL={};Object.values(LES).flat().forEach(x=>{ALL[x.key]=x;if(x.t==='w')ALL['j:'+x.j]={...x,jk:true}});

/* ---------- ukládání: prohlížeč + účet ---------- */
const LS='fude-v1';let st={i:{},d:{},c:{},o:{romaji:true,script:'h',t:0}},db=null,doc=null,timer=0,busy=false;
const merge=(a,b)=>{if(!b||typeof b!=='object')return a;
 for(const k in b.i||{})if(ALL[k]&&(!a.i[k]||b.i[k].t>a.i[k].t))a.i[k]={s:+b.i[k].s||0,d:+b.i[k].d||0,t:+b.i[k].t||0};
 for(const k in b.d||{})a.d[k]=Math.max(a.d[k]||0,+b.d[k]||0);
 for(const k in b.c||{})if(/^l\d+-[abmsj]$/.test(k)&&+b.c[k])a.c[k]=Math.min(a.c[k]||1e9,+b.c[k]);
 if(b.o&&(b.o.t||0)>(a.o.t||0))a.o={romaji:!!b.o.romaji,script:b.o.script==='k'?'k':'h',t:+b.o.t};return a};
try{merge(st,JSON.parse(localStorage.getItem(LS)||'null'))}catch(e){}
const readRemote=async()=>{const s=await doc.get();if(s.metadata?.fromCache)throw Error('cache');if(s.exists)merge(st,JSON.parse(s.data().v))};
const push=async()=>{if(!doc||busy)return;busy=true;try{await readRemote();await doc.set({v:JSON.stringify(st)});$('sync').textContent='Postup se ukládá k tvému účtu, uvidíš ho i na jiném zařízení.'}catch(e){$('sync').textContent='Uložení k účtu se teď nepovedlo, postup je zatím jen v tomto prohlížeči.'}busy=false};
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(st))}catch(e){}clearTimeout(timer);timer=setTimeout(push,1500)};
(async()=>{try{const u=await window.claude?.use('user'),d=await window.claude?.use('db');const id=u&&await u.id();if(!d||!id)return;doc=d.doc('data/users/'+id+'/fude');await push();try{localStorage.setItem(LS,JSON.stringify(st))}catch(e){}if(!$('tabs').hidden)tab()}catch(e){}})();
const IV=[1,3,7,14,30];
const due=()=>Object.keys(st.i).filter(k=>ALL[k]&&st.i[k].d<=today());
const done=l=>l.filter(x=>st.i[x.key]?.s>0).length/l.length;

/* ---------- protokol pro kontrolu ---------- */
const LG='fude-log-v1';let lg=[],t0=0,errs=[];try{lg=JSON.parse(localStorage.getItem(LG)||'[]')}catch(e){}
const red=p=>p.filter((_,i)=>i%2===0||i===p.length-1).map(q=>[Math.round(q[0]),Math.round(q[1])]);
const slog=()=>{lg=lg.slice(-150);lg.forEach((x,i)=>{if(i<lg.length-12){delete x.s;(x.e||[]).forEach(q=>delete q.p)}});try{localStorage.setItem(LG,JSON.stringify(lg))}catch(e){}};

/* ---------- kresby ---------- */
const svg=(vb,b,c='')=>`<svg viewBox="${vb}" class="${c}" aria-hidden="true">${b}</svg>`;
const ln=(d,s,w)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const daruma=(eyes,c='')=>{const I='#1b2559',R='#e2402f',D='#b02a1d',Wh='#fffaf0',Y='#f6c62d';
 return svg('0 0 120 120',`<path d="M60 6C92 6 112 34 112 68C112 100 92 116 60 116C28 116 8 100 8 68C8 34 28 6 60 6Z" fill="${R}"/><path d="M86 13C103 24 112 45 112 68C112 100 92 116 60 116C88 108 102 84 100 56C99 38 94 23 86 13Z" fill="${D}"/><path d="M60 26C84 26 96 38 96 54C96 72 80 80 60 80C40 80 24 72 24 54C24 38 36 26 60 26Z" fill="${Wh}"/>`+ln('M30 42C34 32 46 32 54 40M90 42C86 32 74 32 66 40',I,6)+[43,77].map((x,i)=>`<circle cx="${x}" cy="54" r="10" fill="#fff" stroke="${I}" stroke-width="3"/>`+(eyes>i?`<g class="eye${i}"><circle cx="${x+1}" cy="54" r="5.5" fill="${I}"/><circle cx="${x+3}" cy="52" r="1.7" fill="#fff"/></g>`:'')).join('')+ln('M54 70Q60 75 66 70',R,4)+ln('M30 64Q32 72 40 74M90 64Q88 72 80 74',I,4)+ln('M44 92Q60 84 76 92M40 101Q60 92 80 101',Y,4),c)};
const match=on=>svg('0 0 42 94','<rect x="17" y="30" width="8" height="62" rx="2" fill="#fff1d6"/><rect x="21" y="30" width="4" height="62" rx="2" fill="#d8bf90"/>'+(on?'<path d="M21 0C37 14 38 34 21 38C4 34 5 14 21 0Z" fill="#e2402f"/><path d="M21 13C30 22 30 33 21 35C12 33 12 22 21 13Z" fill="#f6c62d"/>':'<ellipse cx="21" cy="27" rx="8" ry="11" fill="#7a6d99"/>'),'match');
const pic=j=>`<svg viewBox="0 0 100 100" style="background:${INK[PICS[j][0]]}" aria-hidden="true">${PICS[j][1]}</svg>`;
const gly=c=>svg('0 0 109 109',S[c].map(d=>`<path d="${d}" class="g"/>`).join(''),'gly');
const CHECK=svg('0 0 24 24',ln('M5 13L10 18L20 6','currentColor',4.5));

/* ---------- lekce a kroky ---------- */
const LN=window.LESSONS,word=j=>W.find(w=>w.j===j),has=(x,k)=>st.i[k?'j:'+x.j:x.key],ok=(x,k)=>has(x,k)?.s>0;
const steps=l=>{const z=[...l.z],a=z.slice(0,3),b=z.slice(3),w=l.s.map(word),k=w.filter(x=>x.j!==x.k),q=(v,p,kan)=>v.map(x=>({x:typeof x==='string'?kItem(x):wItem(x),plan:p,kan:!!kan}));
 return[{id:'a',t:a.join(' '),jp:1,g:a[0],q:q(a,'t')},b.length&&{id:'b',t:b.join(' '),jp:1,g:b[0],q:q(b,'t')},{id:'m',t:'Znaky zpaměti',g:z[z.length>2?2:0],q:q(z,'m')},{id:'s',t:plur(w.length,'slovo','slova','slov'),p:l.s[0],q:q(w,'b')},k.length&&{id:'j',t:'Kandži navíc',g:[...k[0].j][0],q:q(k,'b',1),extra:1}].filter(Boolean).map(s=>({...s,l,key:`l${l.n}-${s.id}`}))};
const qDone=e=>e.plan==='t'?!!has(e.x,e.kan):!!ok(e.x,e.kan);
const sDone=s=>!!st.c[s.key]||s.q.every(qDone);
const lDone=l=>steps(l).every(s=>s.extra||sDone(s));
const eyes=l=>lDone(l)?2:steps(l).some(s=>sDone(s)||s.q.some(e=>has(e.x,e.kan)))?1:0;
const streak=()=>{let t=today(),n=0;if(!(st.d[t]>0))t--;while(st.d[t]>0){n++;t--}return n};
const days=n=>plur(n,'den','dny','dní');

/* ---------- záložky ---------- */
let T='cesta',pos={};
const OFF=[14,-54,-74,12,-36];
function tab(){
 document.querySelectorAll('#nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+T?'page':'false'));
 ['cesta','znaky','slova','ja'].forEach(k=>$('v-'+k).hidden=k!==T);
 const dn=LN.filter(lDone).length,q=due().length;
 $('stats').innerHTML=`<span class="s1">${match(st.d[today()]>0)}${days(streak())}</span><span>${daruma(2)}${plur(dn,'daruma','darumy','darum')}</span>`;
 $('duebar').hidden=!q||T!=='cesta';$('duet').textContent=plur(q,'položka k opakování','položky k opakování','položek k opakování');
 if(T==='cesta'){const cur=LN.flatMap(l=>steps(l)).find(s=>!s.extra&&!sDone(s));
  $('v-cesta').innerHTML=LN.map(l=>{const ss=steps(l),e=eyes(l);let y=26;const Y=ss.map(s=>{if(cur&&s.key===cur.key)y+=44;const v=y;y+=104;return v});return `<section class="les"><header class="lh"><div><h2>Lekce ${l.n}</h2><p>${l.t}</p></div><button data-th="${l.n}">Teorie</button></header><div class="path" style="height:${y+4}px">${ss.map((s,i)=>{const d=sDone(s),c=cur&&s.key===cur.key;return `<button class="node ${d?'done':c?'now':'off'}" data-go="${s.key}" style="left:calc(50% + ${OFF[i]}px);top:${Y[i]}px" aria-label="Lekce ${l.n}: ${s.t}${d?', hotovo':''}"><span class="disc">${s.p?`<span class="pp">${pic(s.p)}</span>`:gly(s.g)}</span><span class="nl${s.jp?' jp':''}">${s.t}</span>${c?'<b class="go">Pokračovat</b>':''}</button>`}).join('')}<div class="dar" style="top:${Y[0]+60}px">${daruma(e)}<p>${e===2?'Vidí na obě oči.':e?'Druhé oko dostane po lekci.':'Čeká na první oko.'}</p></div></div></section>`}).join('')+`<div class="more">${daruma(0)}<p>Lekce ${LN.at(-1).n+1} přibude, až ji uděláme v chatu.</p></div>`}
 if(T==='znaky'){const s=st.o.script;[...$('script').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===s));
  $('rows').innerHTML=ROWS.map(([c,r],i)=>`<button class="crow" data-go="${s+i}" aria-label="Řada ${r}">${LES[s+i].map(x=>`<span class="${ok(x)?'ok':has(x)?'tr':''}"><i class="jp" lang="ja">${x.ch}</i>${x.r}</span>`).join('')}</button>`).join('')}
 if(T==='slova')$('themes').innerHTML=THEMES.map(x=>{const L=LES[x[0]],n=L.filter(y=>ok(y)).length;return `<button class="th" data-go="${x[0]}">${pic(x[5])}<strong>${x[1]}</strong><span class="bar" role="img" aria-label="Zpaměti ${n} z ${L.length}"><i style="width:${n/L.length*100}%"></i></span></button>`}).join('');
 if(T==='ja'){const t=today(),wd=(new Date().getDay()+6)%7;$('week').innerHTML=['po','út','st','čt','pá','so','ne'].map((n,i)=>`<div${i===wd?' class="td"':''}>${match(st.d[t-wd+i]>0)}${n}</div>`).join('');
  $('shelf').innerHTML=LN.map(l=>`<div>${daruma(eyes(l))}Lekce ${l.n}</div>`).join('');$('romaji').checked=st.o.romaji}}
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function theory(n){const l=LN.find(x=>x.n===n);$('thc').innerHTML=`<h2>Lekce ${l.n}</h2><p>${l.t}</p>`+(l.g?`<h3>Věty a výrazy</h3>${l.g.map(([a,b,c])=>`<div class="tw"><span class="jp" lang="ja">${a}</span><span><b>${esc(b)}</b>${esc(c)}</span></div>`).join('')}<p class="note">${esc(l.p)}</p>`:'')+`<h3>Znaky</h3>${[...l.z].map(c=>`<button class="tw" data-say="k:${c}"><span class="jp big" lang="ja">${c}</span><span><b>${ROM[c]}</b>${esc(MN[c]||'')}</span></button>`).join('')}<h3>Slova</h3>${l.s.map(word).map(w=>`<button class="tw" data-say="w:${w.j}"><span class="pp">${pic(w.j)}</span><span><b class="jp" lang="ja">${w.k}${w.j!==w.k?` <small>${w.j}</small>`:''}</b>${w.r}, ${w.c}</span></button>`).join('')}`;$('theory').showModal();$('theory').scrollTop=0}

function animate(ps,bag,ms,end){const quiet=matchMedia('(prefers-reduced-motion:reduce)').matches;let t=0;ps.forEach(p=>{const l=p.getTotalLength();if(quiet)return;p.style.strokeDasharray=l+' 300';p.style.strokeDashoffset=l;p.style.opacity=0;bag.push(setTimeout(()=>{p.style.opacity=1;p.style.transition=`stroke-dashoffset ${ms}ms ease-in-out`;p.getBoundingClientRect();p.style.strokeDashoffset=0},t+60));t+=ms+130});if(end)bag.push(setTimeout(end,t+500))}

/* ---------- porovnání tahů ---------- */
const N=24,cache={},mp=document.createElementNS(NS,'path');
const model=c=>cache[c]||=S[c].map(d=>{mp.setAttribute('d',d);const l=mp.getTotalLength();return{l,p:[...Array(N)].map((_,i)=>{const q=mp.getPointAtLength(l*i/(N-1));return[q.x,q.y]})}});
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function resample(p){const s=[0];for(let i=1;i<p.length;i++)s.push(s[i-1]+dist(p[i],p[i-1]));const l=s.at(-1),o=[];let j=1;for(let i=0;i<N;i++){const t=l*i/(N-1);while(j<p.length-1&&s[j]<t)j++;const k=(t-s[j-1])/((s[j]-s[j-1])||1);o.push(p.length<2?p[0]:[p[j-1][0]+(p[j][0]-p[j-1][0])*k,p[j-1][1]+(p[j][1]-p[j-1][1])*k])}return{l,p:o}}
const mid=p=>[p.reduce((a,q)=>a+q[0],0)/N,p.reduce((a,q)=>a+q[1],0)/N];
function fit(u,m){const a=mid(u.p),b=mid(m.p),off=dist(a,b);let sh=0;for(let i=0;i<N;i++)sh+=Math.hypot(u.p[i][0]-a[0]-m.p[i][0]+b[0],u.p[i][1]-a[1]-m.p[i][1]+b[1]);sh/=N;
 const r=u.l/m.l,v=[u.p[N-1][0]-u.p[0][0],u.p[N-1][1]-u.p[0][1]],w=[m.p[N-1][0]-m.p[0][0],m.p[N-1][1]-m.p[0][1]],lu=Math.hypot(...v),lw=Math.hypot(...w);
 const cos=lw>m.l*.5?(v[0]*w[0]+v[1]*w[1])/((lu*lw)||1):1,lim=Math.min(13,4.5+m.l*.075);
 return{ok:sh<lim&&off<19&&r>.4&&r<2.1&&cos>.55,c:sh+off*.5,r,off,sh,lim}}
function judge(pts,c,n){const M=model(c),u=resample(pts),f=fit(u,M[n]);
 let alt=-1,best=f.c;for(let j=0;j<M.length;j++)if(j!==n){const g=fit(u,M[j]);if(g.ok&&g.c<best-3){best=g.c;alt=j}}
 if(alt>n)return`Tohle je tah číslo ${alt+1}. Teď patří tah číslo ${n+1}.`;
 if(alt>=0&&!f.ok)return`Tah číslo ${alt+1} už máš. Teď patří tah číslo ${n+1}.`;
 if(f.ok)return'';
 if(fit({l:u.l,p:[...u.p].reverse()},M[n]).ok)return'Tvar sedí, ale směr je opačný. Začni z druhého konce.';
 if(f.r<=.4)return'Tah je moc krátký, táhni dál.';
 if(f.sh<f.lim&&f.off>=19)return'Tvar je dobrý, ale tah leží jinde. Sleduj pomocný kříž.';
 return`Tah číslo ${n+1} má jiný tvar. Zkus ho znovu.`}
/* stopa štětce: obrys, který se ke konci zužuje */
function brush(p){if(p.length<2)return'';const q=resample(p).p,L=[],R=[];for(let i=0;i<N;i++){const a=q[Math.max(0,i-1)],b=q[Math.min(N-1,i+1)],l=dist(a,b)||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,t=i/(N-1),w=2.7*(t<.12?.75+t*2:t>.7?1-(t-.7)*1.9:1);L.push([q[i][0]+nx*w,q[i][1]+ny*w]);R.unshift([q[i][0]-nx*w,q[i][1]-ny*w])}
 const c=[...L,...R],f=x=>x.toFixed(1);let d='';c.forEach((a,i)=>{const b=c[(i+1)%c.length],m=f((a[0]+b[0])/2)+' '+f((a[1]+b[1])/2);d+=i?`Q${f(a[0])} ${f(a[1])} ${m}`:'M'+m});return d+`Q${f(c[0][0])} ${f(c[0][1])} ${f((c[0][0]+c[1][0])/2)} ${f((c[0][1]+c[1][1])/2)}Z`}

/* ---------- psaní ---------- */
let ses=null,ix=0,mode=0,kan=false,cells=[],cur=0,miss=0,row=0,fin=false,res='',anT=[],showing=false;
const it=()=>ses.q[ix].x,plan=()=>ses.q[ix].plan,key=()=>kan?'j:'+it().j:it().key,chars=()=>{const x=it();return[...(x.t==='k'?x.ch:kan?x.j:x.k)]};
let au;const audio=()=>au||=window.CLIPS?Promise.resolve():new Promise(r=>{const s=document.createElement('script');s.src='audio.js';s.onload=r;s.onerror=()=>{au=null;r()};document.head.append(s)});
const say=x=>audio().then(()=>{const b=window.CLIPS?.[x.t==='k'?x.h:x.j];if(!b)return;say.a?.pause();say.a=new Audio('data:audio/mpeg;base64,'+b);say.a.play().catch(()=>{})});
function start(q,step){ses={q:q.slice(),step,n:q.length,t:Date.now(),ok:new Set,tr:new Set,was:step?lDone(step.l):false};ix=0;show('prac');load()}
const show=k=>{['tabs','prac','end'].forEach(x=>$(x).hidden=x!==k);scrollTo(0,0)};
function load(){kan=ses.q[ix].kan;$('more').hidden=true;open(plan()==='t'?0:plan()==='m'?2:st.i[key()]?.s>0?2:0)}
function open(m){t0=Date.now();errs=[];res='';mode=m;$('typed').value='';reset();msg(mode===2?'':'Začni u žluté tečky.')}
function reset(){stopAn();cells=chars().map(()=>[]);cur=0;miss=0;row=0;fin=false;$('sheet').className='';draw()}
const msg=t=>$('msg').textContent=t;
function stopAn(){anT.forEach(clearTimeout);anT=[];showing=false}
const gridL='<path class="grid" d="M54.5 4V105M4 54.5H105"/>';
function draw(){
 const x=it(),cs=chars(),c=cs[cur],n=cells[cur].length,hide=mode===2&&!fin,M=model(c),k=x.t==='k';
 $('pbar').style.width=Math.max(4,(ix+(fin?1:0))/ses.q.length*100)+'%';$('pbarw').setAttribute('aria-label',`${ix+1} z ${ses.q.length}`);
 $('ptitle').textContent=mode===2?'Napiš zpaměti':mode?'Doplň tahy':'Obtáhni';
 $('who').innerHTML=k?daruma(ses.step?eyes(ses.step.l):1):`<span class="pp">${pic(x.j)}</span>`;
 const jp=hide?(kan?x.k:''):k?x.ch:x.k+(x.j!==x.k?`　${x.j}`:'');
 $('w1').textContent=jp;$('w1').hidden=!jp;
 $('w3').textContent=k||st.o.romaji?x.r+(x.h==='を'?' (wo)':x.h==='ぢ'||x.h==='づ'?' (řada d)':''):'';
 $('w4').textContent=!k?x.c:mode===2?(x.kat?'katakana':'hiragana'):x.kat?(KN[x.ch]||`V hiraganě ${x.h}`):MN[x.h]||mark(x.h);
 $('thumbs').hidden=cs.length<2;$('thumbs').innerHTML=cs.map((k,i)=>`<button data-c="${i}" aria-label="Znak ${i+1}" aria-current="${i===cur}"><svg viewBox="0 0 109 109">${mode===0?S[k].map(d=>`<path class="model ghost" d="${d}"/>`).join(''):''}${cells[i].map(p=>`<path class="ink" d="${brush(p)}" stroke="currentColor" stroke-width="2"/>`).join('')}</svg></button>`).join('');
 let h=gridL;if(mode===0)h+=S[c].map(d=>`<path class="model ghost" d="${d}"/>`).join('');
 h+=cells[cur].map((p,i)=>`<path class="model ok" d="${S[c][i]}"/>`).join('')+cells[cur].map(p=>`<path class="ink" d="${brush(p)}"/>`).join('');
 if(mode<2&&n<M.length){const q=M[n].p[0];h+=`<circle class="dot" cx="${q[0]}" cy="${q[1]}" r="4.5"/><text class="num" x="${q[0]}" y="${q[1]+1.9}">${n+1}</text>`}
 $('pad').innerHTML=h+'<path id="live" class="ink"/>';
 [...$('modes').children].forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===mode));
 $('t-kan').hidden=k||x.j===x.k;$('t-kan').textContent=kan?'Psát kanou':'Psát kandži';$('typew').hidden=k;$('t-undo').disabled=!n}
const mark=h=>{const b=h.normalize('NFD');return b.length>1?`${b[0]} ${b[1]==='゙'?'se dvěma čárkami (dakuten)':'s kroužkem (handakuten)'}, které mění výslovnost.`:''};
function sheet(c,h,t,b){$('sheet').className='on '+c;$('sh').textContent=h;$('st').textContent=t;$('next').textContent=b;$('badge').innerHTML=c==='bad'?svg('0 0 24 24',ln('M20 11A8 8 0 1 0 17.500 17.500M20 5V11H14','currentColor',3)):CHECK}
function finish(){fin=true;const k=key(),o=st.i[k],t=today(),e=ses.q[ix],last=()=>ix===ses.q.length-1;st.d[t]=(st.d[t]||0)+1;let a;
 if(mode<2){if(!o)st.i[k]={s:0,d:t+1,t:Date.now()};res='';ses.tr.add(k);a=plan()==='t'?['ok','Obtaženo','Zpaměti ho napíšeš v dalším kroku.',last()?'Dokončit':'Další znak']:['ok','Obtaženo','Teď totéž bez předlohy.','Napsat zpaměti']}
 else{const total=chars().reduce((a,c)=>a+S[c].length,0),good=miss<=Math.max(1,Math.floor(total/6));
  if(good){let s=o?.s||0,d=o?.d||0;if(!s||d<=t){s=Math.min(s+1,5);d=t+IV[s-1]}st.i[k]={s,d,t:Date.now()};const z=d-t;res='ok';ses.ok.add(k);a=['ok',miss?'Dobře!':'Bez chyby!',`${miss?`${plur(miss,'oprava','opravy','oprav')}, to projde.`:total>1?`Všech ${total} tahů ve správném pořadí.`.replace(/^Všech ([234]) tahů/,'Všechny $1 tahy'):'Tah sedí.'} ${z===1?'Vrátí se zítra.':`Vrátí se za ${days(z)}.`}`,last()?'Dokončit':'Další']}
  else{st.i[k]={s:0,d:t+1,t:Date.now()};res='bad';const re=(e.re||0)<2;if(re)ses.q.push({...e,kan,plan:'m',re:(e.re||0)+1});a=['bad','Ještě to nesedí',`${plur(miss,'oprava','opravy','oprav')}. Prohlédni si znak. ${re?'Za chvíli ho zkusíš znovu.':'Vrátí se zítra.'}`,last()?'Dokončit':'Rozumím']}}
 draw();sheet(...a);say(it());
 lg.push({t:Date.now(),k,m:mode,r:mode<2?'trace':res,x:miss,ms:Date.now()-t0,s:cells.map(c=>c.map(p=>red(resample(p).p))),e:errs});setTimeout(()=>{slog();save()},0)}
function accept(p){const cs=chars();cells[cur].push(p);row=0;msg('');
 if(cells[cur].length===S[cs[cur]].length){const nx=cells.findIndex((x,i)=>x.length<S[cs[i]].length);if(nx<0){finish();return}draw();const at=ix;anT.push(setTimeout(()=>{if(ses&&ix===at&&!fin){cur=nx;draw()}},450))}else draw()}
function hint(all){if(fin)return;stopAn();draw();const c=chars()[cur],n=cells[cur].length;if(n>=S[c].length)return;if(mode===2)miss+=all?2:0;
 showing=true;const g=document.createElementNS(NS,'g');g.innerHTML=S[c].slice(n,all?99:n+1).map(d=>`<path class="model anim" d="${d}"/>`).join('');$('pad').append(g);animate([...g.children],anT,600,()=>{showing=false;draw()})}
let pts=null,pid=0;
const at=e=>{const r=$('pad').getBoundingClientRect();return[(e.clientX-r.left)/r.width*109,(e.clientY-r.top)/r.height*109]};
$('pad').addEventListener('pointerdown',e=>{if(pts||fin||e.button)return;e.preventDefault();if(showing){stopAn();draw()}if(cells[cur].length>=S[chars()[cur]].length)return;pts=[at(e)];pid=e.pointerId;try{$('pad').setPointerCapture(pid)}catch(x){}});
$('pad').addEventListener('pointermove',e=>{if(!pts||e.pointerId!==pid)return;for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){const p=at(q);if(dist(p,pts.at(-1))>.7)pts.push(p)}$('live').setAttribute('d',brush(pts))});
const up=e=>{if(!pts||e.pointerId!==pid)return;const p=pts;pts=null;if(e.type==='pointercancel'||p.length<3){draw();if(p.length<3)msg('Táhni prstem nebo perem, ťuknutí nestačí.');return}
 const r=judge(p,chars()[cur],cells[cur].length);if(!r)return accept(p);miss++;row++;errs.push({c:cur,n:cells[cur].length,w:r,p:red(resample(p).p)});msg(r);draw();const b=document.createElementNS(NS,'path');b.setAttribute('class','bad');b.setAttribute('d',brush(p));$('pad').append(b);if(row>=2)anT.push(setTimeout(()=>hint(false),450))};
$('pad').addEventListener('pointerup',up);$('pad').addEventListener('pointercancel',up);
$('modes').onclick=e=>{const b=e.target.closest('button');if(b){$('more').hidden=true;open(+b.dataset.m)}};
$('thumbs').onclick=e=>{const b=e.target.closest('button');if(b&&!fin){stopAn();cur=+b.dataset.c;draw()}};
$('t-hint').onclick=()=>hint(true);
$('t-undo').onclick=()=>{if(fin)return;stopAn();cells[cur].pop();msg('');draw()};
$('t-clear').onclick=()=>{if(fin)return;const m=mode===2?miss:0;reset();miss=m;msg('')};
$('t-more').onclick=()=>{$('more').hidden=!$('more').hidden;$('t-more').setAttribute('aria-expanded',!$('more').hidden)};
$('t-kan').onclick=()=>{kan=!kan;$('more').hidden=true;open(st.i[key()]?.s>0?2:0)};
const norm=s=>s.trim().toLowerCase().replace(/si/g,'shi').replace(/ti/g,'chi').replace(/tu/g,'tsu').replace(/zi/g,'ji').replace(/([st])y/g,(m,a)=>a==='s'?'sh':'ch').replace(/nn$/,'n').replace(/nns/,'ns');
$('typew').onsubmit=e=>{e.preventDefault();const x=it(),v=$('typed').value.trim();if(!v)return;const good=v===x.k||v===x.j||v===kata(x.k)||norm(v)===x.r;$('tmsg').textContent=good?'Správně napsáno.':'To nesedí. Poslechni si slovo a zkus to znovu.';if(good){say(x);$('typed').value=''}};
$('snd').onclick=()=>say(it());
const fwd=()=>{if(ix<ses.q.length-1){ix++;load();if(mode===2)say(it())}else ending()};
$('next').onclick=()=>{if(mode<2&&plan()!=='t')return open(2);fwd()};
$('skip').onclick=fwd;
$('close').onclick=()=>go(T);

/* ---------- konec lekce: ukáže se hned, ukládání běží mimo ---------- */
function ending(){const s=ses.step,n=ses.ok.size+ses.tr.size;if(!n)return go(T);
 if(s&&s.q.every(qDone))st.c[s.key]||=today();
 const full=s&&!s.extra&&!ses.was&&lDone(s.l),e=s?eyes(s.l):2,sec=Math.round((Date.now()-ses.t)/1000),rest=s&&steps(s.l).filter(x=>!x.extra&&!sDone(x)).length,mem=ses.q.slice(0,ses.n).filter(x=>x.plan!=='t').length;
 $('ed').innerHTML=daruma(e);$('end').className=full?'full':'';
 $('eh').textContent=full?`Lekce ${s.l.n} hotová`:s?'Krok hotový':'Hotovo';
 $('ep').textContent=full?'Daruma vidí na obě oči. V Japonsku se druhé oko maluje, když splníš cíl.':s&&rest?`Do druhého oka ${plur(rest,'zbývá krok','zbývají kroky','zbývá kroků').replace(/^(\d+) (zbýv\S+)/,'$2 $1')}.`:'Daruma má radost. Zítra se uvidíte zas.';
 $('e1l').textContent=mem?'Zpaměti':'Obtaženo';$('e1').textContent=mem?`${Math.min(ses.ok.size,mem)} z ${mem}`:ses.tr.size;
 $('e2').textContent=sec<60?sec+' s':Math.round(sec/60)+' min';$('e3').textContent=days(streak());
 if(s)delete pos.cesta;show('end');setTimeout(save,0)}
$('econt').onclick=()=>go(T);

/* ---------- ovládání ---------- */
$('tabs').addEventListener('click',e=>{const b=e.target.closest('[data-go]'),h=e.target.closest('[data-th]');if(b)go(b.dataset.go);if(h)theory(+h.dataset.th)});
$('theory').addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)say(ALL[b.dataset.say]);if(e.target===$('theory')||e.target.closest('#thx'))$('theory').close()});
$('script').onclick=e=>{const b=e.target.closest('button');if(b){st.o={...st.o,script:b.dataset.s,t:Date.now()};save();tab()}};
$('romaji').onchange=e=>{st.o={...st.o,romaji:e.target.checked,t:Date.now()};save()};
$('xcopy').onclick=async()=>{const t=JSON.stringify(st);$('xcode').value=t;try{await navigator.clipboard.writeText(t);$('xmsg').textContent='Zkopírováno.'}catch(e){$('xcode').select();$('xmsg').textContent='Kód je v poli, zkopíruj ho ručně.'}};
$('xload').onclick=()=>{try{const b=JSON.parse($('xcode').value);if(!b||typeof b.i!=='object')throw 0;merge(st,b);save();tab();$('xcode').value='';$('xmsg').textContent='Postup je načtený.'}catch(e){$('xmsg').textContent='Tohle není platný kód. Zkopíruj ho na druhém zařízení znovu celý.'}};
const nm=k=>{const x=ALL[k];return x?(x.t==='k'?(x.kat?x.ch:x.h):k.startsWith('j:')?x.j:x.k):k};
const dlFile=async(name,data)=>{try{const d=await window.claude?.use?.('downloads');if(d){await d.save({filename:name,data});return 1}}catch(e){}try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download=name;document.body.append(a);a.click();a.remove();return 1}catch(e){return 0}};
const protocol=()=>{const L=lg.slice(-12),t=today(),wk=Object.entries(st.i).filter(([k])=>ALL[k]).map(([k,v])=>[nm(k),v.s,v.d-t]);
 const tx=[`PROTOKOL FUDE ${new Date().toLocaleDateString('cs-CZ')}, posledních ${L.length} pokusů`,...L.map(e=>`${nm(e.k)} · ${['obtahování','jen začátky','zpaměti'][e.m]} · ${e.r==='ok'?'ok':e.r==='bad'?'ŠPATNĚ':'bez hodnocení'} · opravy ${e.x} · ${Math.round(e.ms/1000)} s${e.e?.length?' · '+e.e.map(q=>`znak ${q.c+1} tah ${q.n+1}: ${q.w}`).join(' | '):''}`),'','Slabé položky (stupeň 0 až 1): '+(wk.filter(w=>w[1]<=1).map(w=>w[0]+' (stupeň '+w[1]+')').join(', ')||'žádné')].join('\n');
 return tx+'\n\nJSON:\n'+JSON.stringify({v:1,pozn:'s = tahy po znacích, body [x,y] 0-109; e = odmítnuté tahy; i = [položka, stupeň 0-5, dní do opakování]',l:L,i:wk})};
$('xlog').onclick=async()=>{const t=protocol();$('xlogcode').value=t;try{await navigator.clipboard.writeText(t);$('xlogmsg').textContent='Zkopírováno. Vlož to do chatu.'}catch(e){$('xlogcode').select();$('xlogmsg').textContent='Protokol je v poli, zkopíruj ho ručně.'}};
$('xlogdl').onclick=async()=>{const ok=await dlFile('fude-protokol-'+new Date().toISOString().slice(0,10)+'.json',protocol());$('xlogmsg').textContent=ok?'Pokus o stažení proběhl. Když se nic neuloží, použij kopírování.':'Stažení tady nejde, použij kopírování.'};
const go=h=>{if(location.hash.slice(1)===h)route();else location.hash=h};
function route(){if(!$('tabs').hidden)pos[T]=scrollY;stopAn();if($('theory').open)$('theory').close();const h=location.hash.slice(1);
 const s=LN.flatMap(steps).find(x=>x.key===h);
 if(s){const u=s.q.filter(e=>!qDone(e));return start(u.length?u:s.q,s)}
 if(LES[h]){const u=LES[h].filter(x=>!ok(x));return start((u.length?u:LES[h]).map(x=>({x,plan:'b',kan:false})))}
 if(h==='opakovani'){const q=due().map(k=>({x:ALL[k],plan:'m',kan:k.startsWith('j:')})).sort(()=>Math.random()-.5);if(q.length)return start(q)}
 ses=null;T=['znaky','slova','ja'].includes(h)?h:'cesta';show('tabs');tab();
 if(pos[T]!=null)scrollTo(0,pos[T]);else if(T==='cesta'){const n=document.querySelector('.node.now');if(n)scrollTo(0,n.getBoundingClientRect().top-innerHeight*.45)}}
addEventListener('hashchange',route);document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer){clearTimeout(timer);push()}});
route();
(window.requestIdleCallback||(f=>setTimeout(f,900)))(()=>audio(),{timeout:2500});
}
