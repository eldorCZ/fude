# Hlas Mei pro věty ze scének, příběhů a Teorie (lines.js). Spustit z kořene po přidání scény do lessons.js. Potřebuje pyopenjtalk a ffmpeg.
import json,re,subprocess,base64,numpy as np,pyopenjtalk
src=open('lessons.js',encoding='utf8').read()
L=set(re.findall(r'\["[abs]",\s*"([^"]+)"',src))
L|={t for t in re.findall(r"\['([^'\]]+)','[^']*','[^']*'\]",src) if '…' not in t}  # věty z Teorie (g), pro poslech na procházku
A={}
for t in sorted(L):
    if '＊' in t: continue
    x,sr=pyopenjtalk.tts(t.replace(' ',''),speed=0.85)
    x=np.concatenate([x/max(1,abs(x).max())*28000,np.zeros(2400)]).astype('<i2')
    A[t]=base64.b64encode(subprocess.run(f'ffmpeg -v error -f s16le -ar {sr} -ac 1 -i - -ar 24000 -b:a 40k -f mp3 -'.split(),input=x.tobytes(),capture_output=True).stdout).decode()
    print(t,pyopenjtalk.g2p(t.replace(' ',''),kana=True))
open('lines.js','w',encoding='utf8').write('window.LINES='+json.dumps(A,ensure_ascii=False,separators=(',',':'))+';\n')
