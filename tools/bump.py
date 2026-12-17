# Po každé změně: sestaví seznam souborů pro offline a novou verzi mezipaměti v sw.js, jinak telefony zůstanou na staré verzi. Spouštět z kořene repozitáře.
import re,json,hashlib,glob
s=open('sw.js',encoding='utf8').read()
F=sorted(f for p in ['*.html','*.js','*.css','*.png','*.svg','*.webmanifest','fonts/*'] for f in glob.glob(p) if f!='sw.js')
for f in ['index.html','app.js','data.js','audio.js','pics.js','lessons.js']: assert f in F,f
v=hashlib.sha1(b''.join(open(f,'rb').read() for f in F)).hexdigest()[:8]
s=re.sub(r'V="fude-\w+"',f'V="fude-{v}"',s,count=1)
s=re.sub(r'F=\[.*?\];',lambda m:'F='+json.dumps(['./']+F)+';',s,count=1)
open('sw.js','w',encoding='utf8').write(s);print(v,len(F))
