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
const THEMES=[['telo','Tělo','体',0,8,'目'],['priroda','Příroda','自然',8,16,'山'],['zvirata','Zvířata','動物',16,22,'猫'],['jidlo','Jídlo','食べ物',22,28,'ご飯'],['cesta','Cesta','旅',28,34,'電車'],['doma','Doma','家',34,40,'傘']];
const ROM={};ROWS.forEach(([c,r])=>r.split(' ').forEach((x,i)=>ROM[c[i]]=x));
const kItem=(c,k)=>({t:'k',key:'k:'+(k?kata(c):c),h:c,ch:k?kata(c):c,r:ROM[c],kat:k});
const wItem=w=>({t:'w',key:'w:'+w.j,...w});
const LES={};
for(const s of 'hk')ROWS.forEach(([c],i)=>LES[s+i]=[...c].map(x=>kItem(x,s==='k')));
THEMES.forEach(t=>LES[t[0]]=W.slice(t[3],t[4]).map(wItem));
window.LESSONS.forEach(l=>LES['l'+l.n]=[...[...l.z].map(c=>kItem(c)),...l.s.map(j=>wItem(W.find(w=>w.j===j)))]);
const ALL={};Object.values(LES).flat().forEach(x=>{ALL[x.key]=x;if(x.t==='w')ALL['j:'+x.j]={...x,jk:true}});

/* ---------- ukládání: prohlížeč + účet ---------- */
const LS='fude-v1';let st={i:{},d:{},o:{romaji:true,script:'h',t:0}},db=null,doc=null,timer=0,busy=false;
const merge=(a,b)=>{if(!b||typeof b!=='object')return a;
 for(const k in b.i||{})if(ALL[k]&&(!a.i[k]||b.i[k].t>a.i[k].t))a.i[k]={s:+b.i[k].s||0,d:+b.i[k].d||0,t:+b.i[k].t||0};
 for(const k in b.d||{})a.d[k]=Math.max(a.d[k]||0,+b.d[k]||0);
 if(b.o&&(b.o.t||0)>(a.o.t||0))a.o={romaji:!!b.o.romaji,script:b.o.script==='k'?'k':'h',t:+b.o.t};return a};
try{merge(st,JSON.parse(localStorage.getItem(LS)||'null'))}catch(e){}
const readRemote=async()=>{const s=await doc.get();if(s.metadata?.fromCache)throw Error('cache');if(s.exists)merge(st,JSON.parse(s.data().v))};
const push=async()=>{if(!doc||busy)return;busy=true;try{await readRemote();await doc.set({v:JSON.stringify(st)});$('sync').textContent='Postup se ukládá k tvému účtu, uvidíš ho i na jiném zařízení.'}catch(e){$('sync').textContent='Uložení k účtu se teď nepovedlo, postup je zatím jen v tomto prohlížeči.'}busy=false};
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(st))}catch(e){}clearTimeout(timer);timer=setTimeout(push,1500)};
(async()=>{try{const u=await window.claude?.use('user'),d=await window.claude?.use('db');const id=u&&await u.id();if(!d||!id)return;doc=d.doc('data/users/'+id+'/fude');await push();try{localStorage.setItem(LS,JSON.stringify(st))}catch(e){}if(!$('home').hidden)home()}catch(e){}})();
const IV=[1,3,7,14,30];
const due=()=>Object.keys(st.i).filter(k=>ALL[k]&&st.i[k].d<=today());
const done=l=>l.filter(x=>st.i[x.key]?.s>0).length/l.length;

/* ---------- protokol pro kontrolu ---------- */
const LG='fude-log-v1';let lg=[],t0=0,errs=[];try{lg=JSON.parse(localStorage.getItem(LG)||'[]')}catch(e){}
const red=p=>p.filter((_,i)=>i%2===0||i===p.length-1).map(q=>[Math.round(q[0]),Math.round(q[1])]);
const slog=()=>{lg=lg.slice(-150);lg.forEach((x,i)=>{if(i<lg.length-12){delete x.s;(x.e||[]).forEach(q=>delete q.p)}});try{localStorage.setItem(LG,JSON.stringify(lg))}catch(e){}};

/* ---------- přehled ---------- */
const strip=p=>`<span class="strip" role="img" aria-label="Zpaměti ${Math.round(p*100)} %"><i style="width:${p*100}%"></i></span>`;
let heroT=[];
function home(){
 const t=today(),wd=(new Date().getDay()+6)%7,names=['po','út','st','čt','pá','so','ne'];
 $('week').innerHTML=names.map((n,i)=>{const on=st.d[t-wd+i]>0;return `<div><svg viewBox="0 0 22 46"><rect x="9" y="20" width="4" height="26" fill="light-dark(#fffaf0,#e9bfae)"/>${on?'<path d="M11 0C19 9 19 22 11 24C3 22 3 9 11 0Z" fill="#dd3a2a"/><path d="M11 9C15 14 15 21 11 22C7 21 7 14 11 9Z" fill="#fffaf0"/>':`<ellipse cx="11" cy="20" rx="4.500" ry="6" fill="light-dark(#1b2559,#f6c62d)"/>`}</svg>${i===wd?`<b>${n}</b>`:n}</div>`}).join('');
 const wk=names.filter((n,i)=>st.d[t-wd+i]>0).length;$('week').setAttribute('aria-label',`Tento týden psáno ${plur(wk,'den','dny','dní')}`);
 const q=due(),le=window.LESSONS.find(l=>done(LES['l'+l.n])<1),la=window.LESSONS.at(-1),cu=le||la,nx='l'+cu.n,L=LES[nx];let art;
 if(q.length){$('ht').textContent='Dnes k opakování';$('hp').textContent=plur(q.length,'položka čeká','položky čekají','položek čeká')+' na napsání zpaměti.';$('hb').textContent='Opakovat';$('hb').onclick=()=>go('opakovani');art=ALL[q[0]]}
 else{$('ht').textContent='Lekce '+cu.n;$('hp').textContent=le?`${cu.t}. ${plur(cu.z.length,'znak','znaky','znaků')} a ${plur(cu.s.length,'slovo','slova','slov')} z teorie a pracovního listu.`:'Lekci máš napsanou a dnes nic nečeká. Další přibude, až ji vytvoříme v chatu.';$('hb').textContent=!le?'Napsat znovu':done(L)?'Pokračovat':'Začít psát';$('hb').onclick=()=>go(nx);art=L.find(x=>!(st.i[x.key]?.s>0))||L[0]}
 heroArt(art);
 [...$('script').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===st.o.script));
 $('lessons').innerHTML=[...window.LESSONS].reverse().map(l=>`<button class="row les" data-go="l${l.n}"><h3>Lekce ${l.n}</h3><span>${l.t}</span><span class="jp" lang="ja">${l.z}</span><span class="jp ws" lang="ja">${l.s.map(j=>W.find(w=>w.j===j).k).join('　')}</span>${strip(done(LES['l'+l.n]))}</button>`).join('');
 const s=st.o.script;$('rows').innerHTML=ROWS.map(([c,r],i)=>`<button class="row" data-go="${s+i}"><span class="jp" lang="ja">${s==='k'?kata(c):c}</span><span>${r}</span>${strip(done(LES[s+i]))}</button>`).join('');
 $('themes').innerHTML=THEMES.map(x=>`<button class="label" data-go="${x[0]}">${pic(x[5])}<span class="cap"><h3>${x[1]}</h3><span class="jp" lang="ja">${x[2]}</span></span>${strip(done(LES[x[0]]))}</button>`).join('');
 $('romaji').checked=st.o.romaji}
const pic=j=>`<svg viewBox="0 0 100 100" style="background:${INK[PICS[j][0]]}" aria-hidden="true">${PICS[j][1]}</svg>`;
function heroArt(x){heroT.forEach(clearTimeout);heroT=[];const a=$('heroart');
 if(x.t==='w'){a.setAttribute('viewBox','0 0 100 100');a.style.background=INK[PICS[x.j][0]];a.innerHTML=PICS[x.j][1];return}
 a.setAttribute('viewBox','-4 0 117 109');a.style.background='#2a8c96';a.innerHTML=S[x.ch].map(d=>`<path d="${d}" class="model" style="stroke:#fffaf0;stroke-width:10"/>`).join('');animate([...a.children],heroT,650)}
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
let list=[],ix=0,mode=0,kan=false,cells=[],cur=0,miss=0,row=0,fin=false,review=false,res='',anT=[],showing=false;
const it=()=>list[ix],key=()=>kan?'j:'+it().j:it().key,chars=()=>{const x=it();return[...(x.t==='k'?x.ch:kan?x.j:x.k)]};
const say=x=>{const b=window.CLIPS?.[x.t==='k'?x.h:x.j];if(!b)return;say.a?.pause();say.a=new Audio('data:audio/mpeg;base64,'+b);say.a.play().catch(()=>{})};
function start(l,rev){list=l;ix=0;review=rev;$('home').hidden=true;$('prac').hidden=false;scrollTo(0,0);kan=false;
 if(!rev){const i=l.findIndex(x=>!(st.i[x.key]?.s>0));ix=i<0?0:i}load()}
function load(){if(it().j===it().k)kan=false;if(review)kan=!!it().jk;open()}
function open(m){t0=Date.now();errs=[];res='';mode=m??(review||st.i[key()]?.s>0?2:0);$('typew').hidden=true;$('typed').value='';reset();msg(mode===2?'Napiš to bez předlohy.':'Začni u červené tečky.')}
function reset(){stopAn();cells=chars().map(()=>[]);cur=0;miss=0;row=0;fin=false;$('stamp').toggleAttribute('hidden',true);draw()}
const msg=t=>$('msg').textContent=t;
function stopAn(){anT.forEach(clearTimeout);anT=[];showing=false}
const gridL='<path class="grid" d="M54.5 2V107M2 54.5H107"/>';
function draw(){
 const x=it(),cs=chars(),c=cs[cur],n=cells[cur].length,hide=mode===2&&!fin,M=model(c);
 $('pbar').style.width=(ix+(fin?1:0))/list.length*100+'%';$('count').textContent=`${ix+1} z ${list.length}`;
 $('card').className=x.t==='k'?'k':'';
 if(x.t==='w'){$('pic').style.background=INK[PICS[x.j][0]];$('pic').innerHTML=PICS[x.j][1];$('w1').textContent=hide&&!kan?'':x.k;$('w2').textContent=hide||x.j===x.k?'':x.j;$('w3').textContent=st.o.romaji?x.r:'';$('w4').textContent=x.c;$('mn').textContent=''}
 else{$('w1').textContent=hide?'':x.ch;$('w2').textContent='';$('w3').textContent=x.r+(x.h==='を'?' (wo)':x.h==='ぢ'||x.h==='づ'?' (řada d)':'');$('w4').textContent=hide?(x.kat?'katakana':'hiragana'):'';
  $('mn').textContent=hide?'':x.kat?(KN[x.ch]||`Hiragana: ${x.h}`):MN[x.h]||mark(x.h)}
 [...$('modes').children].forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===mode));
 $('thumbs').hidden=cs.length<2;$('thumbs').innerHTML=cs.map((k,i)=>`<button data-c="${i}" aria-label="Znak ${i+1}" aria-current="${i===cur}"><svg viewBox="0 0 109 109">${mode===0?S[k].map(d=>`<path class="model ghost" d="${d}"/>`).join(''):''}${cells[i].map(p=>`<path class="ink" d="${brush(p)}" stroke="var(--ink)" stroke-width="2"/>`).join('')}</svg></button>`).join('');
 let h=gridL;if(mode===0)h+=S[c].map(d=>`<path class="model ghost" d="${d}"/>`).join('');
 h+=cells[cur].map((p,i)=>`<path class="model ok" d="${S[c][i]}"/>`).join('')+cells[cur].map(p=>`<path class="ink" d="${brush(p)}"/>`).join('');
 if(mode<2&&n<M.length){const q=M[n].p[0];h+=`<circle class="dot" cx="${q[0]}" cy="${q[1]}" r="4"/><text class="num" x="${q[0]}" y="${q[1]+1.8}">${n+1}</text>`}
 $('pad').innerHTML=h+'<path id="live" class="ink"/>';
 const kb=$('t-kan');kb.hidden=x.t==='k'||x.j===x.k;kb.textContent=kan?'Kana':'Kandži';
 $('t-type').hidden=x.t==='k';$('t-undo').disabled=!n;
 $('prev').disabled=!ix;$('next').textContent=!fin?(ix<list.length-1?'Přeskočit':'Ukončit'):mode<2?'Teď zpaměti':res==='bad'?'Zkusit znovu':ix<list.length-1?'Další':'Hotovo'}
const mark=h=>{const b=h.normalize('NFD');return b.length>1?`${b[0]} ${b[1]==='゙'?'se dvěma čárkami (dakuten)':'s kroužkem (handakuten)'}, které mění výslovnost.`:''};
function finish(){fin=true;const k=key(),o=st.i[k],t=today();st.d[t]=(st.d[t]||0)+1;
 if(mode<2){if(!o)st.i[k]={s:0,d:t+1,t:Date.now()};res='';msg('Obtaženo. Teď si to vybav bez předlohy.')}
 else{const total=chars().reduce((a,c)=>a+S[c].length,0),good=miss<=Math.max(1,Math.floor(total/6));
  if(good){let s=o?.s||0,d=o?.d||0;if(!s||d<=t){s=Math.min(s+1,5);d=t+IV[s-1]}st.i[k]={s,d,t:Date.now()};const z=d-t;res='ok';$('stamp').toggleAttribute('hidden',false);msg((miss?'Dobře, jen s jednou či dvěma opravami. ':'Bez chyby. ')+(z===1?'Vrátí se zítra.':`Vrátí se za ${plur(z,'den','dny','dní')}.`))}
  else{st.i[k]={s:0,d:t+1,t:Date.now()};res='bad';msg(`${plur(miss,'oprava','opravy','oprav')}. Ještě to nesedí, zkus to hned znovu. Vrátí se i zítra.`)}}
 lg.push({t:Date.now(),k:key(),m:mode,r:mode<2?'trace':res,x:miss,ms:Date.now()-t0,s:cells.map(c=>c.map(p=>red(resample(p).p))),e:errs});slog();save();say(it());draw()}
function accept(p){const cs=chars();cells[cur].push(p);row=0;msg('');
 if(cells[cur].length===S[cs[cur]].length){const nx=cells.findIndex((x,i)=>x.length<S[cs[i]].length);if(nx<0){finish();return}draw();const at=ix;anT.push(setTimeout(()=>{if(ix===at&&!fin){cur=nx;draw()}},450))}else draw()}
function hint(all){if(fin)return;stopAn();draw();const c=chars()[cur],n=cells[cur].length;if(n>=S[c].length)return;if(mode===2)miss+=all?2:0;
 showing=true;const g=document.createElementNS(NS,'g');g.innerHTML=S[c].slice(n,all?99:n+1).map(d=>`<path class="model anim" d="${d}"/>`).join('');$('pad').append(g);animate([...g.children],anT,600,()=>{showing=false;draw()})}
let pts=null,pid=0;
const at=e=>{const r=$('pad').getBoundingClientRect();return[(e.clientX-r.left)/r.width*109,(e.clientY-r.top)/r.height*109]};
$('pad').addEventListener('pointerdown',e=>{if(pts||fin||e.button)return;e.preventDefault();if(showing){stopAn();draw()}if(cells[cur].length>=S[chars()[cur]].length)return;pts=[at(e)];pid=e.pointerId;try{$('pad').setPointerCapture(pid)}catch(x){}});
$('pad').addEventListener('pointermove',e=>{if(!pts||e.pointerId!==pid)return;for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){const p=at(q);if(dist(p,pts.at(-1))>.7)pts.push(p)}$('live').setAttribute('d',brush(pts))});
const up=e=>{if(!pts||e.pointerId!==pid)return;const p=pts;pts=null;if(e.type==='pointercancel'||p.length<3){draw();if(p.length<3)msg('Táhni prstem nebo perem, ťuknutí nestačí.');return}
 const r=judge(p,chars()[cur],cells[cur].length);if(!r)return accept(p);miss++;row++;errs.push({c:cur,n:cells[cur].length,w:r,p:red(resample(p).p)});msg(r);draw();const b=document.createElementNS(NS,'path');b.setAttribute('class','bad');b.setAttribute('d',brush(p));$('pad').append(b);if(row>=2)anT.push(setTimeout(()=>hint(false),450))};
$('pad').addEventListener('pointerup',up);$('pad').addEventListener('pointercancel',up);
$('modes').onclick=e=>{const b=e.target.closest('button');if(b)open(+b.dataset.m)};
$('thumbs').onclick=e=>{const b=e.target.closest('button');if(b){stopAn();cur=+b.dataset.c;draw()}};
$('t-hint').onclick=()=>hint(true);
$('t-undo').onclick=()=>{if(fin)return reset();stopAn();cells[cur].pop();msg('');draw()};
$('t-clear').onclick=()=>{const m=mode===2&&!fin?miss:0;res='';reset();miss=m;msg('')};
$('t-kan').onclick=()=>{kan=!kan;open(mode)};
$('t-type').onclick=()=>{$('typew').hidden=!$('typew').hidden;if(!$('typew').hidden)$('typed').focus()};
const norm=s=>s.trim().toLowerCase().replace(/si/g,'shi').replace(/ti/g,'chi').replace(/tu/g,'tsu').replace(/zi/g,'ji').replace(/([st])y/g,(m,a)=>a==='s'?'sh':'ch').replace(/nn$/,'n').replace(/nns/,'ns');
$('typew').onsubmit=e=>{e.preventDefault();const x=it(),v=$('typed').value.trim();if(!v)return;const ok=v===x.k||v===x.j||v===kata(x.k)||norm(v)===x.r;if(ok){say(x);msg('Správně napsáno.');$('typed').value=''}else msg('To nesedí. Poslechni si slovo a zkus to znovu.')};
$('snd').onclick=()=>say(it());
$('prev').onclick=()=>{if(ix){ix--;load();say(it())}};
$('next').onclick=()=>{if(fin&&mode<2)return open(2);if(fin&&res==='bad')return open(2);if(ix<list.length-1){ix++;load();say(it())}else go('')};
$('close').onclick=()=>go('');
$('home').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});
$('script').onclick=e=>{const b=e.target.closest('button');if(b){st.o={...st.o,script:b.dataset.s,t:Date.now()};save();home()}};
$('romaji').onchange=e=>{st.o={...st.o,romaji:e.target.checked,t:Date.now()};save()};
let sy=0;
$('xcopy').onclick=async()=>{const t=JSON.stringify(st);$('xcode').value=t;try{await navigator.clipboard.writeText(t);$('xmsg').textContent='Zkopírováno.'}catch(e){$('xcode').select();$('xmsg').textContent='Kód je v poli, zkopíruj ho ručně.'}};
$('xload').onclick=()=>{try{const b=JSON.parse($('xcode').value);if(!b||typeof b.i!=='object')throw 0;merge(st,b);save();home();$('xcode').value='';$('xmsg').textContent='Postup je načtený.'}catch(e){$('xmsg').textContent='Tohle není platný kód. Zkopíruj ho na druhém zařízení znovu celý.'}};
const nm=k=>{const x=ALL[k];return x?(x.t==='k'?(x.kat?x.ch:x.h):k.startsWith('j:')?x.j:x.k):k};
const dlFile=async(name,data)=>{try{const d=await window.claude?.use?.('downloads');if(d){await d.save({filename:name,data});return 1}}catch(e){}try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download=name;document.body.append(a);a.click();a.remove();return 1}catch(e){return 0}};
const protocol=()=>{const L=lg.slice(-12),t=today(),wk=Object.entries(st.i).filter(([k])=>ALL[k]).map(([k,v])=>[nm(k),v.s,v.d-t]);
 const tx=[`PROTOKOL FUDE ${new Date().toLocaleDateString('cs-CZ')}, posledních ${L.length} pokusů`,...L.map(e=>`${nm(e.k)} · ${['obtahování','jen začátky','zpaměti'][e.m]} · ${e.r==='ok'?'ok':e.r==='bad'?'ŠPATNĚ':'bez hodnocení'} · opravy ${e.x} · ${Math.round(e.ms/1000)} s${e.e?.length?' · '+e.e.map(q=>`znak ${q.c+1} tah ${q.n+1}: ${q.w}`).join(' | '):''}`),'','Slabé položky (stupeň 0 až 1): '+(wk.filter(w=>w[1]<=1).map(w=>w[0]+' (stupeň '+w[1]+')').join(', ')||'žádné')].join('\n');
 return tx+'\n\nJSON:\n'+JSON.stringify({v:1,pozn:'s = tahy po znacích, body [x,y] 0-109; e = odmítnuté tahy; i = [položka, stupeň 0-5, dní do opakování]',l:L,i:wk})};
$('xlog').onclick=async()=>{const t=protocol();$('xlogcode').value=t;try{await navigator.clipboard.writeText(t);$('xlogmsg').textContent='Zkopírováno. Vlož to do chatu.'}catch(e){$('xlogcode').select();$('xlogmsg').textContent='Protokol je v poli, zkopíruj ho ručně.'}};
$('xlogdl').onclick=async()=>{const ok=await dlFile('fude-protokol-'+new Date().toISOString().slice(0,10)+'.json',protocol());$('xlogmsg').textContent=ok?'Pokus o stažení proběhl. Když se nic neuloží, použij kopírování.':'Stažení tady nejde, použij kopírování.'};
const go=h=>{if(location.hash.slice(1)===h||(!h&&!location.hash))route();else location.hash=h||'prehled'};
function route(){stopAn();if(!$('home').hidden)sy=scrollY;const h=location.hash.slice(1);if(LES[h])return start(LES[h],false);
 if(h==='opakovani'){const q=due().map(k=>ALL[k]).sort(()=>Math.random()-.5);if(q.length)return start(q,true)}
 $('prac').hidden=true;$('home').hidden=false;home();scrollTo(0,sy)}
addEventListener('hashchange',route);document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer){clearTimeout(timer);push()}});
route();
}
