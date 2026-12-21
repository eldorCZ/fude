import sys,unicodedata
sys.path.insert(0,'.')
import content as C
H=['あいうえお','かきくけこ','さしすせそ','たちつてと','なにぬねの','はひふへほん','まみむめも']
hira=set(''.join(H)); kata=set()
SET=set('＊、。？… 　０１２３４５６７８９')
SETW=['ありがとう','ありがとうございます','おはようございます','こんにちは','はじめまして','わたし','げんき','いいえ','はい','そうですか','ですか','です','ください']
bad=0
def chk(n,t):
    global bad
    for sw in sorted(SETW,key=len,reverse=True): t=t.replace(sw,'')
    for c in t:
        if c in SET or c.isascii() or '一'<=c<='鿿' or (c=='ー' and n>=18): continue
        if '\u30a1'<=c<='\u30fa':
            b=unicodedata.normalize('NFD',c)[0]
            if c in 'ッャュョ': ok=n>=30
            else: ok=c in kata or (b in kata and n>=27)
        else:
            ok=c in hira
            if c in 'ゃゅょ' and n<16: ok=False
        if not ok and c not in '゛゜': print('L',n,'chyba',c,'ve',t);bad+=1
stor={po:(s,j) for _,po,s,j,_ in [(a,b,c,d,e) for a,b,c,d,e in [(x[0],x[1],x[2],x[3],x[4]) for x in C.STORIES]]}
for l in C.LS:
    for c in l['z']:
        (kata.add(chr(ord(c)+96)) if l['kt'] else hira.add(c))
    for t in [g[0] for g in l['g']]+[d[1] for d in l['d']]+l['s']: chk(l['n'],t)
    for st in C.STORIES:
        if st[1]==l['n']:
            for t in st[3]: chk(l['n'],t)
print('chyb',bad)
