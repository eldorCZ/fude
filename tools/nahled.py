# Náhled a zveřejnění. Spouštět z kořene repozitáře.
#   python3 tools/nahled.py            zkopíruje rozpracované soubory z kořene do nahled/ (commitni jen nahled/)
#   python3 tools/nahled.py zverejni   převede nahled/ zpět do kořene, smaže ho a spustí bump.py
import os,shutil,subprocess,sys
F=['app.js','lessons.js','accent.js','kanji.js','data.js','pics.js']
R=[('<title>Fude, japonské psaní</title>','<title>Fude, náhled</title>'),
('<link rel="stylesheet" href="fonts.css">','<link rel="stylesheet" href="../fonts.css">'),
('<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="icon-192.png">','<link rel="icon" href="../icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="../icon-192.png">'),
('<div class="card"><h3>Dovednosti</h3>','<p class="pv">Náhled. Na začátku si vzal tvůj postup, ale co tu uděláš, se do aplikace nepřenese.</p><div class="card"><h3>Dovednosti</h3>'),
('<script src="data.js"></script><script src="lessons.js"></script><script src="accent.js"></script><script src="kanji.js"></script><script src="pics.js"></script><script src="app.js"></script>\n<script>if("serviceWorker"in navigator&&location.protocol==="https:"&&!window.claude){const c=navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(c&&!document.getElementById("tabs").hidden&&!document.querySelector("dialog[open]"))location.reload()});navigator.serviceWorker.register("sw.js").catch(()=>{})}</script>',
 """<script>window.FUDE_LS='fude-nahled-v1';window.FUDE_BASE='../';try{if(!localStorage.getItem('fude-nahled-v1')&&localStorage.getItem('fude-v1'))localStorage.setItem('fude-nahled-v1',localStorage.getItem('fude-v1'))}catch(e){}</script>
<script src="data.js"></script><script src="lessons.js"></script><script src="accent.js"></script><script src="kanji.js"></script><script src="pics.js"></script><script src="app.js"></script>""")]
back=sys.argv[1:]==['zverejni']
src,dst=('nahled','.') if back else ('.','nahled')
s=open(src+'/index.html',encoding='utf8').read()
for a,b in R:
    if back:a,b=b,a
    assert s.count(a)==1,a;s=s.replace(a,b)
os.makedirs(dst,exist_ok=True)
for f in F:shutil.copy(src+'/'+f,dst+'/'+f)
open(dst+'/index.html','w',encoding='utf8').write(s)
if back:shutil.rmtree('nahled');subprocess.run([sys.executable,'tools/bump.py'],check=True)
