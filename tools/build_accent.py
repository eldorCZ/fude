# Melodický přízvuk slov z WORDS (accent.js). Spustit z kořene po přidání slov. Potřebuje pyopenjtalk a node.
# Číslo = mora, po které hlas klesne; 0 = nekleslá (heiban). Hodnoty ověř proti slovníku (OJAD, Jisho), OpenJTalk se může plést.
import json,subprocess,pyopenjtalk
W=json.loads(subprocess.run(['node','-e',"global.window={};require(process.cwd()+'/data.js');console.log(JSON.stringify(window.WORDS))"],capture_output=True,text=True).stdout)
A={}
for k,j,r,c in W:
    f=pyopenjtalk.run_frontend(j)
    A[j]=f[0]['acc'] if len(f)==1 else 0
    print(k,j,A[j],'' if len(f)==1 else '<<< víc slov, zkontroluj')
open('accent.js','w',encoding='utf8').write('window.ACC='+json.dumps(A,ensure_ascii=False,separators=(',',':'))+';\n')
