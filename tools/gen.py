import sys,json,re
sys.path.insert(0,'tools')
import content as C
# 1) slova do build_data.py
b=open('tools/build_data.py',encoding='utf8').read()
have=set(l.split('|')[1] for l in b.split('W="""')[1].split('""".split')[0].split('\n') if '|' in l)
rows=[]
used=[]
for l in C.LS:
    for j in l['s']:
        if j in have or j in used: continue
        used.append(j)
        kana=[k for k,v in C.HW.items() if v[0]==j]
        if kana: k=kana[0];v=C.HW[k];rows.append(f'{k}|{j}|{v[1]}|{v[2]}')
        elif j in C.KW: v=C.KW[j];rows.append(f'{j}|{j}|{v[0]}|{v[1]}')
        else: raise SystemExit('chybí slovo '+j)
if rows:
    b=b.replace('""".split',  '\n'+'\n'.join(rows)+'""".split',1) if rows[0] not in b else b
b=b.replace('H="あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ"','H="あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽゃゅょ"')
b=b.replace("clip({'を':'オ','ぢ':'ジ','づ':'ズ'}.get(c,K[i]),c)","clip({'を':'オ','ぢ':'ジ','づ':'ズ','ゃ':'ヤ','ゅ':'ユ','ょ':'ヨ'}.get(c,K[i]),c)")
open('tools/build_data.py','w',encoding='utf8').write(b)
# 2) lessons.js
s=open('lessons.js',encoding='utf8').read()
ent=[]
for l in C.LS:
    o={'n':l['n'],'t':l['t'],'z':l['z'],'s':l['s'],'g':l['g'],'p':l['p'],'d':l['d']}
    if l['kt']: o['kt']=1
    ent.append(json.dumps(o,ensure_ascii=False))
assert '"n": 8' not in s and '{"n":8' not in s
s=s.replace('\n];\n// Testy',',\n'+',\n'.join(ent)+'\n];\n// Testy',1)
s=re.sub(r'window\.TESTS=\[[^\]]*\];','window.TESTS='+json.dumps(C.TESTS)+';',s)
st=[]
for id_,po,t,jp,cz in C.STORIES:
    st.append(json.dumps({'id':id_,'po':po,'t':t,'s':[['s',a,c] for a,c in zip(jp,cz)]},ensure_ascii=False))
s=re.sub(r'\}\]\};?\s*$','}]',s) if False else s
i=s.rindex(']')
s=s[:i]+',\n'+',\n'.join(st)+s[i:]
open('lessons.js','w',encoding='utf8').write(s)
print(len(rows),'nových slov',len(ent),'lekcí')
