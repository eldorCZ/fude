# Písma jen se znaky, které aplikace používá. Spustit z kořene, když přibudou nová kandži. Potřebuje fonttools, brotli a rozbalené balíčky @fontsource/m-plus-rounded-1c a @fontsource/klee-one v tools/src/.
import re,subprocess,os,glob,tempfile
from fontTools.merge import Merger
txt=set(''.join(open(f,encoding='utf8').read() for f in ['index.html','app.js','data.js','lessons.js']))
txt|=set(map(chr,range(32,383)))|set('„“–…　')|set(map(chr,range(0x3041,0x30fd)))
for f in glob.glob('fonts/*'): os.remove(f)
css=''
for pkg,w,fam,kanji in [('m-plus-rounded-1c',500,'M PLUS Rounded 1c',0),('m-plus-rounded-1c',700,'M PLUS Rounded 1c',0),('m-plus-rounded-1c',800,'M PLUS Rounded 1c',0),('klee-one',600,'Klee One',1)]:
    src=f'tools/src/{pkg}/package';parts=[];left={c for c in txt if kanji or not '一'<=c<='鿿'};tmp=tempfile.mkdtemp()
    for m in re.finditer(r'@font-face\s*{(.*?)}',open(f'{src}/{w}.css').read(),re.S):
        u=re.search(r'url\(\./files/([^)]+\.woff2)\)',m[1])[1];r=re.search(r'unicode-range:\s*([^;]+);',m[1])
        rs=[x.strip()[2:].split('-') for x in r[1].split(',')] if r else [['0','ffff']]
        use=[c for c in left if any(int(a[0],16)<=ord(c)<=int(a[-1],16) for a in rs)]
        if not use: continue
        left-=set(use);o=f'{tmp}/{len(parts)}.ttf'
        subprocess.run(['pyftsubset',f'{src}/files/{u}','--text='+''.join(use),'--drop-tables+=GSUB,GPOS,GDEF,vhea,vmtx,VORG,BASE,STAT','--no-hinting','--output-file='+o],check=True,capture_output=True);parts.append(o)
    n=f'{pkg}-{w}.woff2';t=Merger().merge(parts);t.flavor='woff2';t.save('fonts/'+n);print(n,len(parts),os.path.getsize('fonts/'+n))
    css+=f'@font-face{{font-family:"{fam}";font-weight:{w};font-display:swap;src:url(fonts/{n}) format("woff2")}}\n'
open('fonts.css','w').write(css)
