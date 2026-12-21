{
const $=id=>document.getElementById(id), S=window.STROKES, NS='http://www.w3.org/2000/svg';
const today=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
const kata=s=>[...s].map(c=>c>='ぁ'&&c<='ん'?String.fromCharCode(c.charCodeAt(0)+96):c).join('');
const plur=(n,a,b,c)=>n+' '+(n===1?a:n>1&&n<5?b:c);

/* ---------- obsah ---------- */
const ROWS=[['あいうえお','a i u e o'],['かきくけこ','ka ki ku ke ko'],['さしすせそ','sa shi su se so'],['たちつてと','ta chi tsu te to'],['なにぬねの','na ni nu ne no'],['はひふへほ','ha hi fu he ho'],['まみむめも','ma mi mu me mo'],['やゆよ','ya yu yo'],['らりるれろ','ra ri ru re ro'],['わをん','wa o n'],['がぎぐげご','ga gi gu ge go'],['ざじずぜぞ','za ji zu ze zo'],['だぢづでど','da ji zu de do'],['ばびぶべぼ','ba bi bu be bo'],['ぱぴぷぺぽ','pa pi pu pe po']];
const MN={'あ':'Řekni „ááá“: doktor ti maluje křížek a pod něj velkou smyčku.','い':'Dvě tyčky vedle sebe, jako „ii“. Levá je delší a dole má háček.','う':'Hlava skloněná pod čárkou. Oblouk se vyklene doprava a teprve dole se stočí doleva.','え':'Pták volá „éé“: nahoře hlava, dole dlouhý ocas.','お':'„Ó!“ Kolem sloupku se motá kroužek, vpravo nahoře je čárka navíc.','か':'Kapka: čárka vpravo nahoře je kapka.','き':'Klíč: dvě příčky jsou jeho zuby.','く':'Kukačka otevírá zobák doprava: ku-ku!','け':'Kečupová lahev: vlevo svislá stěna, vpravo štítek.','こ':'Koleje: dvě vodorovné čáry pod sebou.','さ':'Samuraj s jedním mečem. Od き se liší tím, že má jen jednu příčku.','し':'Háček na udici ve vodě. Ššš, ať nevyplašíš ryby.','す':'Suk na provaze: visí z tyče a uprostřed má smyčku.','せ':'Sedačka z boku: opěradlo, sedák a nohy.','そ':'Sólo sjezd na lyžích: cik, cak a dole oblouk.','た':'Najdeš v něm latinské t a vedle malé a: ta.','ち':'Připomíná pětku. Čí je ta pětka?','つ':'Cunami: jedna velká vlna se převaluje.','て':'Teče voda: nahoře trubka, proud se stáčí dolů.','と':'Torero se prohýbá, shora na něj míří roh.','な':'Námořnický uzel: kříž, čárka a dole smyčka.','に':'Nit: vlevo jehla, vpravo dva kousky nitě.','ぬ':'Nudle zamotaná do smyčky. Znak め tu smyčku na konci nemá.','ね':'Neposedná kočka u sloupku, ocas stočený do smyčky.','の':'Jako zákazová značka: kolečko s čárou. Anglicky „no“.','は':'Hasič: vlevo tyč, vpravo hadice se smyčkou.','ひ':'Hihňající se pusa od ucha k uchu.','ふ':'Hora Fudži s obláčky po stranách.','へ':'Hezký kopec: krátké stoupání, dlouhé klesání.','ほ':'Hotel o patro vyšší než は: má nahoře čárku navíc.','ま':'Máma: dvě příčky jsou paže, smyčka dole sukně.','み':'Míša slaví 21. Tvar připomíná číslo 21.','む':'Kráva dělá „mú“: smyčka je čumák, čárka vpravo ucho.','め':'Oko s řasou; „me“ japonsky opravdu znamená oko. Na konci nemá smyčku, tu má ぬ.','も':'Mořská udice: háček し se dvěma návnadami.','や':'Jak s rohy skloněnými k útoku.','ゆ':'„Jů!“ Ryba vyskočila z vody.','よ':'Jojo: provázek a dole smyčka.','ら':'Rapper v kšiltovce, hrbí se nad mikrofonem.','り':'Rivalové stojí proti sobě: kratší a delší.','る':'Ruleta: dráha končí smyčkou s kuličkou.','れ':'Jako ね, jen konec vykopne ven: rekord!','ろ':'Jako る, ale bez kuličky. Rohlík, ze kterého někdo ukousl.','わ':'Wattová žárovka: vpravo kulaté bříško. Nemá smyčku jako ね.','を':'V přepisu se píše i „wo“, vyslovuje se „o“. Používá se jen jako částice předmětu.','ん':'Vypadá jako psací n. Jediná souhláska, která stojí sama.'};
const KN={'シ':'Dvě čárky pod sebou, dlouhý tah jde zdola nahoru. U ツ je to naopak.','ツ':'Dvě čárky vedle sebe, dlouhý tah jde shora dolů. U シ je to naopak.','ソ':'Čárka stojí svisle, dlouhý tah jde shora dolů. U ン jde zdola nahoru.','ン':'Čárka leží, dlouhý tah jde zdola nahoru. U ソ jde shora dolů.'};
Object.assign(MN,{'っ':'Malé つ se nečte samo: zdvojí následující souhlásku a před ní je krátká pauza (きっぷ = kippu).','ゃ':'Malé や vpravo dole: splyne s předchozím znakem do jedné slabiky (きゃ = kya).','ゅ':'Malé ゆ vpravo dole: しゅ = shu, じゅ = ju.','ょ':'Malé よ vpravo dole: きょ = kyo, ちょ = cho.'});
Object.assign(KN,{'ア':'„Á, sekera!“ Nahoře čepel, dolů visí topůrko.','イ':'Indián s oštěpem: šikmý oštěp a rovná postava.','ウ':'Ubrus na stole a nahoře svíčka. Bez svíčky je to ワ.','エ':'„E, to je těžké!“ Ocelový nosník: dvě příčky a svislice.','オ':'Operní pěvec rozpažil a vykročil doleva: „óó!“','カ':'Jako hiraganové か, jen bez kapky vpravo.','キ':'Klíč jako hiraganové き, jen bez spodního oblouku.','ク':'Kuchařská čepice nakřivo: krátký tah a vedle něj dlouhý lomený.','ケ':'Nakloněné písmeno K: ke.','コ':'Kostka, které chybí levá stěna.','サ':'Sáňky: jedna příčka leží přes dvě svislé nohy.','ス':'Sukně: nahoře pas, dole se rozevírá do stran.','セ':'Skoro jako hiraganové せ, jen bez prostřední čárky.','タ':'Tajná kapsa: ク s čárkou schovanou uvnitř.','チ':'Čiperný panáček: nahoře čepice, rozpažené ruce, noha se stáčí doleva.','テ':'Telegrafní sloup: nahoře dvě příčky, sloup se dole stáčí doleva.','ト':'Totem s jednou rukou vpravo.','ナ':'Nářadí: nůž na prkně. Od メ se liší rovnou vodorovnou čárou.','ニ':'Nitě natažené nad sebou, horní je kratší. Stejné dvě čárky má vpravo i に.','ヌ':'Nudle na hůlkách: krátká čárka protíná dlouhý tah. U ス se nekříží.','ネ':'Neposedný drak na provázku: nahoře hlava, dole provázek a dva ocásky.','ノ':'Nos z profilu: jediný šikmý tah zprava shora doleva dolů.','ハ':'Hala se střechou: dvě čáry, které se nahoře nedotýkají.','ヒ':'Hihňající se obličej z boku: čárka je nos, oblouk pod ní brada.','フ':'Fučí vítr a vlajka se ohýbá: jeden lomený tah.','ヘ':'Hezký kopec, skoro stejný jako hiraganové へ.','ホ':'Holý stromek: kříž a po stranách dvě větvičky.','マ':'Mávající ruka: lomený tah a čárka v koutku.','ミ':'Tři čárky pod sebou. Tři kusy se japonsky řeknou みっつ (mittsu).','ム':'Můra se složenými křídly: úhel a čárka vpravo.','メ':'Meče zkřížené do X.','モ':'Mořská udice jako も, jen s rovnými příčkami.','ヤ':'Jako hiraganové や bez horní čárky: jak s rohy.','ユ':'Jumbo na ranveji: dlouhá čára dole je dráha, nad ní lomený tah.','ヨ':'Obrácené písmeno E: „jo, je to naopak“.','ラ':'Rameno jeřábu: krátká čára nahoře, pod ní フ.','リ':'Rivalové jako v り, jen se vůbec nedotýkají: kratší a delší.','ル':'Rozběhnuté nohy: levá se stáčí doleva, pravá vykopne nahoru doprava.','レ':'Revers saka: tah dolů a ostře nahoru doprava.','ロ':'Rohy má čtyři: obyčejný čtverec.','ワ':'Sklenka na víno (ワイン, wain). Jako ウ, jen bez čárky nahoře.','ャ':'Malé ヤ vpravo dole: シャ = sha.','ュ':'Malé ユ vpravo dole: ジュ = ju.','ョ':'Malé ヨ vpravo dole: ショ = sho.','ッ':'Malé ツ se nečte samo: zdvojí následující souhlásku (コップ = koppu).'});
const W=window.WORDS.map(([k,j,r,c])=>({k,j,r,c}));
const THEMES=[['telo','Tělo','体',0,8,'目'],['priroda','Příroda','自然',8,16,'山'],['zvirata','Zvířata','動物',16,22,'猫'],['jidlo','Jídlo','食べ物',22,28,'ご飯'],['cestovani','Cestování','旅',28,34,'電車'],['doma','Doma','家',34,40,'傘']];
const ROM={};ROWS.forEach(([c,r])=>r.split(' ').forEach((x,i)=>ROM[c[i]]=x));
ROM['っ']='malé tsu';ROM['ゃ']='ya';ROM['ゅ']='yu';ROM['ょ']='yo';Object.keys(ROM).forEach(c=>{ROM[kata(c)]=ROM[c]});
ROWS.slice(10).forEach(([r])=>[...r].forEach(h=>{const c=kata(h),d=h.normalize('NFD');if(!KN[c])KN[c]='Znak '+kata(d[0])+' s '+(d[1]==='゙'?'dvěma čárkami (dakuten)':'kroužkem (handakuten)')+'. Čte se '+ROM[h]+'.'}));
const kItem=(c,k)=>({t:'k',key:'k:'+(k?kata(c):c),h:c,ch:k?kata(c):c,r:ROM[c],kat:k});
const zs=l=>[...l.z].map(c=>l.kt?kata(c):c),kI=c=>c>='ァ'&&c<='ヶ'?kItem(String.fromCharCode(c.charCodeAt(0)-96),true):kItem(c);
const wItem=w=>({t:'w',key:'w:'+w.j,...w});
const LES={};
for(const s of 'hk')ROWS.forEach(([c],i)=>LES[s+i]=[...c].map(x=>kItem(x,s==='k')));
THEMES.forEach(t=>LES[t[0]]=W.slice(t[3],t[4]).map(wItem));
window.LESSONS.forEach(l=>LES['l'+l.n]=[...zs(l).map(c=>kI(c)),...l.s.map(j=>wItem(W.find(w=>w.j===j)))]);
const ALL={};Object.values(LES).flat().forEach(x=>{ALL[x.key]=x;if(x.t==='w')ALL['j:'+x.j]={...x,jk:true}});
/* částice: mezera ve větě z lekce. Na konci です buď か, nebo nic; uprostřed は, の, も */
const NIC='bez částice',KNOWN=new Set([...W.map(w=>w.k),'わたし','＊']),CLOZE={},CRAW=[];
window.LESSONS.forEach(l=>[...(l.g||[]).map(g=>[g[0],g[2]]),...(l.d||[]).map(d=>[d[1],d[2]])].forEach(([jp,cz])=>{if(jp.includes('…'))return;const tk=jp.split(' ').filter(Boolean);
 tk.forEach((t,ti)=>{const b=t.replace(/[。、？！]+$/,''),tail=t.slice(b.length);let p=null,stem=b,mid=false;if(/ですか$/.test(b)){p='か';stem=b.slice(0,-1)}else if(/です$/.test(b))p=NIC;else if('はもの'.includes(b.slice(-1))&&KNOWN.has(b.slice(0,-1))){p=b.slice(-1);stem=b.slice(0,-1);mid=true}
  if(p)CRAW.push({t:'c',key:'c:'+jp+'|'+ti,toks:tk,ti,stem,tail,p,mid,cz,src:jp,n:l.n,k:jp.replace(/ /g,'').replace('＊','…')})})}));
const PIN={};CRAW.forEach(x=>{const q=x.mid?x.p:'end';if(x.p!==NIC)PIN[q]=Math.min(PIN[q]||1e9,x.n)});
const midP=n=>['は','の','も'].filter(p=>PIN[p]<=n),endOk=n=>PIN.end<=n;
window.LESSONS.forEach(l=>{const L=CRAW.filter(x=>x.n===l.n&&!ALL[x.key]&&(x.mid?midP(l.n).length>1:endOk(l.n))),nw=midP(l.n).at(-1),m=L.filter(x=>x.mid).sort((a,b)=>(b.p===nw)-(a.p===nw)),e=L.filter(x=>!x.mid),ek=e.filter(x=>x.p==='か'),en=e.filter(x=>x.p===NIC),E=[];while(ek.length||en.length){if(ek.length)E.push(ek.shift());if(en.length)E.push(en.shift())}
 CLOZE[l.n]=[...m.slice(0,4),...E].slice(0,6);CLOZE[l.n].forEach(x=>ALL[x.key]=x)});
const PN={'は':'は jako částice se čte wa a označuje téma věty','も':'も znamená také a nahrazuje は','の':'の spojuje dvě podstatná jména: A の B je B, které patří A','か':'か na konci dělá z věty otázku',[NIC]:'oznamovací věta končí です bez か'};
/* podobné znaky, cvičí se ve dvojicích */
const PAIRS=['さき','さち','ぬめ','ねれ','ねわ','れわ','るろ','はほ','ほま','けは','たな','あお','あめ','いり','いこ','こに','うつ','くへ','シツ','ソン','シン','ソリ','クタ','ウワ','コユ','チテ','ヌス','ノメ'];
const TS=window.TESTS||[],STO=window.STORIES||[];

/* ---------- ukládání: prohlížeč + účet ---------- */
const LS=window.FUDE_LS||'fude-v1';let st={i:{},k:{},d:{},c:{},x:{},xd:{},sets:{},pp:{},ts:{},gs:{},dc:{},o:{romaji:true,script:'h',t:0}},db=null,doc=null,timer=0,busy=false;
const merge=(a,b)=>{if(!b||typeof b!=='object')return a;
 for(const k in b.i||{})if(ALL[k]&&(!a.i[k]||b.i[k].t>a.i[k].t))a.i[k]={s:+b.i[k].s||0,d:+b.i[k].d||0,t:+b.i[k].t||0};
 for(const k in b.k||{}){const q=k.indexOf('|');if(q===1&&'rlm'.includes(k[0])&&ALL[k.slice(2)]&&(!a.k[k]||b.k[k].t>a.k[k].t))a.k[k]={s:+b.k[k].s||0,d:+b.k[k].d||0,t:+b.k[k].t||0}}
 for(const k in b.x||{})if('rlmw'.includes(k)&&k.length===1)a.x[k]=Math.max(a.x[k]||0,+b.x[k]||0);
 for(const k in b.xd||{})a.xd[k]=Math.max(a.xd[k]||0,+b.xd[k]||0);
 for(const k in b.sets||{}){const v=b.sets[k];if(v&&(!a.sets[k]||v.t>a.sets[k].t))a.sets[k]={n:String(v.n||'').slice(0,40),i:(v.i||[]).filter(i=>ALL[i]),t:+v.t||0,del:!!v.del}}
 for(const k in b.d||{})a.d[k]=Math.max(a.d[k]||0,+b.d[k]||0);
 for(const k in b.pp||{}){const v=b.pp[k];if(/^p:..$/.test(k)&&v&&(!a.pp[k]||v.t>a.pp[k].t))a.pp[k]={n:+v.n||0,ok:+v.ok||0,t:+v.t||0}}
 for(const k in b.gs||{})if(['pexeso','rychle','retez'].includes(k)&&+b.gs[k]>0)a.gs[k]=k==='pexeso'?Math.min(a.gs[k]||1e9,+b.gs[k]):Math.max(a.gs[k]||0,+b.gs[k]);
 for(const k in b.dc||{})if(+k>today()-8&&b.dc[k]&&typeof b.dc[k]==='object'){const o=a.dc[k]||={};for(const q in b.dc[k])if('wqgpobr'.includes(q)&&q.length===1)o[q]=Math.max(o[q]||0,+b.dc[k][q]||0)}
 for(const k in b.ts||{})if(/^\d+$/.test(k))a.ts[k]=Math.max(a.ts[k]||0,Math.min(100,+b.ts[k]||0));
 for(const k in b.c||{})if(/^(l\d+-([abmsjrvdc]|done)|mig2|[ts]\d+)$/.test(k)&&+b.c[k])a.c[k]=Math.min(a.c[k]||1e9,+b.c[k]);
 if(b.o&&(b.o.t||0)>(a.o.t||0))a.o={romaji:!!b.o.romaji,furi:b.o.furi!==false,kj:!!b.o.kj,script:b.o.script==='k'?'k':'h',voice:b.o.voice==='mei'?'mei':'tel',t:+b.o.t};return a};
try{merge(st,JSON.parse(localStorage.getItem(LS)||'null'))}catch(e){}
// postup z náhledu (prosinec 2026) se jednou přelije do aplikace
if(!window.FUDE_LS)try{const n=localStorage.getItem('fude-nahled-v1');if(n){merge(st,JSON.parse(n));const l=JSON.parse(localStorage.getItem('fude-nahled-v1-log')||'[]'),old=JSON.parse(localStorage.getItem('fude-log-v1')||'[]'),T=new Set(old.map(x=>x.t));localStorage.setItem('fude-log-v1',JSON.stringify([...old,...l.filter(x=>!T.has(x.t))].sort((a,b)=>a.t-b.t).slice(-150)));localStorage.setItem(LS,JSON.stringify(st));localStorage.removeItem('fude-nahled-v1');localStorage.removeItem('fude-nahled-v1-log')}}catch(e){}
const readRemote=async()=>{const s=await doc.get();if(s.metadata?.fromCache)throw Error('cache');if(s.exists)merge(st,JSON.parse(s.data().v))};
const push=async()=>{if(!doc||busy)return;busy=true;try{await readRemote();await doc.set({v:JSON.stringify(st)});$('sync').textContent='Postup se ukládá k tvému účtu, uvidíš ho i na jiném zařízení.'}catch(e){$('sync').textContent='Uložení k účtu se teď nepovedlo, postup je zatím jen v tomto prohlížeči.'}busy=false};
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(st))}catch(e){}clearTimeout(timer);timer=setTimeout(push,1500)};
(async()=>{try{const u=await window.claude?.use('user'),d=await window.claude?.use('db');const id=u&&await u.id();if(!d||!id)return;doc=d.doc('data/users/'+id+'/fude');await push();try{localStorage.setItem(LS,JSON.stringify(st))}catch(e){}if(!$('tabs').hidden)tab()}catch(e){}})();
try{navigator.storage?.persist?.()}catch(e){}
const IV=[1,3,7,14,30];
const XP=(sk,n)=>{st.x[sk]=(st.x[sk]||0)+n;const t=today();st.xd[t]=(st.xd[t]||0)+n;if(ses)ses.xp=(ses.xp||0)+n;if(sk!=='w'||n!==20)dchk()};
/* ---------- denní výzvy ---------- */
const CHAL=[['w',8,'Napiš zpaměti 8 znaků nebo slov'],['q',15,'Odpověz správně na 15 otázek'],['g',1,'Zahraj si jednu hru'],['p',10,'Poslechni si 10 položek na procházce'],['o',10,'Zopakuj 10 položek']];
const daily=()=>{const t=today();let r=t*9301+49297;const rnd=()=>(r=(r*9301+49297)%233280)/233280,L=CHAL.map(c=>[rnd(),c]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).slice(0,2);return[['x',60,'Získej 60 XP'],...L]};
const dval=(k,t=today())=>k==='x'?st.xd[t]||0:(st.dc[t]||{})[k]||0;
const dc=(k,n=1)=>{const t=today();(st.dc[t]||={})[k]=(st.dc[t][k]||0)+n;dchk()};
const dchk=()=>{const t=today(),o=st.dc[t]||={};if(!o.b&&daily().every(([k,n])=>dval(k)>=n)){o.b=1;XP('w',20);dchk.new=1}};
const lvl=x=>Math.floor(Math.sqrt((x||0)/40))+1;
const xtot=()=>Object.values(st.x).reduce((a,b)=>a+b,0);
const rec=(s,k)=>s==='w'?st.i[k]:st.k[s+'|'+k];
const bump=(o,good)=>{const t=today();if(!good)return{s:0,d:t+1,t:Date.now()};let s=o?.s||0,d=o?.d||0;if(!s||d<=t){s=Math.min(s+1,5);d=t+IV[s-1]}return{s,d,t:Date.now()}};
const due=()=>[...Object.keys(st.i).filter(k=>ALL[k]&&st.i[k].d<=today()).map(k=>['w',k]),...Object.keys(st.k).filter(k=>ALL[k.slice(2)]&&st.k[k].d<=today()).map(k=>[k[0],k.slice(2)])];
/* položka přijde v opakování jen jednou, v nejslabší dovednosti; při shodě v té nejtěžší */
const HARD='wmlr',RV=20;
const dueI=()=>{const m=new Map;due().forEach(([q,k])=>{if(!m.has(k))m.set(k,[]);m.get(k).push(q)});return[...m].map(([k,Q])=>{Q.sort((a,b)=>(rec(a,k)?.s||0)-(rec(b,k)?.s||0)||HARD.indexOf(a)-HARD.indexOf(b));const o=rec(Q[0],k);return{k,s:Q[0],lv:o.s,d:o.d}}).sort((a,b)=>a.lv-b.lv||a.d-b.d)};
const credit=(q,k)=>{const x=ALL[k],t=today();if(!x)return;const E=q==='w'?'rl':q==='m'?'lr':q==='l'&&x.t==='w'?'r':'';for(const e of E){const o=st.k[e+'|'+k];if(o&&o.d<=t)st.k[e+'|'+k]=bump(o,true)}};
const PQ={r:'r',l:'l',lb:'l',v:'m',c:'r'},isQ=p=>p in PQ||p==='d'||p==='p';
const done=l=>l.filter(x=>st.i[x.key]?.s>0).length/l.length;

/* ---------- protokol pro kontrolu ---------- */
const LG=window.FUDE_LS?window.FUDE_LS+'-log':'fude-log-v1';let lg=[],t0=0,errs=[];try{lg=JSON.parse(localStorage.getItem(LG)||'[]')}catch(e){}
const red=p=>p.filter((_,i)=>i%2===0||i===p.length-1).map(q=>[Math.round(q[0]),Math.round(q[1])]);
const slog=()=>{lg=lg.slice(-150);lg.forEach((x,i)=>{if(i<lg.length-12){delete x.s;(x.e||[]).forEach(q=>delete q.p)}});try{localStorage.setItem(LG,JSON.stringify(lg))}catch(e){}};

/* ---------- kresby ---------- */
const svg=(vb,b,c='')=>`<svg viewBox="${vb}" class="${c}" aria-hidden="true">${b}</svg>`;
const ln=(d,s,w)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const daruma=(eyes,c='')=>{const I='#1b2559',R='#e2402f',D='#b02a1d',Wh='#fffaf0',Y='#f6c62d';
 return svg('0 0 120 120',`<path d="M60 6C92 6 112 34 112 68C112 100 92 116 60 116C28 116 8 100 8 68C8 34 28 6 60 6Z" fill="${R}"/><path d="M86 13C103 24 112 45 112 68C112 100 92 116 60 116C88 108 102 84 100 56C99 38 94 23 86 13Z" fill="${D}"/><path d="M60 26C84 26 96 38 96 54C96 72 80 80 60 80C40 80 24 72 24 54C24 38 36 26 60 26Z" fill="${Wh}"/>`+ln('M30 42C34 32 46 32 54 40M90 42C86 32 74 32 66 40',I,6)+[43,77].map((x,i)=>`<circle cx="${x}" cy="54" r="10" fill="#fff" stroke="${I}" stroke-width="3"/>`+(eyes>i?`<g class="eye${i}"><circle cx="${x+1}" cy="54" r="5.5" fill="${I}"/><circle cx="${x+3}" cy="52" r="1.7" fill="#fff"/></g>`:'')).join('')+ln('M54 70Q60 75 66 70',R,4)+ln('M30 64Q32 72 40 74M90 64Q88 72 80 74',I,4)+ln('M44 92Q60 84 76 92M40 101Q60 92 80 101',Y,4),c)};
const match=on=>svg('0 0 42 94','<rect x="17" y="30" width="8" height="62" rx="2" fill="#fff1d6"/><rect x="21" y="30" width="4" height="62" rx="2" fill="#d8bf90"/>'+(on?'<path d="M21 0C37 14 38 34 21 38C4 34 5 14 21 0Z" fill="#e2402f"/><path d="M21 13C30 22 30 33 21 35C12 33 12 22 21 13Z" fill="#f6c62d"/>':'<ellipse cx="21" cy="27" rx="8" ry="11" fill="#7a6d99"/>'),'match');
const pic=j=>!PICS[j]&&[...j][0]<'\u4e00'?daruma(1).replace('viewBox="0 0 120 120"','viewBox="-26 -26 172 172" style="background:#3b3353"'):!PICS[j]?`<svg viewBox="0 0 100 100" style="background:#efe6c9" aria-hidden="true"><text x="50" y="68" font-size="52" text-anchor="middle" fill="#3a3226" style="font-family:'Klee One','M PLUS Rounded 1c',sans-serif">${[...j][0]}</text></svg>`:`<svg viewBox="0 0 100 100" style="background:${INK[PICS[j][0]]}" aria-hidden="true">${PICS[j][1]}</svg>`;
const gly=c=>svg('0 0 109 109',S[c].map(d=>`<path d="${d}" class="g"/>`).join(''),'gly');
const CHECK=svg('0 0 24 24',ln('M5 13L10 18L20 6','currentColor',4.5));

/* ---------- lekce a kroky ---------- */
const LN=window.LESSONS,word=j=>W.find(w=>w.j===j),has=(x,k)=>st.i[k?'j:'+x.j:x.key],ok=(x,k)=>has(x,k)?.s>0;
const steps=l=>{const z=zs(l),a=z.slice(0,3),b=z.slice(3),w=l.s.map(word),k=w.filter(x=>x.j!==x.k),q=(v,p,kan)=>v.map(x=>({x:typeof x==='string'?kI(x):wItem(x),plan:p,kan:!!kan}));
 const rl=[...q(z,'r'),...q(z.filter(c=>!'っッ'.includes(c)),'l')],wv=[...q(w,'r'),...w.map(x=>({x:wItem(x),plan:[...x.k].length>1?'lb':'l'})),...q(w,'v')];
 return[{id:'a',t:a.join(' '),jp:1,g:a[0],q:q(a,'t')},b.length&&{id:'b',t:b.join(' '),jp:1,g:b[0],q:q(b,'t')},{id:'r',t:'Čtení a poslech',ic:'r',q:rl},{id:'m',t:'Znaky zpaměti',g:z[z.length>2?2:0],q:q(z,'m')},{id:'s',t:plur(w.length,'slovo','slova','slov'),p:l.s[0],q:q(w,'b')},{id:'v',t:'Poslech a mluvení',ic:'v',q:wv},(CLOZE[l.n]||[]).length>2&&{id:'c',t:'Částice',g:midP(l.n).length>1?midP(l.n).at(-1):'か',q:CLOZE[l.n].map(x=>({x,plan:'c'}))},l.d&&{id:'d',t:'Scénka',ic:'d',q:l.d.map((x,i)=>[x,i]).filter(([x])=>x[0]==='b').map(([x,i])=>({x:{t:'d',key:`d:${l.n}:${i}`,l,i},plan:'d'}))},k.length&&st.o.kj&&{id:'j',t:'Kandži navíc',g:[...k[0].j][0],q:q(k,'b',1),extra:1}].filter(Boolean).map(s=>({...s,l,key:`l${l.n}-${s.id}`}))};
const qDone=e=>e.plan==='t'?!!has(e.x,e.kan):isQ(e.plan)?rec(PQ[e.plan],e.x.key)?.s>0:!!ok(e.x,e.kan);
const sDone=s=>!!st.c[s.key]||s.q.every(qDone);
const lDone=l=>!!st.c[`l${l.n}-done`]||steps(l).every(s=>s.extra||sDone(s));
const eyes=l=>lDone(l)?2:steps(l).some(s=>sDone(s)||s.q.some(e=>has(e.x,e.kan)))?1:0;
const tPass=po=>!!st.c['t'+po],tFrom=po=>(TS.filter(t=>t<po).at(-1)||0)+1,blocker=l=>eyes(l)?0:TS.find(po=>po<l.n&&!tPass(po))||0;
const PART={a:0,b:0,r:0,m:1,s:1,v:1,c:2,d:2},PNM=['Nové znaky','Zpaměti a slova','Věty a rozhovor'];
const started=()=>{const L=LN.filter(l=>eyes(l)>0);return L.length?L:LN.slice(0,1)};
const tStep=n=>({key:'test-'+n,test:n,t:`Test lekcí ${tFrom(n)} až ${n}`,q:Array(20).fill({plan:'r'})}),okS=s=>s.test?tPass(s.test):sDone(s),dayS=s=>s.test?st.c['t'+s.test]:st.c[s.key];
const parts=l=>{const S=steps(l).filter(s=>!s.extra),T3=TS.includes(l.n)?[tStep(l.n)]:[];return lDone(l)&&T3.length&&!tPass(l.n)?[{i:2,S:[...S.filter(s=>PART[s.id]===2&&sDone(s)),...T3]}]:[0,1,2].map(i=>({i,S:[...S.filter(s=>PART[s.id]===i),...(i===2?T3:[])]})).filter(p=>p.S.length)};
const curL=()=>LN.find(l=>!lDone(l)||TS.includes(l.n)&&!tPass(l.n));
const DEF={t:18,m:25,b:45,r:6,l:6,lb:12,v:15,c:9,d:18,p:5};
/* odhad času z tvých posledních pokusů, bez nich z výchozích hodnot */
const eta=q=>{const M={};lg.forEach(e=>(M[e.m===0?'t':e.m===2?'m':e.m]||=[]).push(e.ms/1000));const sec=p=>{const a=(M[p]||[]).sort((x,y)=>x-y);return p==='b'?sec('t')+sec('m'):a.length>4?Math.min(60,Math.max(4,a[a.length>>1])):DEF[p]||10};return q.reduce((a,e)=>a+sec(e.plan)+3,0)/60};
function dplan(){const t=today(),I=dueI(),n=Math.min(I.length,RV),P=[],rd=!!(st.dc[t]||{}).r;
 if(I.length||rd)P.push({go:'opakovani',t:'Opakování',s:rd?(I.length?`Dnešní dávka hotová, ${plur(I.length,'další počká','další počkají','dalších počká')}`:'Nic dalšího nečeká'):plur(n,'položka','položky','položek')+(I.length>n?` z ${I.length}, nejslabší první`:', nejslabší první'),ok:rd||!I.length,min:eta(I.slice(0,RV).map(x=>({plan:{w:'m',m:'v',l:'l',r:'r'}[x.s]})))});
 const c=curL();let l=null,p=null;
 for(const x of LN)for(const y of parts(x))if(y.S.every(okS)&&y.S.some(s=>dayS(s)===t)){l=x;p=y}
 if(!p&&c){l=c;p=parts(c).find(y=>!y.S.every(okS))}
 if(p){const u=p.S.filter(s=>!okS(s));P.push({go:u[0]?.key||'',t:`Lekce ${l.n}: ${PNM[p.i].toLowerCase()}`,s:`Den ${p.i+1} ze 3, `+(u.length?p.S.length===u.length?plur(u.length,'krok','kroky','kroků'):`${plur(u.length,'zbývá krok','zbývají kroky','zbývá kroků').replace(/^(\d+) (zbýv\S+)/,'$2 $1')}`:'hotovo'),ok:!u.length,nx:u[0]?.t,min:eta(u.flatMap(s=>s.q.filter(e=>s.test||!qDone(e))))})}
 return P}
let chain=false;const nextUp=()=>dplan().find(x=>!x.ok);
const streak=()=>{let t=today(),n=0;if(!(st.d[t]>0))t--;while(st.d[t]>0){n++;t--}return n};
const days=n=>plur(n,'den','dny','dní');

/* ---------- záložky ---------- */
let T='cesta',pos={},opn=new Set;
const OFF=[14,-54,-74,-20,30,-62,-12,30,-44];
const ICO={r:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9q2 3 0 6M18.500 6.500q4 5.500 0 11"/>',d:'<path d="M4 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-4-3h-3"/>',t:'<circle cx="12" cy="9" r="6"/><path d="M8.500 13.500L7 22l5-3 5 3-1.500-8.500M9.500 9l1.800 1.800L14.800 7.500"/>',v:'<path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7"/>'};
function tab(){
 document.querySelectorAll('#nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+T?'page':'false'));
 ['cesta','znaky','slova','ja'].forEach(k=>$('v-'+k).hidden=k!==T);
 const dn=LN.filter(lDone).length;
 $('stats').innerHTML=`<span class="s1">${match(st.d[today()]>0)}${days(streak())}</span><span class="s2">${xtot()} XP</span><span>${daruma(2)}${plur(dn,'daruma','darumy','darum')}</span>`;
 if(T==='cesta'){const cur=LN.flatMap(l=>[...(lDone(l)?[]:steps(l).filter(s=>!s.extra)),...(TS.includes(l.n)?[{key:'test-'+l.n,test:l.n}]:[])]).find(s=>s.test?!tPass(s.test):!sDone(s));
  const D=daily(),Db=(st.dc[today()]||{}).b,DP=dplan(),left=DP.filter(x=>!x.ok),min=Math.max(1,Math.round(left.reduce((a,x)=>a+x.min,0))),cl=curL(),cn=cur?(cur.test||cur.l.n):0;
  if(tab.cn!==cn){tab.cn=cn;opn=new Set(['l'+cn])}
  const lesH=l=>{const ss=steps(l),e=eyes(l),bk=blocker(l),k='l'+l.n,on=opn.has(k);
   if(!on)return `<button class="lr${e===2?' fin':''}${bk?' lk':''}" data-op="${k}" aria-expanded="false">${daruma(e)}<span><strong>Lekce ${l.n}</strong>${esc(l.t)}</span><i class="jp" lang="ja">${zs(l).slice(0,5).join('')}</i></button>`;
   let y=26;const Y=ss.map(s=>{if(cur&&s.key===cur.key)y+=44;const v=y;y+=104;return v});
   return `<section class="les${e===2?' fin':l.n===cn?'':' fut'}${bk?' lock':''}"><header class="lh"><button class="lt" data-op="${k}" aria-expanded="true"><strong>Lekce ${l.n}</strong><span>${esc(l.t)}</span></button><button class="lth" data-th="${l.n}">Teorie</button></header><div class="path" style="height:${y+4}px">${ss.map((s,i)=>{const d=!bk&&sDone(s),c=cur&&s.key===cur.key;return `<button class="node ${d?'done':c?'now':'off'}" data-go="${bk?'test-'+bk:s.key}" style="left:calc(50% + ${OFF[i]}px);top:${Y[i]}px;--o:${OFF[i]}px" aria-label="Lekce ${l.n}: ${s.t}${d?', hotovo':bk?', zamčeno do testu':''}"><span class="disc">${s.ic?svg('0 0 24 24',ICO[s.ic],'ico'):s.p?`<span class="pp">${pic(s.p)}</span>`:gly(s.g)}</span><span class="nl${s.jp?' jp':''}">${s.t}</span>${c?'<b class="go">Pokračovat</b>':''}</button>`}).join('')}<div class="dar" style="top:${Y[0]+60}px">${daruma(e)}<p>${bk?`Odemkne se po testu lekcí ${tFrom(bk)} až ${bk}.`:e===2?'Vidí na obě oči.':e?'Druhé oko dostane po lekci.':'Čeká na první oko.'}</p></div></div></section>`};
  const tstH=po=>{const ok=tPass(po),b=st.ts[po],c=cur&&cur.test===po;return `<button class="lr tr${ok?' fin':''}${c?' cur':''}" data-go="test-${po}"><span class="tb">${ok?CHECK:svg('0 0 24 24',ICO.t,'ico')}</span><span><strong>Test lekcí ${tFrom(po)} až ${po}</strong>${ok?`Splněno, nejlépe ${b} %`:b?`Zatím ${b} %, potřebuješ 80 %`:'20 úloh bez nápovědy, stačí 80 %'}</span></button>`};
  const CH=TS.map(t=>[tFrom(t),t]);if(LN.at(-1).n>(TS.at(-1)||0))CH.push([(TS.at(-1)||0)+1,LN.at(-1).n]);
  $('v-cesta').innerHTML=`<section class="dnes${left.length?'':' ok'}"><header><div><h2>${left.length?'Dnes':'Na dnes hotovo'}</h2><p>${left.length?`Asi ${plur(min,'minuta','minuty','minut')}`:'Zítra to bude v hlavě držet líp než dnes navíc.'}</p></div>${daruma(left.length?cl?eyes(cl):2:2)}</header>${DP.map(x=>`<button class="dr${x.ok?' ok':''}" ${x.go?`data-go="${x.go}"`:'disabled'}><span class="dk">${x.ok?CHECK:''}</span><span><strong>${esc(x.t)}</strong>${esc(x.s)}</span></button>`).join('')}${left.length?`<button class="big3" id="dgo">${DP.some(x=>x.ok)||left[0].s.includes('zbýv')?'Pokračovat':'Začít'}</button>`:''}<details><summary>Výzvy navíc <b>${Db?'+20 XP':D.filter(([k,n])=>dval(k)>=n).length+' z 3'}</b></summary>${D.map(([k,n,t])=>{const v=Math.min(dval(k),n);return `<div class="dch${v>=n?' ok':''}"><span>${t}</span><span class="bar" role="img" aria-label="${v} z ${n}"><i style="width:${v/n*100}%"></i></span><b>${v>=n?CHECK:v+'/'+n}</b></div>`}).join('')}</details></section>`
  +CH.map(([f,t])=>{const L=LN.filter(l=>l.n>=f&&l.n<=t),k='c'+t,now=cn>=f&&cn<=t,on=now||opn.has(k),dn=L.filter(lDone).length;
   return `<section class="ch${on?' on':''}">${now?`<h2 class="chh">Lekce ${f} až ${t}<b>${dn} z ${L.length}</b></h2>`:`<button class="chh" data-op="${k}" aria-expanded="${on}"><span>Lekce ${f} až ${t}<small class="jp" lang="ja">${L.map(l=>zs(l)[0]).join(' ')}</small></span><b>${dn===L.length?CHECK:dn?`${dn} z ${L.length}`:''}</b>${svg('0 0 24 24',ln(on?'M6 15L12 9L18 15':'M6 9L12 15L18 9','currentColor',3),'chv')}</button>`}${on?L.map(l=>lesH(l)+(TS.includes(l.n)?tstH(l.n):'')).join(''):''}</section>`}).join('')}
 if(T==='znaky'){const P=knownPairs();$('pairs').innerHTML=P.length?`<button class="pairb" data-go="dvojice"><span class="jp" lang="ja">${P[0][0]+'<i>/</i>'+P[0][1]}</span><span><strong>Podobné znaky</strong>${plur(P.length,'dvojice','dvojice','dvojic')}, které se snadno spletou</span></button>`:'';const s=st.o.script;[...$('script').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===s));
  $('rows').innerHTML=ROWS.map(([c,r],i)=>`<button class="crow" data-go="${s+i}" aria-label="Řada ${r}">${LES[s+i].map(x=>`<span class="${ok(x)?'ok':has(x)?'tr':''}"><i class="jp" lang="ja">${x.ch}</i>${x.r}</span>`).join('')}</button>`).join('')}
 if(T==='slova')$('games').innerHTML=Object.entries(GN).map(([g,n])=>`<button class="set game" data-go="hra-${g}"><span class="gico jp" lang="ja">${{pexeso:'あ↔a',rychle:'⏱',retez:'え→き'}[g]}</span><strong>${n}</strong><span>${{pexeso:'Najdi dvojice',rychle:'Minuta čtení',retez:'Shiritori ze slov'}[g]}${st.gs[g]?`<br>Rekord: ${g==='pexeso'?st.gs[g]+' s':st.gs[g]}`:''}</span></button>`).join('');
 if(T==='slova'){const so=o=>{const l=LN.find(x=>x.n===o.po);return l&&lDone(l)||!!st.c['s'+o.id]},nx=STO.find(o=>!so(o));$('stories').innerHTML=STO.filter(o=>so(o)||o===nx).map(o=>{const op=so(o),dn=st.c['s'+o.id];return `<button class="set story" data-story="${o.id}"${op?'':' disabled'}><span class="jp" lang="ja">${esc(o.s[1][1].split(' ')[0].replace(/[。、]/g,''))}</span><strong>${esc(o.t)}</strong><span>${op?(dn?'Přečteno ✓':plur(o.s.length,'věta','věty','vět')+' ke čtení'):`Odemkne se po lekci ${o.po}`}</span></button>`}).join('')}
 if(T==='slova'){const S=Object.entries(st.sets).filter(([,v])=>!v.del).sort((a,b)=>a[1].t-b[1].t);$('sets').innerHTML=S.map(([id,v])=>{const I=v.i.map(k=>ALL[k]).filter(Boolean);return `<div class="set"><button class="sgo" data-go="sada-${id}" style="display:grid;gap:6px;text-align:left"${I.length?'':' disabled'}><span class="pics">${I.filter(x=>x.t==='w').slice(0,4).map(x=>pic(x.j)).join('')}</span><strong>${esc(v.n||'Bez názvu')}</strong><span>${plur(I.length,'položka','položky','položek')}</span></button><button class="sed" data-set="${id}">Upravit</button></div>`}).join('')+'<button class="set new" data-set="new">+ Nová sada</button>'}
 if(T==='slova')$('themes').innerHTML=THEMES.map(x=>{const L=LES[x[0]],n=L.filter(y=>ok(y)).length;return `<button class="th" data-go="${x[0]}">${pic(x[5])}<strong>${x[1]}</strong><span class="bar" role="img" aria-label="Zpaměti ${n} z ${L.length}"><i style="width:${n/L.length*100}%"></i></span></button>`}).join('');
 if(T==='ja'){const t=today(),wd=(new Date().getDay()+6)%7;$('week').innerHTML=['po','út','st','čt','pá','so','ne'].map((n,i)=>`<div${i===wd?' class="td"':''}>${match(st.d[t-wd+i]>0)}${n}</div>`).join('');
  {const it=[...new Set(started().flatMap(l=>zs(l).map(c=>'k:'+c).concat(l.s.map(j=>'w:'+j))))];$('skills').innerHTML=[['r','Čtení',it],['l','Poslech',it],['m','Mluvení',it.filter(k=>k[0]==='w')],['w','Psaní',it]].map(([s,n,L])=>{const c=L.filter(k=>rec(s,k)?.s>0).length;return `<div class="skr"><span>${n}<small>úroveň ${lvl(st.x[s])}</small></span><span class="bar"><i style="width:${L.length?c/L.length*100:0}%"></i></span><b>${c} z ${L.length}</b></div>`}).join('')}
  $('shc').textContent=`${LN.filter(lDone).length} z ${LN.length}`;$('shelf').innerHTML=LN.filter(l=>eyes(l)>0||l===curL()).map(l=>`<div>${daruma(eyes(l))}Lekce ${l.n}</div>`).join('');$('romaji').checked=st.o.romaji;$('furi').checked=st.o.furi!==false;$('kj').checked=!!st.o.kj;{const t=today(),w=[0,1,2,3,4,5,6].reduce((a,i)=>a+(st.xd[t-i]||0),0);$('xpt').textContent=`${xtot()} XP celkem, ${st.xd[t]||0} dnes, ${w} za posledních 7 dní.`}
  [...$('voice').children].forEach(b=>b.dataset.v&&b.setAttribute('aria-pressed',(b.dataset.v==='mei')===(st.o.voice==='mei')));$('vnote').textContent=jv?(st.o.voice==='mei'?'Mei je vestavěná a funguje i bez internetu, ale zní strojově.':`Hlas telefonu: ${jv.name}.`):'Telefon nemá japonský hlas, hraje Mei. Přidáš ho v Nastavení › Převod textu na řeč › Google › Nainstalovat hlasová data › japonština.'}}
const MOR=k=>{const o=[];for(const c of k){if('ゃゅょぁぃぅぇぉャュョァィゥェォ'.includes(c)&&o.length)o[o.length-1]+=c;else o.push(c)}return o};
/* melodický přízvuk: čára nad vysokými morami, šedé は ukazuje, jak pokračuje částice */
const pitch=x=>{const a=window.ACC?.[x.j];if(a==null)return'';const m=MOR(x.k),H=i=>a===0?i>0:a===1?i===0:i>0&&i<a,q=[...m.map((c,i)=>[c,H(i)]),['は',a===0]];
 return `<span class="pa" role="img" aria-label="Přízvuk: ${a===0?'hlas na konci neklesne':`hlas klesne po ${a}. moře`}">`+q.map(([c,h],i)=>`<i class="${[h?'h':'',h&&i&&!q[i-1][1]?'u':'',h&&q[i+1]&&!q[i+1][1]?'d':'',i===q.length-1?'pt':''].join(' ').trim()}" aria-hidden="true">${c}</i>`).join('')+'</span>'};
const KC=['#f6c62d','#86dbe2','#ff9d8e','#c3b1ff'],KP=window.KPARTS||{};
const kgly=c=>svg('0 0 109 109',S[c].map((d,i)=>{const P=KP[c]?.p||[],j=P.findIndex(p=>i+1>=p[0]&&i+1<=p[1]);return `<path d="${d}" fill="none" stroke="${j<0?'#fff6e6':KC[j]}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`}).join(''),'kg');
const kleg=c=>(KP[c]?.p||[]).map((p,j)=>`<span class="kch" style="--k:${KC[j]}"><b lang="ja">${p[2]||'·'}</b>${p[3]?esc(p[3]):''}</span>`).join('');
const kshort=j=>[...j].filter(c=>KP[c]?.p).map(c=>c+' = '+KP[c].p.map(p=>(p[2]||'')+(p[3]?' '+p[3]:'')).filter(Boolean).join(' + ')).join('; ');
const ruby=x=>x.j===x.k?esc(x.k):st.o.furi!==false?`<ruby>${esc(x.j)}<rt>${esc(x.k)}</rt></ruby>`:`${esc(x.k)}　${esc(x.j)}`;
const knownC=c=>!!(st.i['k:'+c]||st.k['r|k:'+c]||st.k['l|k:'+c]),knownPairs=()=>PAIRS.filter(p=>[...p].every(knownC));
const pItem=(p,tg)=>({x:{t:'p',key:'p:'+p,a:p[0],b:p[1],tg:tg||p[Math.random()*2|0]},plan:'p'});
const pairQ=(P,n)=>{const w=P.map(p=>{const o=st.pp['p:'+p]||{n:0,ok:0};return(2+o.n-o.ok)/(1+o.n)}),q=[];let last='';for(let i=0;i<n&&P.length;i++){let r=Math.random()*w.reduce((a,b)=>a+b,0),j=0;while(r>w[j]&&j<P.length-1){r-=w[j];j++}if(P[j]===last&&P.length>1)j=(j+1)%P.length;last=P[j];q.push(pItem(P[j]))}return q};
function testQ(po){const L=LN.filter(l=>l.n>=tFrom(po)&&l.n<=po),C=shuf(uniq(L.flatMap(l=>zs(l)))),Wd=shuf(uniq(L.flatMap(l=>l.s)).map(word)),Cl=shuf(L.flatMap(l=>CLOZE[l.n]||[])),inR=new Set(C),up=new Set(LN.filter(l=>l.n<=po).flatMap(l=>zs(l))),Pp=shuf(PAIRS.filter(p=>[...p].every(c=>up.has(c))&&[...p].some(c=>inR.has(c)))),Q=(x,plan)=>({x,plan});
 return shuf([...C.slice(0,4).map(c=>Q(kI(c),'r')),...C.slice(4).filter(c=>!'っッ'.includes(c)).slice(0,3).map(c=>Q(kI(c),'l')),...shuf(C).slice(0,3).map(c=>Q(kI(c),'m')),...Wd.slice(0,3).map(w=>Q(wItem(w),'r')),...Wd.slice(3,5).map(w=>Q(wItem(w),[...w.k].length>1?'lb':'l')),...Cl.slice(0,3).map(x=>Q(x,'c')),...Pp.slice(0,2).map(p=>pItem(p))])}
const tlab=x=>x.t==='c'?(x.p===NIC?'otázka, nebo ne':'částice '+x.p):x.t==='p'?x.a+' a '+x.b:nm(x.key);
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function theory(n){const l=theory.l=LN.find(x=>x.n===n);$('thc').innerHTML=`<h2>Lekce ${l.n}</h2><p>${l.t}</p>`+(l.g?`<h3>Věty a výrazy</h3>${l.g.map(([a,b,c],i)=>`<button class="tw tg"${a.includes('…')?' disabled':` data-gs="${i}"`}><span class="jp" lang="ja">${a}</span><span><b>${esc(b)}</b>${esc(c)}</span></button>`).join('')}<p class="note">${esc(l.p)}</p>`:'')+`<h3>Znaky</h3>${zs(l).map(c=>`<button class="tw" data-say="k:${c}"><span class="jp big" lang="ja">${c}</span><span><b>${ROM[c]}</b>${esc(MN[c]||KN[c]||'')}</span></button>`).join('')}<h3>Slova</h3><p class="note">Žlutá čára ukazuje melodii slova: pod čárou je hlas nízko, nad ní vysoko. Kde čára spadne, hlas klesne. Šedé は ukazuje, jak pokračuje částice za slovem.</p>${l.s.map(word).map(w=>`<button class="tw" data-say="w:${w.j}"><span class="pp">${pic(w.j)}</span><span><b class="jp" lang="ja">${ruby(w)}</b>${w.r}, ${w.c}${pitch(w)}</span></button>`).join('')}`;{const KJ=uniq(l.s.flatMap(j=>[...j].filter(c=>c>='\u4e00'&&S[c])));if(KJ.length)$('thc').innerHTML+=`<h3>Kandži po složkách</h3><p class="note">Barvy ukazují složky podle KanjiVG. Stejné složky se vracejí v dalších znacích, takže se je vyplatí znát. „Pomůcka“ je jen na zapamatování, ne skutečný původ.</p>${KJ.map(c=>{const w=l.s.map(word).find(w=>w.j.includes(c));return `<div class="kp">${kgly(c)}<div><b class="jp" lang="ja">${c}</b> ${w.j===c?"":esc(w.j)+" "}= ${esc(w.c)}<div class="kl">${kleg(c)}</div><p>${esc(KP[c]?.n||'')}</p></div></div>`}).join('')}`}
 $('thc').innerHTML+=`<h3>Rozhovor</h3><p class="note">Zkopíruj zadání, vlož ho do chatu s Claude a pokecejte japonsky jen s tím, co už umíš.</p><button class="big3 cp" data-talk="${l.n}">Zkopírovat zadání rozhovoru</button><p class="st" id="thmsg" role="status"></p>`;$('theory').showModal();$('theory').scrollTop=0}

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
const ld=(f,g)=>window[g]?Promise.resolve():new Promise(r=>{const s=document.createElement('script');s.src=(window.FUDE_BASE||'')+f;s.onload=r;s.onerror=()=>r();document.head.append(s)});
let au;const audio=()=>au||=Promise.all([ld('audio.js','CLIPS'),ld('lines.js','LINES')]).then(()=>{if(!window.CLIPS)au=null});
const TTS=window.speechSynthesis;let jv=null;
const pickV=()=>{const v=TTS?.getVoices().filter(v=>/^ja/i.test(v.lang))||[];jv=v.find(v=>/google/i.test(v.name))||v.find(v=>!v.localService)||v[0]||null;if(!$('tabs').hidden&&T==='ja')tab()};
if(TTS){pickV();TTS.addEventListener?.('voiceschanged',pickV)}
const spkT=x=>x.t==='s'?x.s.replace(/＊/g,''):x.t==='k'?kata({'を':'お','ぢ':'じ','づ':'ず','ゃ':'や','ゅ':'ゆ','ょ':'よ'}[x.h]||x.h):x.k;
/* say vrátí slib, který se splní, až hlas domluví */
const say=x=>new Promise(res=>{let ok=0;const done=()=>{if(!ok){ok=1;res()}};say.a?.pause();
 if(st.o.voice!=='mei'&&jv){TTS.cancel();const u=new SpeechSynthesisUtterance(spkT(x));u.voice=jv;u.lang='ja-JP';u.rate=.85;u.onend=u.onerror=done;TTS.speak(u);setTimeout(done,9000);return}
 audio().then(()=>{const b=x.t==='s'?window.LINES?.[x.s]:window.CLIPS?.[x.t==='k'?x.h:x.j];if(!b)return done();say.a?.pause();say.a=new Audio('data:audio/mpeg;base64,'+b);say.a.onended=say.a.onerror=done;say.a.play().catch(done)})});
let cv=null;const pickC=()=>{cv=TTS?.getVoices().find(v=>/^cs/i.test(v.lang))||null};if(TTS){pickC();TTS.addEventListener?.('voiceschanged',pickC)}
const czP=t=>new Promise(res=>{if(!TTS)return setTimeout(res,1800);let ok=0;const done=()=>{if(!ok){ok=1;res()}};TTS.cancel();const u=new SpeechSynthesisUtterance(t);if(cv)u.voice=cv;u.lang='cs-CZ';u.onend=u.onerror=done;TTS.speak(u);setTimeout(done,7000)});
function start(q,step,test){ses={q:q.slice(),step,test:test||0,g:0,bad:[],n:q.length,t:Date.now(),ok:new Set,tr:new Set,was:step?lDone(step.l):false};ix=0;show('prac');load()}
const show=k=>{['tabs','prac','end','walk','game'].forEach(x=>$(x).hidden=x!==k);scrollTo(0,0)};
function load(){micStop();kan=!!ses.q[ix].kan;$('more').hidden=true;$('t-hint').hidden=$('t-more').hidden=!!ses.test;$('prac').classList.toggle('q',isQ(plan()));if(isQ(plan()))return openQ();open(plan()==='t'?0:plan()==='m'?2:st.i[key()]?.s>0?2:0)}
function open(m){t0=Date.now();errs=[];res='';mode=m;$('typed').value='';reset();msg(mode===2?'':'Začni u žluté tečky.')}
function reset(){stopAn();cells=chars().map(()=>[]);cur=0;miss=0;row=0;fin=false;$('sheet').className='';draw()}
const msg=t=>$('msg').textContent=t;
function stopAn(){anT.forEach(clearTimeout);anT=[];showing=false}
const gridL='<path class="grid" d="M54.5 4V105M4 54.5H105"/>';
function draw(){$('w1').style.fontSize='';
 const x=it(),cs=chars(),c=cs[cur],n=cells[cur].length,hide=mode===2&&!fin,M=model(c),k=x.t==='k';
 $('pbar').style.width=Math.max(4,(ix+(fin?1:0))/ses.q.length*100)+'%';$('pbarw').setAttribute('aria-label',`${ix+1} z ${ses.q.length}`);
 $('ptitle').textContent=mode===2?'Napiš zpaměti':mode?'Doplň tahy':'Obtáhni';
 $('who').innerHTML=k?daruma(ses.step?eyes(ses.step.l):1):`<span class="pp">${pic(x.j)}</span>`;
 const jp=hide?(kan?esc(x.k):''):k?x.ch:ruby(x);
 $('w1').innerHTML=jp;$('w1').hidden=!jp;
 $('w3').textContent=k||st.o.romaji&&!hide?x.r+('ゃゅょ'.includes(x.h)?' (malé)':'')+(x.h==='を'?' (wo)':x.h==='ぢ'||x.h==='づ'?' (řada d)':''):'';
 $('w4').textContent=!k?x.c+(kan&&kshort(x.j)?'. '+kshort(x.j):''):mode===2?(x.kat?'katakana':'hiragana'):x.kat?(KN[x.ch]||`V hiraganě ${x.h}`):MN[x.h]||mark(x.h);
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
 if(mode<2){if(!o)st.i[k]={s:0,d:t+1,t:Date.now()};XP('w',5);res='';ses.tr.add(k);a=plan()==='t'?['ok','Obtaženo','Zpaměti ho napíšeš v dalším kroku.',last()?'Dokončit':'Další znak']:['ok','Obtaženo','Teď totéž bez předlohy.','Napsat zpaměti']}
 else{const total=chars().reduce((a,c)=>a+S[c].length,0),good=miss<=Math.max(1,Math.floor(total/6));
  if(good){let s=o?.s||0,d=o?.d||0;if(!s||d<=t){s=Math.min(s+1,5);d=t+IV[s-1]}st.i[k]={s,d,t:Date.now()};credit('w',k);const z=d-t;res='ok';ses.ok.add(k);XP('w',15);dc('w');if(ses.test)ses.g++;a=['ok',miss?'Dobře!':'Bez chyby!',`${miss?`${plur(miss,'oprava','opravy','oprav')}, to projde.`:total>1?`Všech ${total} tahů ve správném pořadí.`.replace(/^Všech ([234]) tahů/,'Všechny $1 tahy'):'Tah sedí.'} ${z===1?'Vrátí se zítra.':`Vrátí se za ${days(z)}.`}`,last()?'Dokončit':'Další']}
  else{st.i[k]={s:0,d:t+1,t:Date.now()};res='bad';if(ses.test)ses.bad.push(nm(k));const re=!ses.test&&(e.re||0)<2;if(re)ses.q.push({...e,kan,plan:'m',re:(e.re||0)+1});a=['bad','Ještě to nesedí',`${plur(miss,'oprava','opravy','oprav')}. Prohlédni si znak. ${re?'Za chvíli ho zkusíš znovu.':'Vrátí se zítra.'}`,last()?'Dokončit':'Rozumím']}}
 if(ses.rev)dc('o');draw();sheet(...a);say(it());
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
 const r=judge(p,chars()[cur],cells[cur].length);if(!r)return accept(p);miss++;row++;errs.push({c:cur,n:cells[cur].length,w:r,p:red(resample(p).p)});msg(r);draw();const b=document.createElementNS(NS,'path');b.setAttribute('class','bad');b.setAttribute('d',brush(p));$('pad').append(b);if(row>=2&&!ses.test)anT.push(setTimeout(()=>hint(false),450))};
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
const fwd=()=>{if(ix<ses.q.length-1){ix++;load();if(mode===2&&!isQ(plan())&&(it().t==='k'||!ses.rev&&!ses.test))say(it())}else{micStop();ending()}};
$('next').onclick=()=>{if(mode<2&&plan()!=='t')return open(2);fwd()};
$('skip').onclick=fwd;
$('close').onclick=()=>{chain=false;micStop();go(T)};

/* ---------- čtení, poslech, mluvení ---------- */
let qa=null,mr=null,mst=null,murl='';
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)];
const lastN=()=>ses?.test||ses?.step?.l.n||started().at(-1).n;
const upto=()=>{const n=lastN(),L=LN.filter(l=>l.n<=n);return{CH:uniq(L.flatMap(l=>zs(l))),WD:uniq(L.flatMap(l=>l.s)).map(word)}};
const others=(ans,pool,n=3,near=[])=>{const o=shuf(uniq(pool).filter(v=>v&&v!==ans));return[...o.filter(v=>near.includes(v)),...o.filter(v=>!near.includes(v))].slice(0,n)};
const isK=c=>c>='ァ'&&c<='ヶ',alike=c=>PAIRS.filter(p=>p.includes(c)).map(p=>p.replace(c,''));
const sol=x=>x.t==='c'?`${x.k}　${PN[x.p][0].toUpperCase()+PN[x.p].slice(1)}`:x.t==='k'?`${x.ch} = ${x.r}`:`${x.k}${x.j!==x.k?' '+x.j:''}, ${x.r}, ${x.c}`;
const hira=t=>[...t].map(c=>c>='ァ'&&c<='ヶ'?String.fromCharCode(c.charCodeAt(0)-96):c).join('');
const clean=t=>hira(t).replace(/[\s、。！？!?.,・ー]/g,'');
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const qst=t=>$('qst').textContent=t;
function openQ(){if(plan()==='d')return openD();if(plan()==='c'||plan()==='p')return openC();stopAn();t0=Date.now();errs=[];fin=false;mode=2;$('sheet').className='';const e=ses.q[ix],x=e.x,p=e.plan,k=x.t==='k';let h='',ans,opts,jp=false;const{CH,WD}=upto();$('bub').classList.toggle('big',p==='r');
 $('pbar').style.width=Math.max(4,ix/ses.q.length*100)+'%';$('pbarw').setAttribute('aria-label',`${ix+1} z ${ses.q.length}`);
 $('ptitle').textContent={r:k?'Jak se to čte?':'Co to znamená?',l:'Co slyšíš?',lb:'Slož, co slyšíš',v:'Řekni to nahlas'}[p];
 $('who').innerHTML=p==='v'&&!k?`<span class="pp">${pic(x.j)}</span>`:daruma(ses.step?eyes(ses.step.l):1);
 $('w1').innerHTML=p==='r'?esc(k?x.ch:x.k):p==='v'?ruby(x):'';$('w1').hidden=!$('w1').textContent;$('w1').style.fontSize=p==='r'&&!k?({1:64,2:64,3:54,4:44,5:36}[[...x.k].length]||30)+'px':'';
 $('w3').innerHTML=p==='v'&&!k?(st.o.romaji?esc(x.r)+' ':'')+pitch(x):'';$('w4').textContent=p==='v'?x.c:p==='r'?'':'Pusť si to znovu tlačítkem.';$('snd').hidden=p==='r';
 const far=c=>ROM[c]!==x.r,cp=k?(P=>P.length>2?P:uniq([...P,...LES['hk'[+!!x.kat]+0].map(z=>z.ch),...LES['hk'[+!!x.kat]+1].map(z=>z.ch)]).filter(far))(CH.filter(c=>isK(c)===!!x.kat&&far(c))):[],wp=k?[]:(P=>P.length>2?P:W.filter(w=>w.k!==x.k&&w.c!==x.c))(WD.filter(w=>w.k!==x.k&&w.c!==x.c)),nr=k?alike(x.ch):[];
 if(p==='r'){ans=k?x.r:x.c;opts=shuf([ans,...others(ans,k?cp.map(c=>ROM[c]):wp.map(w=>w.c),3,nr.map(c=>ROM[c]))])}
 if(p==='l'){jp=true;ans=k?x.ch:x.k;opts=shuf([ans,...others(ans,k?cp:wp.map(w=>w.k),3,nr)])}
 if(opts){qa={p,ans,opts,sel:-1};h=`<div class="opts">${opts.map((o,i)=>`<button class="opt${jp?' jp':''}" data-o="${i}" aria-pressed="false"${jp?' lang="ja"':''}>${esc(o)}</button>`).join('')}</div><div class="qact"><button class="big3" id="qcheck" disabled>Zkontrolovat</button></div>`}
 if(p==='lb'){const t=[...x.k];qa={p,ans:x.k,bank:shuf([...t,...others('',(CH.length>4?CH:Object.keys(ROM).slice(0,15)).filter(c=>!t.includes(c)&&isK(c)===isK(t[0])),2,t.flatMap(alike))]),slot:[]};h=`<div id="qslot" aria-live="polite"></div><div id="qbank"></div><div class="qact"><button class="big3" id="qcheck" disabled>Zkontrolovat</button></div>`}
 if(p==='v'){qa={p};h=`<div class="spk"><button class="mic" id="qmic" aria-label="Nahrát se">${svg('0 0 24 24',ICO.v,'ico')}</button><p id="qst">Poslechni si vzor, klepni na mikrofon a řekni to.</p><div class="bs"><button class="sm" id="qme" disabled>Přehrát mě a vzor</button>${SR?'<button class="sm" id="qsr">Ověřit přes Google</button>':''}</div></div><div class="qact rate"><button class="sm" data-rate="0">Ještě ne</button><button class="big3" data-rate="1">Znělo to stejně</button></div>`}
 $('quiz').innerHTML=h;if(p==='lb')drawB();
 if(p!=='r')say(x)}
function drawB(){const w=qa.p==='d'?' wt':'';$('qslot').innerHTML=qa.slot.map((b,i)=>`<button class="tile jp${w}" lang="ja" data-s="${i}">${esc(lab(qa.bank[b]))}</button>`).join('');$('qbank').innerHTML=qa.bank.map((c,i)=>`<button class="tile jp${w}" lang="ja" data-b="${i}"${qa.slot.includes(i)?' disabled':''}>${esc(lab(c))}</button>`).join('');$('qcheck').disabled=!qa.slot.length}
function qGrade(good,note=''){if(fin)return;fin=true;micStop();const e=ses.q[ix],s=PQ[e.plan],k=e.x.key,t=today(),n=bump(rec(s,k),good),last=ix===ses.q.length-1;st.k[s+'|'+k]=n;st.d[t]=(st.d[t]||0)+1;
 document.querySelectorAll('.opt').forEach(b=>{b.disabled=true;if(b.textContent===qa.ans)b.classList.add('right');else if(b.getAttribute('aria-pressed')==='true')b.classList.add('wrong')});
 if(ses.test){if(good)ses.g++;else ses.bad.push(tlab(e.x))}
 if(ses.rev)dc('o');if(good){credit(s,k);dc('q');ses.ok.add(s+'|'+k);XP(s,10);const z=n.d-t;sheet('ok',['Správně!','Přesně tak!','Výborně!'][Math.random()*3|0],`${note}${sol(e.x)}. ${z===1?'Vrátí se zítra.':`Vrátí se za ${days(z)}.`}`,last?'Dokončit':'Další')}
 else{const re=!ses.test&&!(e.re>=1);if(re)ses.q.push({...e,re:(e.re||0)+1});sheet('bad','Správně je',`${sol(e.x)}. ${re?'Za chvíli to přijde znovu.':'Vrátí se zítra.'}`,last&&!re?'Dokončit':'Rozumím')}
 if(e.plan==='r')say(e.x);if(e.plan==='c')say({t:'s',s:e.x.src});lg.push({t:Date.now(),k,m:e.plan,r:good?'ok':'bad',x:0,ms:Date.now()-t0});setTimeout(()=>{slog();save()},0)}
function micStop(){try{if(mr&&mr.state==='recording')mr.stop()}catch(e){}mst?.getTracks().forEach(t=>t.stop());mst=null;try{micStop.sr?.abort()}catch(e){}micStop.sr=null;say.me?.pause();TTS?.cancel()}
async function micGo(){if(mr&&mr.state==='recording'){mr.stop();return}
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return qst('Nahrávání tu nejde. Řekni to nahlas a ohodnoť se sám.');
 try{mst=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){return qst('Mikrofon není povolený. Povol ho v prohlížeči, nebo to řekni nahlas a ohodnoť se sám.')}
 const ch=[],at=ix;mr=new MediaRecorder(mst);mr.ondataavailable=e=>e.data.size&&ch.push(e.data);
 mr.onstop=()=>{mst?.getTracks().forEach(t=>t.stop());mst=null;$('qmic')?.classList.remove('rec');if(ix!==at||fin||!ch.length)return;if(murl)URL.revokeObjectURL(murl);murl=URL.createObjectURL(new Blob(ch,{type:mr.mimeType}));$('qme').disabled=false;qst('Poslechni si sebe a hned potom vzor.');playMe()};
 mr.start();$('qmic').classList.add('rec');qst('Nahrávám. Klepni znovu, až domluvíš.');setTimeout(()=>{if(mr?.state==='recording'&&ix===at)mr.stop()},5000)}
function playMe(){if(!murl)return;say.a?.pause();say.me=new Audio(murl);const x=it();say.me.onended=()=>setTimeout(()=>say(x),250);say.me.play().catch(()=>{})}
function srGo(){const x=it(),r=new SR();micStop.sr=r;r.lang='ja-JP';r.maxAlternatives=5;r.interimResults=false;qst('Poslouchám…');
 r.onresult=e=>{const al=[...e.results[0]].map(a=>a.transcript),K=clean(x.k),J=clean(x.j),okk=al.some(a=>{const c=clean(a);return c===K||c===J||K.length>1&&(c.includes(K)||c.includes(J))});if(okk)qGrade(true,`Google tě slyšel jako „${al[0]}“. `);else qst(`Google slyšel „${al[0]||'nic'}“. Zkus to znovu, nebo se ohodnoť sám.`)};
 r.onerror=e=>qst(e.error==='not-allowed'?'Mikrofon není povolený. Ohodnoť se sám.':'Nic jsem neslyšel. Zkus to znovu.');try{r.start()}catch(e){qst('Rozpoznávání se nespustilo. Ohodnoť se sám.')}}
$('quiz').addEventListener('click',e=>{if(fin||!qa)return;const b=e.target.closest('button');if(!b)return;
 if(b.dataset.o!=null&&qa.p==='p'){b.setAttribute('aria-pressed','true');pGrade(qa.opts[+b.dataset.o]===qa.ans)}
 else if(b.dataset.o!=null){qa.sel=+b.dataset.o;document.querySelectorAll('.opt').forEach(o=>o.setAttribute('aria-pressed',o===b));$('qcheck').disabled=false;if(qa.p==='l')say(it())}
 else if(b.dataset.b!=null){qa.slot.push(+b.dataset.b);drawB()}
 else if(b.dataset.s!=null){qa.slot.splice(+b.dataset.s,1);drawB()}
 else if(b.id==='dsay')dSay();
 else if(b.id==='qcheck'&&qa.p==='d')dGrade(qa.slot.map(i=>qa.bank[i]).join('')===qa.ans);
 else if(b.id==='qcheck')qGrade(qa.slot?qa.slot.map(i=>qa.bank[i]).join('')===qa.ans:qa.opts[qa.sel]===qa.ans);
 else if(b.id==='qmic')micGo();else if(b.id==='qme')playMe();else if(b.id==='qsr')srGo();
 else if(b.dataset.rate!=null)qGrade(b.dataset.rate==='1')});

/* ---------- částice a podobné znaky ---------- */
function openC(){$('w1').style.fontSize='';stopAn();t0=Date.now();fin=false;mode=2;$('sheet').className='';const e=ses.q[ix],x=e.x,p=e.plan;
 $('pbar').style.width=Math.max(4,ix/ses.q.length*100)+'%';$('pbarw').setAttribute('aria-label',`${ix+1} z ${ses.q.length}`);
 $('who').innerHTML=daruma(ses.step?eyes(ses.step.l):1);$('w3').textContent='';
 if(p==='c'){const n=lastN(),opts=shuf(x.mid?midP(n):['か',NIC]);$('bub').classList.remove('big');$('ptitle').textContent='Doplň částici';
  $('w1').innerHTML=x.toks.map((t,i)=>i===x.ti?`${esc(x.stem)}<span class="gap" aria-label="mezera">？</span>${esc(x.tail)}`:esc(t.replace('＊','…'))).join(' ');$('w1').hidden=false;$('w4').textContent=x.cz;$('snd').hidden=true;
  qa={p,ans:x.p,opts,sel:-1};$('quiz').innerHTML=`<div class="opts">${opts.map((o,i)=>`<button class="opt${o===NIC?'':' jp'}" data-o="${i}" aria-pressed="false"${o===NIC?'':' lang="ja"'}>${o}</button>`).join('')}</div><div class="qact"><button class="big3" id="qcheck" disabled>Zkontrolovat</button></div>`;return}
 const r=c=>ROM[hira(c)];$('bub').classList.add('big');$('ptitle').textContent='Který znak to je?';$('w1').textContent=r(x.tg);$('w1').hidden=false;$('w4').textContent='Pusť si to znovu tlačítkem.';$('snd').hidden=false;
 const opts=shuf([x.a,x.b]);qa={p,ans:x.tg,opts};$('quiz').innerHTML=`<div class="opts">${opts.map((o,i)=>`<button class="opt jp pr" data-o="${i}" aria-pressed="false" lang="ja">${o}</button>`).join('')}</div>`;say({t:'k',h:hira(x.tg)})}
function pGrade(good){if(fin)return;fin=true;const e=ses.q[ix],x=e.x,k=x.key,o=st.pp[k]||{n:0,ok:0},t=today(),last=ix===ses.q.length-1,r=c=>ROM[hira(c)];st.pp[k]={n:o.n+1,ok:o.ok+(good?1:0),t:Date.now()};st.d[t]=(st.d[t]||0)+1;
 document.querySelectorAll('.opt').forEach(b=>{b.disabled=true;if(b.textContent===qa.ans)b.classList.add('right');else if(b.getAttribute('aria-pressed')==='true')b.classList.add('wrong')});
 if(ses.test){if(good)ses.g++;else ses.bad.push(tlab(x))}const tip=KN[x.tg]||MN[x.tg]||'';
 if(good){dc('q');ses.ok.add(k+e.x.tg+ix);XP('r',5);sheet('ok',['Správně!','Přesně tak!','Výborně!'][Math.random()*3|0],`${x.a} = ${r(x.a)}, ${x.b} = ${r(x.b)}. ${tip}`,last?'Dokončit':'Další')}
 else{const re=!ses.test&&!(e.re>=1);if(re)ses.q.push({...e,re:1});sheet('bad',`Tohle je ${x.tg}`,`${x.a} = ${r(x.a)}, ${x.b} = ${r(x.b)}. ${tip}`,last&&!re?'Dokončit':'Rozumím')}
 lg.push({t:Date.now(),k,m:'p',r:good?'ok':'bad',x:0,ms:Date.now()-t0});setTimeout(()=>{slog();save()},0)}

/* ---------- scénky ---------- */
const toks=t=>t.split(' ').filter(Boolean);
const lab=t=>t==='＊'?'tvé jméno':t;
function openD(){stopAn();t0=Date.now();fin=false;mode=2;$('sheet').className='';const x=it(),D=x.l.d,ln=D[x.i],ans=toks(ln[1]);
 $('pbar').style.width=Math.max(4,ix/ses.q.length*100)+'%';$('pbarw').setAttribute('aria-label',`${ix+1} z ${ses.q.length}`);$('ptitle').textContent='Scénka';
 let a=x.i;while(a>0&&D[a-1][0]==='a')a--;const st0=Math.max(0,a-2);
 const pool=uniq(D.flatMap(d=>toks(d[1]))).filter(t=>!ans.includes(t)&&t!=='＊');
 qa={p:'d',ans:ans.join(''),bank:shuf([...ans,...others('',pool,2)]),slot:[]};
 $('quiz').innerHTML=`<div class="chat" id="dlog">${D.slice(st0,x.i).map(d=>d[0]==='a'?`<div class="la">${daruma(1)}<p><span class="jp" lang="ja">${esc(d[1])}</span><small>${esc(d[2])}</small></p></div>`:`<div class="lb"><p><span class="jp" lang="ja">${esc(d[1].replace('＊','…'))}</span></p></div>`).join('')}</div><div class="dask">${ln[3]?`<span class="pp">${pic(ln[3])}</span>`:''}<p><small>Tvoje odpověď</small>${esc(ln[2])}</p></div><div id="qslot" aria-live="polite"></div><div id="qbank"></div><div class="qact drow">${SR?'<button class="sm" id="dsay">Říct nahlas</button>':''}<button class="big3" id="qcheck" disabled>Zkontrolovat</button></div>`;
 drawB();const lg_=$('dlog');lg_.scrollTop=lg_.scrollHeight;const last=D.slice(st0,x.i).filter(d=>d[0]==='a').map(d=>d[1]);if(x.i>0&&D[x.i-1][0]==='a')say({t:'s',s:D[x.i-1][1]})}
function dGrade(good,note=''){if(fin)return;fin=true;micStop();const x=it(),ln=x.l.d[x.i],last=ix===ses.q.length-1;st.d[today()]=(st.d[today()]||0)+1;
 if(good){dc('q');ses.ok.add(x.key);XP(note?'m':'w',10)}sheet(good?'ok':'bad',good?['Správně!','Přesně tak!','Výborně!'][Math.random()*3|0]:'Správně je',`${note}${ln[1].replace(/ /g,'').replace('＊','…')}`,last?'Dokončit':'Další');
 if(!ln[1].includes('＊'))say({t:'s',s:ln[1]});lg.push({t:Date.now(),k:x.key,m:'d',r:good?'ok':'bad',x:0,ms:Date.now()-t0});setTimeout(()=>{slog();save()},0)}
function dSay(){const x=it(),ln=x.l.d[x.i],rx=new RegExp('^'+clean(ln[1]).split('＊').map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('.+')+'$'),r=new SR();micStop.sr=r;r.lang='ja-JP';r.maxAlternatives=5;r.interimResults=false;$('dsay').textContent='Poslouchám…';
 r.onresult=e=>{const al=[...e.results[0]].map(a=>a.transcript);$('dsay').textContent='Říct nahlas';if(al.some(a=>rx.test(clean(a))))dGrade(true,`Google tě slyšel jako „${al[0]}“. `);else{$('dsay').textContent=`Slyšel jsem „${al[0]||'nic'}“, znovu`}};
 r.onerror=e=>$('dsay').textContent=e.error==='not-allowed'?'Mikrofon nepovolen':'Nic neslyším, znovu';try{r.start()}catch(e){}}

/* ---------- zadání rozhovoru pro Claude ---------- */
function talk(n){const L=LN.filter(l=>l.n<=n),l=L.at(-1),zn=uniq(L.flatMap(x=>zs(x))).join(' '),ws=uniq(L.flatMap(x=>x.s)).map(word).map(w=>`${w.k}${w.j!==w.k?' ('+w.j+')':''} = ${w.c}`).join(', '),gs=L.flatMap(x=>x.g||[]).map(g=>`${g[0]} = ${g[2]}`).join('; '),ps=L.map(x=>x.p).filter(Boolean).map(p=>'- '+p).join('\n');
 const weak=Object.keys(st.i).filter(k=>ALL[k]&&st.i[k].s===0).map(k=>nm(k)).slice(0,8);
 return `MLUV\nRozhovor v rolích z aplikace Fude, mám za sebou lekce 1 až ${l.n} (poslední: ${l.t}).\nHraj japonského mluvčího a navrhni krátkou situaci na 4 až 6 výměn. Používej jen látku níže, piš hiraganou, kandži jen ze seznamu slov a vždy s hiraganou v závorce. Opravuj až po mé replice podle pravidel projektu. Začni ty první replikou.\n\nZnaky: ${zn}\nSlova: ${ws}\nVěty: ${gs}\nGramatika:\n${ps}`+(weak.length?`\nNejde mi: ${weak.join(', ')}`:'')}
async function copyTalk(n,m){const t=talk(n);try{await navigator.clipboard.writeText(t);m.textContent='Zkopírováno. Vlož to do chatu s Claude v projektu Japonština.'}catch(e){m.textContent='';const a=document.createElement('textarea');a.value=t;a.rows=6;a.readOnly=true;a.style.cssText='width:100%;margin-top:8px;font:14px/1.4 monospace;background:var(--bg);color:var(--ink);border:2px solid var(--l);border-radius:12px;padding:8px';m.replaceChildren('Kopírování se nepovedlo, zkopíruj text z pole:',a);a.select()}}
$('xtalk').onclick=()=>{const n=(LN.filter(l=>eyes(l)>0).at(-1)||LN[0]).n;copyTalk(n,$('xtalkmsg'))};

/* ---------- příběhy ke čtení ---------- */
let sto=null,stok=0;
function story(id){const o=STO.find(x=>x.id===id);if(!o)return;sto=o;$('thc').innerHTML=`<h2>${esc(o.t)}</h2><p class="note">Čti nahlas. Ťuknutím na větu uvidíš překlad. Mikrofon pustí větu a hned nahrává i tebe, potom přehraje tebe a vzor po sobě. Tomu se říká stínování.</p><button class="big3" id="splay" style="margin-top:12px">Přehrát celý příběh</button>${o.s.map((x,i)=>`<div class="sr" id="sr${i}"><button class="stx" data-si="${i}"><span class="jp" lang="ja">${esc(x[1])}</span><small hidden>${esc(x[2])}</small></button><button class="sm sb" data-sp="${i}" aria-label="Přehrát větu">${svg('0 0 24 24',ICO.r,'ico')}</button><button class="sm sb" data-sh="${i}" aria-label="Stínovat větu">${svg('0 0 24 24',ICO.v,'ico')}</button></div>`).join('')}<button class="big3" id="sdone" style="margin-top:18px">Přečteno</button><p class="st" id="smsg" role="status"></p>`;$('theory').showModal();$('theory').scrollTop=0}
const sLine=i=>({t:'s',s:sto.s[i][1]});
async function sAll(){const t=++stok;for(let i=0;i<sto.s.length;i++){if(t!==stok||!$('theory').open)return;document.querySelectorAll('.sr').forEach((r,j)=>r.classList.toggle('on',j===i));await say(sLine(i));await new Promise(r=>setTimeout(r,600))}document.querySelectorAll('.sr').forEach(r=>r.classList.remove('on'))}
async function shadow(i,btn){if(mr&&mr.state==='recording'){mr.stop();return}stok++;const m=$('smsg');
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){m.textContent='Nahrávání tu nejde, opakuj větu nahlas po vzoru.';return say(sLine(i))}
 try{mst=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){m.textContent='Mikrofon není povolený. Povol ho v prohlížeči, nebo opakuj nahlas bez nahrávání.';return}
 const ch=[];mr=new MediaRecorder(mst);mr.ondataavailable=e=>e.data.size&&ch.push(e.data);
 mr.onstop=()=>{mst?.getTracks().forEach(t=>t.stop());mst=null;btn.classList.remove('rec');if(!ch.length||!$('theory').open)return;if(murl)URL.revokeObjectURL(murl);murl=URL.createObjectURL(new Blob(ch,{type:mr.mimeType}));m.textContent='Teď ty, potom vzor.';say.me=new Audio(murl);say.me.onended=()=>setTimeout(()=>say(sLine(i)),250);say.me.play().catch(()=>{})};
 mr.start();btn.classList.add('rec');m.textContent='Mluv spolu se vzorem. Klepni znovu, až domluvíš.';say(sLine(i));setTimeout(()=>{if(mr?.state==='recording')mr.stop()},7000)}
function sDoneF(){const k='s'+sto.id,first=!st.c[k];st.c[k]||=today();st.d[today()]=(st.d[today()]||0)+1;if(first)XP('r',10);save();$('smsg').textContent=first?'Přečteno, +10 XP.':'Přečteno. Body jsou jen za první přečtení.'}
$('theory').addEventListener('close',()=>{stok++;micStop();if(!$('tabs').hidden&&T==='slova')tab()});

/* ---------- poslech na procházku: česká otázka, pauza, japonská odpověď ---------- */
let wk=null;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function walkQ(){const U=started(),V=uniq(U.flatMap(l=>l.s)),sn=V.filter(j=>'rlmw'.split('').some(q=>rec(q,'w:'+j))),Wd=(sn.length>4?sn:V).map(word).map(w=>({x:wItem(w),cz:w.c.split(',')[0],jp:ruby(w),k:'w:'+w.j})),G=uniq((U.filter(lDone).length?U.filter(lDone):U).flatMap(l=>(l.g||[]).map(g=>g[0]+'|'+g[2]))).map(g=>g.split('|')).filter(g=>!g[0].includes('…')).map(([j,c])=>({x:{t:'s',s:j},cz:c.split(',')[0],jp:esc(j),k:''}));
 const all=shuf([...Wd,...G]).sort((a,b)=>(a.k?rec('l',a.k)?.s||0:1)-(b.k?rec('l',b.k)?.s||0:1));return shuf(all.slice(0,15))}
async function walk(){wk={q:walkQ(),i:0,tok:0,pause:false,txt:true,n:0};show('walk');$('wgo').textContent='Pauza';$('wnote').textContent=TTS?(cv?'Nech obrazovku zapnutou, po zhasnutí se poslech zastaví. Odpověz nahlas dřív, než zazní japonsky.':'Telefon nemá český hlas, otázku přečti z obrazovky. Přidáš ho v Nastavení › Převod textu na řeč.'):'Tenhle prohlížeč neumí mluvit, poslech na procházku tu nefunguje.';try{wk.lock=await navigator.wakeLock?.request('screen')}catch(e){}wrun()}
function wdraw(rev){const e=wk.q[wk.i];if(!e)return;$('wpb').firstChild.style.width=(wk.i/wk.q.length*100)+'%';$('wst').textContent=`${wk.i+1} z ${wk.q.length}`;$('wcz').textContent=`Jak se řekne: ${e.cz}?`;$('wjp').innerHTML=rev&&wk.txt?e.jp:rev?'…':'';$('wcz').hidden=!wk.txt}
function wring(on){const r=$('wring').firstChild;r.style.transition='none';r.style.width='0';if(on){r.getBoundingClientRect();r.style.transition='width 4s linear';r.style.width='100%'}}
async function wrun(){const t=++wk.tok,alive=()=>wk&&wk.tok===t&&!wk.pause;
 while(wk&&wk.i<wk.q.length){const e=wk.q[wk.i];wdraw(0);wring(0);await czP(`Jak se řekne: ${e.cz}?`);if(!alive())return;wring(1);await wait(4000);if(!alive())return;wdraw(1);await say(e.x);if(!alive())return;await wait(1200);if(!alive())return;await say(e.x);if(!alive())return;XP('l',2);dc('p');wk.n++;st.d[today()]=(st.d[today()]||0)+1;await wait(1500);if(!alive())return;wk.i++}
 if(wk&&wk.tok===t)wend()}
const wstop=()=>{if(!wk)return;wk.tok++;TTS?.cancel();say.a?.pause();try{wk.lock?.release()}catch(e){}};
function wend(){const n=wk.n;wstop();wk=null;$('ed').innerHTML=daruma(2);$('end').className='full';$('eh').textContent='Procházka hotová';$('ep').textContent='Japonštinu z uší dostaneš nejlíp tak, že odpověď řekneš nahlas dřív, než zazní.';$('e1l').textContent='Slyšeno';$('e1').textContent=plur(n,'položka','položky','položek');$('e2').textContent='+'+n*2;$('e3').textContent=days(streak());show('end');setTimeout(save,0)}
$('wgo').onclick=()=>{if(!wk)return;wk.pause=!wk.pause;$('wgo').textContent=wk.pause?'Pokračovat':'Pauza';if(wk.pause){wk.tok++;TTS?.cancel();say.a?.pause();wring(0)}else wrun()};
$('wnext').onclick=()=>{if(!wk)return;wk.tok++;TTS?.cancel();say.a?.pause();wk.i++;if(wk.i>=wk.q.length)return wend();if(wk.pause)wdraw(0);else wrun()};
$('wtxt').onclick=()=>{if(!wk)return;wk.txt=!wk.txt;$('wtxt').textContent=wk.txt?'Skrýt text':'Ukázat text';$('wcz').hidden=!wk.txt;if($('wjp').innerHTML)$('wjp').innerHTML=wk.txt?wk.q[wk.i].jp:'…'};
$('wx').onclick=()=>{const n=wk?.n||0;wstop();wk=null;save();go('slova')};

/* ---------- hry ---------- */
let gm=null;
const lchars=()=>{const L=LN.filter(l=>eyes(l)>0);return uniq((L.length?L:LN.slice(0,1)).flatMap(l=>zs(l)))};
const lwords=()=>{const L=LN.filter(l=>eyes(l)>0);return uniq((L.length?L:LN.slice(0,1)).flatMap(l=>l.s)).map(word)};
const GN={pexeso:'Pexeso',rychle:'Rychlé čtení',retez:'Slovní řetěz'};
function gOpen(g){gTimers();gm={g,t0:Date.now(),sc:0};show('game');$('gt').textContent=GN[g];$('gm').textContent='';({pexeso:gPex,rychle:gRy,retez:gRe})[g]()}
const gTimers=()=>{if(gm){clearInterval(gm.iv);clearTimeout(gm.to)}};
function gEnd(score,label,note){gTimers();const g=gm.g,b=st.gs[g],better=g==='pexeso'?!b||score<b:score>(b||0);if(score>0&&better)st.gs[g]=score;const xp=Math.min(30,g==='pexeso'?15:score*2);if(xp)XP('r',xp);dc('g');st.d[today()]=(st.d[today()]||0)+1;
 $('ed').innerHTML=daruma(2);$('end').className=better&&score?'full':'';$('eh').textContent=better&&score&&b?'Nový rekord!':'Konec hry';$('ep').textContent=note+(st.gs[g]?` Nejlépe: ${g==='pexeso'?st.gs[g]+' s':st.gs[g]}.`:'');$('e1l').textContent=label;$('e1').textContent=g==='pexeso'?score+' s':score;$('e2').textContent='+'+xp;$('e3').textContent=days(streak());gm=null;show('end');setTimeout(save,0)}
function gPex(){const C=shuf(lchars()).slice(0,3),Wd=shuf(lwords()).slice(0,3),P=[...C.map((c,i)=>[{h:`<span class="jp" lang="ja">${c}</span>`,s:kI(c)},{h:`<span>${ROM[c]}</span>`}]),...Wd.map(w=>[{h:`<span class="jp" lang="ja" style="font-size:24px">${esc(w.k)}</span>`,s:wItem(w)},{h:PICS[w.j]?pic(w.j):`<span style="font-size:16px;text-align:center;padding:4px">${esc(w.c)}</span>`,s:wItem(w)}])];
 gm.cards=shuf(P.flatMap((p,i)=>p.map(c=>({...c,id:i}))));gm.open=[];gm.done=new Set;gm.mv=0;
 gm.iv=setInterval(()=>$('gs').textContent=Math.round((Date.now()-gm.t0)/1000)+' s',500);
 $('gb').innerHTML=`<div class="pex">${gm.cards.map((c,i)=>`<button class="gc" data-gc="${i}" aria-label="Kartička ${i+1}"><span class="bk">筆</span><span class="fc">${c.h}</span></button>`).join('')}</div>`;$('gm').textContent='Najdi dvojice: znak a čtení, slovo a obrázek.'}
function gPexClick(i){const c=gm.cards[i],b=$('gb').querySelector(`[data-gc="${i}"]`);if(gm.done.has(i)||gm.open.includes(i)||gm.open.length>1)return;b.classList.add('up');if(c.s)say(c.s);gm.open.push(i);
 if(gm.open.length===2){gm.mv++;const[a,d]=gm.open;if(gm.cards[a].id===gm.cards[d].id){gm.done.add(a).add(d);gm.open=[];[a,d].forEach(j=>$('gb').querySelector(`[data-gc="${j}"]`).classList.add('ok'));if(gm.done.size===gm.cards.length){const t=Math.round((Date.now()-gm.t0)/1000);gm.to=setTimeout(()=>gEnd(t,'Čas',`Hotovo za ${plur(gm.mv,'tah','tahy','tahů')}.`),700)}}
  else gm.to=setTimeout(()=>{gm.open.forEach(j=>$('gb').querySelector(`[data-gc="${j}"]`).classList.remove('up'));gm.open=[]},900)}}
function gRy(){gm.left=60;gm.iv=setInterval(()=>{gm.left--;$('gs').textContent=gm.left+' s';if(gm.left<=0)gEnd(gm.sc,'Správně',`Za minutu ${plur(gm.sc,'správná odpověď','správné odpovědi','správných odpovědí')}.`)},1000);$('gs').textContent='60 s';gRyNext()}
function gRyNext(){const C=lchars(),W2=lwords(),w=gm.sc>=8&&Math.random()<.4,it=w?wItem(shuf(W2)[0]):kI(shuf(C)[0]),ans=it.r,pool=w?W2.map(x=>x.r):C.length>4?C.map(c=>ROM[c]):Object.values(ROM),opts=shuf([ans,...others(ans,pool)]);gm.it={ans,opts,it};
 $('gb').innerHTML=`<p class="gq jp" lang="ja">${esc(it.t==='k'?it.ch:it.k)}</p><p class="gsc">${gm.sc} správně</p><div class="opts">${opts.map((o,i)=>`<button class="opt" data-gr="${i}">${esc(o)}</button>`).join('')}</div>`}
function gRyClick(i,b){if(gm.lock)return;const ok=gm.it.opts[i]===gm.it.ans;b.classList.add(ok?'right':'wrong');if(ok){gm.sc++;say(gm.it.it)}else $('gb').querySelectorAll('.opt').forEach(o=>{if(o.textContent===gm.it.ans)o.classList.add('right')});gm.lock=1;gm.to=setTimeout(()=>{gm.lock=0;if(gm&&gm.left>0)gRyNext()},ok?250:900)}
const SM={'ゃ':'や','ゅ':'ゆ','ょ':'よ','っ':'つ','ぁ':'あ','ぃ':'い','ぅ':'う','ぇ':'え','ぉ':'お'};
const lastK=k=>{let c=k.at(-1);if(c==='ー')c=k.at(-2);return SM[c]||c};
function gRe(){const kn=new Set(lchars()),lw=lwords(),seen=new Set;gm.pool=[...lw,...W.filter(w=>[...w.k].every(c=>kn.has(c)||SM[c]))].filter(w=>!seen.has(w.k)&&seen.add(w.k));gm.used=new Set;
 const st0=shuf(gm.pool).find(w=>gm.pool.some(v=>v.k!==w.k&&v.k[0]===lastK(w.k)));if(!st0){$('gb').innerHTML='<p class="gsc">Na řetěz zatím znáš málo slov. Vrať se po další lekci.</p>';return}gm.cur=st0;gm.used.add(st0.k);$('gm').textContent='Vyber slovo, které začíná posledním znakem.';gReDraw()}
function gReDraw(){const w=gm.cur,l=lastK(w.k),ok=gm.pool.filter(v=>!gm.used.has(v.k)&&v.k[0]===l);$('gs').textContent=plur(gm.sc,'článek','články','článků');
 if(!ok.length)return gEnd(gm.sc,'Délka řetězu',w.k.endsWith('ん')?'Slovo končí na ん, na to nic nenavážeš. Tak končí i japonská hra shiritori.':`Na ${l} už neznáš další slovo. Řetěz je kompletní!`);
 const a=shuf(ok)[0],bad=shuf(gm.pool.filter(v=>v.k[0]!==l&&v.k!==w.k)).slice(0,3),opts=shuf([a,...bad]);gm.opts=opts;gm.ans=a;
 $('gb').innerHTML=`<div class="rc"><span class="pp">${pic(w.j)}</span><p class="jp" lang="ja">${esc(w.k.slice(0,-1))}<mark>${esc(w.k.slice(-1))}</mark></p><small>${esc(w.c)}</small></div><div class="opts">${opts.map((o,i)=>`<button class="opt ro" data-gx="${i}"><span class="pp">${pic(o.j)}</span><span class="jp" lang="ja">${esc(o.k)}</span></button>`).join('')}</div>`;say(wItem(w))}
function gReClick(i,b){if(gm.lock)return;const o=gm.opts[i];if(o.k[0]===lastK(gm.cur.k)&&!gm.used.has(o.k)){gm.sc++;gm.used.add(o.k);gm.cur=o;b.classList.add('right');gm.lock=1;gm.to=setTimeout(()=>{gm.lock=0;gReDraw()},400)}else{b.classList.add('wrong');gm.lock=1;$('gb').querySelectorAll('.opt').forEach((x,j)=>{if(gm.opts[j]===gm.ans)x.classList.add('right')});gm.to=setTimeout(()=>gEnd(gm.sc,'Délka řetězu',`${o.k} začíná na ${o.k[0]}, potřeboval jsi ${lastK(gm.cur.k)}.`),1300)}}
$('gb').addEventListener('click',e=>{if(!gm)return;const b=e.target.closest('button');if(!b)return;if(b.dataset.gc)gPexClick(+b.dataset.gc);else if(b.dataset.gr)gRyClick(+b.dataset.gr,b);else if(b.dataset.gx)gReClick(+b.dataset.gx,b)});
$('gx').onclick=()=>{gTimers();gm=null;go('slova')};

/* ---------- vlastní sady ---------- */
let sid=null;
function setOpen(id){if(id==='new'){id='s'+Date.now().toString(36);st.sets[id]={n:'',i:[],t:Date.now()}}sid=id;const v=st.sets[id];$('sdh').textContent=v.n?'Upravit sadu':'Nová sada';$('sdn').value=v.n;
 const lw=uniq(LN.flatMap(l=>l.s)),grp=[['Slova z lekcí',lw.map(j=>'w:'+j)],['Další slova',W.map(w=>'w:'+w.j).filter(k=>!lw.includes(k.slice(2)))],['Znaky z lekcí',uniq(LN.flatMap(l=>zs(l))).map(c=>'k:'+c)]];
 $('sdl').innerHTML=grp.map(([n,L])=>`<h4>${n}</h4><div class="chips">${L.filter(k=>ALL[k]).map(k=>{const x=ALL[k];return `<button class="chip" data-k="${k}" aria-pressed="${v.i.includes(k)}">${x.t==='w'?pic(x.j)+`<span class="jp" lang="ja">${esc(x.k)}</span> ${esc(x.c)}`:`<span class="jp" lang="ja" style="font-size:22px;padding-left:8px">${x.ch}</span> ${x.r}`}</button>`}).join('')}</div>`).join('');
 setCount();$('setd').showModal();$('setd').scrollTop=0;if(!v.n)$('sdn').focus()}
const setCount=()=>{$('sdm').textContent=`Vybráno ${plur(st.sets[sid].i.length,'položka','položky','položek')}. Klepnutím přidáš nebo odebereš.`};
$('sdl').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;const v=st.sets[sid],k=b.dataset.k,i=v.i.indexOf(k);if(i<0)v.i.push(k);else v.i.splice(i,1);b.setAttribute('aria-pressed',i<0);v.t=Date.now();setCount()};
$('sdn').oninput=e=>{st.sets[sid].n=e.target.value.slice(0,40);st.sets[sid].t=Date.now()};
const setClose=()=>{const v=st.sets[sid];if(v&&!v.n&&!v.i.length)delete st.sets[sid];else if(v&&!v.n.trim())v.n='Moje sada';save();$('setd').close();tab()};
$('sdok').onclick=setClose;$('sdx').onclick=setClose;$('setd').addEventListener('cancel',e=>{e.preventDefault();setClose()});
$('sddel').onclick=()=>{const v=st.sets[sid];if(v)st.sets[sid]={...v,i:[],del:true,t:Date.now()};save();$('setd').close();tab()};
$('tabs').addEventListener('click',e=>{const b=e.target.closest('[data-set]');if(b)setOpen(b.dataset.set)});

/* ---------- konec lekce: ukáže se hned, ukládání běží mimo ---------- */
function ending(){if(ses.rev){const o=st.dc[today()]||={};o.r=1}if(ses.test){const po=ses.test,g=ses.g,n=ses.n,pc=Math.round(g/n*100),pass=g/n>=.8,nx=LN.find(l=>l.n>po);st.ts[po]=Math.max(st.ts[po]||0,pc);if(pass)st.c['t'+po]||=today();
  $('ed').innerHTML=daruma(pass?2:1);$('end').className=pass?'full':'';$('eh').textContent=pass?'Test splněn':'Ještě ne';
  $('ep').textContent=pass?`Máš ${pc} %. ${nx?`Lekce ${nx.n} je odemčená.`:'Další lekce se odemkne hned, jak přibude.'}`:`Máš ${pc} %, na splnění je potřeba 80 %. Zopakuj si ${uniq(ses.bad).slice(0,6).join(', ')} a zkus test znovu.`;
  $('e1l').textContent='Správně';$('e1').textContent=`${g} z ${n}`;$('e2').textContent='+'+(ses.xp||0);$('e3').textContent=days(streak());delete pos.cesta;show('end');setTimeout(save,0);return}
 const s=ses.step,n=ses.ok.size+ses.tr.size;if(!n)return go(T);
 if(s&&s.q.every(qDone))st.c[s.key]||=today();
 const dOk=s?.id==='d'&&ses.ok.size>=Math.ceil(ses.n*.8);if(dOk)st.c[s.key]||=today();
 const full=s&&!s.extra&&!ses.was&&lDone(s.l);if(s&&lDone(s.l))st.c[`l${s.l.n}-done`]||=today();const e=s?eyes(s.l):2,sec=Math.round((Date.now()-ses.t)/1000),rest=s&&steps(s.l).filter(x=>!x.extra&&!sDone(x)).length,mem=ses.q.slice(0,ses.n).filter(x=>x.plan!=='t').length;
 $('ed').innerHTML=daruma(e);$('end').className=full?'full':'';
 $('eh').textContent=s?.id==='d'&&!dOk?'Skoro!':full?`Lekce ${s.l.n} hotová`:s?'Krok hotový':'Hotovo';
 $('ep').textContent=s?.id==='d'&&!dOk?`Správně ${Math.min(ses.ok.size,ses.n)} z ${ses.n}. Na splnění kroku potřebuješ aspoň 80 %, zkus scénku znovu.`:full?'Daruma vidí na obě oči. V Japonsku se druhé oko maluje, když splníš cíl.':s&&rest?`Do druhého oka ${plur(rest,'zbývá krok','zbývají kroky','zbývá kroků').replace(/^(\d+) (zbýv\S+)/,'$2 $1')}.`:'Daruma má radost. Zítra se uvidíte zas.';
 $('e1l').textContent=mem?'Správně':'Obtaženo';$('e1').textContent=mem?`${Math.min(ses.ok.size,mem)} z ${mem}`:ses.tr.size;
 $('e2').textContent='+'+(ses.xp||0);$('e3').textContent=days(streak());
 if(s)delete pos.cesta;show('end');setTimeout(save,0)}
/* v denním plánu navazuje konec kroku rovnou na další */
new MutationObserver(()=>{if($('end').hidden)return;const n=chain&&nextUp();$('estop').hidden=!n;$('econt').textContent=n?`Dál: ${n.go==='opakovani'?'opakování':n.nx||n.t}`:'Pokračovat';if(n&&!$('end').classList.contains('full'))$('ep').textContent=n.go==='opakovani'?'Teď opakování.':'Pokračuj, dokud to jde. Když ne, nic se neděje, naváže se zítra.';if(chain&&!n){chain=false;T='cesta';pos={};if(!$('end').classList.contains('full')){$('end').className='full';$('ed').innerHTML=daruma(2);$('eh').textContent='Na dnes hotovo';$('ep').textContent='Zítra se uvidíte zas.'}}}).observe($('end'),{attributes:true,attributeFilter:['hidden']});
$('econt').onclick=()=>{const n=chain&&nextUp();if(n)go(n.go);else go(T)};
$('estop').onclick=()=>{chain=false;T='cesta';pos={};go(T)};

/* ---------- ovládání ---------- */
$('tabs').addEventListener('click',e=>{const so=e.target.closest('[data-story]');if(so)return story(+so.dataset.story);if(e.target.closest('#dgo')){const n=nextUp();if(n){chain=true;return go(n.go)}}const op=e.target.closest('[data-op]');if(op){const k=op.dataset.op;opn.has(k)?opn.delete(k):opn.add(k);tab();document.querySelector(`[data-op="${k}"]`)?.focus({preventScroll:true});return}const b=e.target.closest('[data-go]'),h=e.target.closest('[data-th]');if(b)go(b.dataset.go);if(h)theory(+h.dataset.th)});
$('theory').addEventListener('click',e=>{const si=e.target.closest('[data-si]'),sp=e.target.closest('[data-sp]'),sh=e.target.closest('[data-sh]');if(si){const m=si.querySelector('small');m.hidden=!m.hidden;stok++;return say(sLine(+si.dataset.si))}if(sp){stok++;return say(sLine(+sp.dataset.sp))}if(sh)return shadow(+sh.dataset.sh,sh);if(e.target.closest('#splay'))return sAll();if(e.target.closest('#sdone'))return sDoneF();const tk=e.target.closest('[data-talk]');if(tk)return copyTalk(+tk.dataset.talk,$('thmsg'));const gs=e.target.closest('[data-gs]');if(gs)return say({t:'s',s:theory.l.g[+gs.dataset.gs][0]});const b=e.target.closest('[data-say]');if(b)say(ALL[b.dataset.say]);if(e.target===$('theory')||e.target.closest('#thx'))$('theory').close()});
$('script').onclick=e=>{const b=e.target.closest('button');if(b){st.o={...st.o,script:b.dataset.s,t:Date.now()};save();tab()}};
$('voice').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.v){st.o={...st.o,voice:b.dataset.v,t:Date.now()};save();tab()}say(ALL['w:'+(LN[0]?.s[0]||'愛')]||ALL['k:あ'])};
$('furi').onchange=e=>{st.o={...st.o,furi:e.target.checked,t:Date.now()};save()};$('kj').onchange=e=>{st.o={...st.o,kj:e.target.checked,t:Date.now()};save();tab()};
$('romaji').onchange=e=>{st.o={...st.o,romaji:e.target.checked,t:Date.now()};save()};
$('xcopy').onclick=async()=>{const t=JSON.stringify(st);$('xcode').value=t;try{await navigator.clipboard.writeText(t);$('xmsg').textContent='Zkopírováno.'}catch(e){$('xcode').select();$('xmsg').textContent='Kód je v poli, zkopíruj ho ručně.'}};
$('xload').onclick=()=>{try{const b=JSON.parse($('xcode').value);if(!b||typeof b.i!=='object')throw 0;merge(st,b);save();tab();$('xcode').value='';$('xmsg').textContent='Postup je načtený.'}catch(e){$('xmsg').textContent='Tohle není platný kód. Zkopíruj ho na druhém zařízení znovu celý.'}};
const nm=k=>{const x=ALL[k];return x?(x.t==='k'?(x.kat?x.ch:x.h):k.startsWith('j:')?x.j:x.k):k};
const MD={p:'podobné znaky',c:'částice',d:'scénka',0:'obtahování',1:'jen začátky',2:'zpaměti',r:'čtení',l:'poslech',lb:'skládání',v:'mluvení'};
const protocol=()=>{const L=lg.slice(-12),t=today(),wk=Object.entries(st.i).filter(([k])=>ALL[k]).map(([k,v])=>[nm(k),v.s,v.d-t]);
 const tx=[`PROTOKOL FUDE ${new Date().toLocaleDateString('cs-CZ')}, posledních ${L.length} pokusů`,...L.map(e=>`${nm(e.k)} · ${MD[e.m]} · ${e.r==='ok'?'ok':e.r==='bad'?'ŠPATNĚ':'bez hodnocení'} · opravy ${e.x} · ${Math.round(e.ms/1000)} s${e.e?.length?' · '+e.e.map(q=>`znak ${q.c+1} tah ${q.n+1}: ${q.w}`).join(' | '):''}`),'','Slabé položky (stupeň 0 až 1): '+(wk.filter(w=>w[1]<=1).map(w=>w[0]+' (stupeň '+w[1]+')').join(', ')||'žádné')].join('\n');
 return tx+'\n\nJSON:\n'+JSON.stringify({v:1,pozn:'s = tahy po znacích, body [x,y] 0-109; e = odmítnuté tahy; i = [položka, stupeň 0-5, dní do opakování]',l:L,i:wk,dov:Object.entries(st.k).filter(([k])=>ALL[k.slice(2)]).map(([k,v])=>[k[0],nm(k.slice(2)),v.s,v.d-t])})};
$('xlog').onclick=async()=>{if(!lg.length){$('xlogmsg').textContent='Zatím tu nic není. Nejdřív něco napiš.';return}const t=protocol(),c=$('xlogcode');try{await navigator.clipboard.writeText(t);c.hidden=true;$('xlogmsg').textContent='Zkopírováno. Vlož to do chatu.'}catch(e){c.value=t;c.hidden=false;c.select();$('xlogmsg').textContent='Kopírování se nepovedlo. Zkopíruj text z pole.'}};
const go=h=>{if(location.hash.slice(1)===h)route();else location.hash=h};
let first=true;function route(){if(!$('tabs').hidden&&!first)pos[T]=scrollY;first=false;stopAn();micStop();if(wk){wstop();wk=null}if(gm){gTimers();gm=null}if($('theory').open)$('theory').close();const h=location.hash.slice(1);
 const s=LN.flatMap(steps).find(x=>x.key===h);
 if(s){const u=s.q.filter(e=>!qDone(e));return start(u.length?u:s.q,s)}
 if(LES[h]){const u=LES[h].filter(x=>!ok(x));return start((u.length?u:LES[h]).map(x=>({x,plan:'b',kan:false})))}
 if(h.startsWith('sada-')&&st.sets[h.slice(5)]){const I=st.sets[h.slice(5)].i.filter(k=>ALL[k]);if(I.length)return start(shuf(I.flatMap(k=>{const x=ALL[k],w=x.t==='w';const sk=(w?['w','r','l','m']:['w','r','l']).sort((a,b)=>(rec(a,k)?.s||0)-(rec(b,k)?.s||0))[0];return[{x,plan:sk==='w'?(st.i[k]?.s>0?'m':'b'):sk==='r'?'r':sk==='m'?'v':w&&[...x.k].length>1?'lb':'l'}]})))}
 if(h.startsWith('test-')&&TS.includes(+h.slice(5))&&LN.some(l=>l.n===+h.slice(5))){const q=testQ(+h.slice(5));if(q.length)return start(q,null,+h.slice(5))}
 if(h==='prochazka')return walk();
 if(h.startsWith('hra-')&&GN[h.slice(4)])return gOpen(h.slice(4));
 if(h==='dvojice'){const q=pairQ(knownPairs(),12);if(q.length)return start(q)}
 if(h==='opakovani'){const q=shuf(dueI().slice(0,RV)).map(({k,s})=>{const x=ALL[k];return s==='w'?{x,plan:'m',kan:k.startsWith('j:')}:{x,plan:s==='r'?(x.t==='c'?'c':'r'):s==='m'?'v':x.t==='w'&&[...x.k].length>1?'lb':'l'}});if(q.length){start(q);ses.rev=1;return}}
 ses=null;T=['znaky','slova','ja'].includes(h)?h:'cesta';show('tabs');tab();
 scrollTo(0,pos[T]||0)}
addEventListener('hashchange',route);document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer){clearTimeout(timer);push()}});
if(!st.c.mig2){LN.forEach(l=>{if(steps(l).filter(x=>'abms'.includes(x.id)).every(sDone))st.c[`l${l.n}-done`]||=today()});st.c.mig2=1;save()}
route();
(window.requestIdleCallback||(f=>setTimeout(f,900)))(()=>audio(),{timeout:2500});
}
