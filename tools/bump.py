# Po každé změně: přepočítá verzi mezipaměti v sw.js, jinak telefony zůstanou na staré verzi. Spouštět z kořene repozitáře.
import re,json,hashlib,os
s=open('sw.js',encoding='utf8').read()
F=json.loads(re.search(r'F=(\[.*?\]);',s)[1])
miss=[f for f in F if f!='./' and not os.path.exists(f)]
assert not miss,miss
for f in ['app.js','data.js','audio.js','pics.js','lessons.js']: assert f in F,f
v=hashlib.sha1(b''.join(open(f,'rb').read() for f in F if f!='./')).hexdigest()[:8]
open('sw.js','w',encoding='utf8').write(re.sub(r'V="fude-\w+"',f'V="fude-{v}"',s,count=1));print(v)
