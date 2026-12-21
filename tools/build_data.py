import re,json,subprocess,base64,numpy as np,pyopenjtalk
W="""あたま|頭|atama|hlava
かみ|髪|kami|vlasy
め|目|me|oko
はな|鼻|hana|nos
みみ|耳|mimi|ucho
くち|口|kuchi|ústa
て|手|te|ruka
あし|足|ashi|noha
やま|山|yama|hora
かわ|川|kawa|řeka
うみ|海|umi|moře
つき|月|tsuki|měsíc
ひ|日|hi|slunce, den
き|木|ki|strom
はな|花|hana|květina
あめ|雨|ame|déšť
いぬ|犬|inu|pes
ねこ|猫|neko|kočka
さかな|魚|sakana|ryba
とり|鳥|tori|pták
むし|虫|mushi|hmyz
かめ|亀|kame|želva
すし|寿司|sushi|suši
ごはん|ご飯|gohan|rýže, jídlo
にく|肉|niku|maso
みず|水|mizu|voda
たまご|卵|tamago|vejce
おちゃ|お茶|ocha|čaj
でんしゃ|電車|densha|vlak
えき|駅|eki|nádraží
くるま|車|kuruma|auto
きっぷ|切符|kippu|jízdenka
かばん|鞄|kaban|taška
ちず|地図|chizu|mapa
いえ|家|ie|dům
かさ|傘|kasa|deštník
ほん|本|hon|kniha
とけい|時計|tokei|hodiny
かぎ|鍵|kagi|klíč
いす|椅子|isu|židle
あい|愛|ai|láska
うえ|上|ue|nahoře
え|絵|e|obrázek
あおい|青い|aoi|modrý
かお|顔|kao|obličej
あき|秋|aki|podzim
かく|書く|kaku|psát, kreslit
いけ|池|ike|rybník
こえ|声|koe|hlas
いいえ|いいえ|iie|ne (odpověď)
いく|行く|iku|jít
ここ|ここ|koko|tady
そこ|そこ|soko|tam (u tebe)
あそこ|あそこ|asoko|tamhle (daleko)
あした|明日|ashita|zítra
なに|何|nani|co
にほん|日本|nihon|Japonsko
まえ|前|mae|před, předek
まち|町|machi|město""".split('\n')
W=[w.split('|') for w in W]
H="あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ"
K=''.join(chr(ord(c)+96) for c in H)
ch=set(H+K+''.join(w[0]+w[1] for w in W))
S={}
for c in sorted(ch):
    t=open(f'tools/kanjivg/kanji/{ord(c):05x}.svg').read()
    S[c]=re.findall(r'<path id="[^"]*-s\d+"[^>]* d="([^"]+)"',t)
    assert S[c],c
print(len(S),{c:len(S[c]) for c in 'あをぱゃっ亀鍵鞄電ぢ'})
A={}
def clip(text,key):
    x,sr=pyopenjtalk.tts(text,speed=0.85)
    x=np.concatenate([x/max(1,abs(x).max())*28000,np.zeros(2400)]).astype('<i2')
    o=subprocess.run(f'ffmpeg -v error -f s16le -ar {sr} -ac 1 -i - -ar 24000 -b:a 40k -f mp3 -'.split(),input=x.tobytes(),capture_output=True).stdout
    A[key]=base64.b64encode(o).decode()
for i,c in enumerate(H): clip({'を':'オ','ぢ':'ジ','づ':'ズ'}.get(c,K[i]),c)
kt=lambda s:''.join(chr(ord(c)+96) for c in s)
for k,j,r,cz in W:
    g=pyopenjtalk.g2p(j,kana=True).replace('’','')
    fj=pyopenjtalk.run_frontend(j); acc=[(f['pron'],f['acc'],f['mora_size']) for f in fj]
    ok=g.replace('ー','イ')==kt(k)
    print(j,g,acc,'' if ok else '<<<')
    clip(j if ok else kt(k),j)
open('data.js','w').write('window.STROKES='+json.dumps(S,ensure_ascii=False,separators=(',',':'))+';\nwindow.WORDS='+json.dumps(W,ensure_ascii=False,separators=(',',':'))+';\n')
open('audio.js','w').write('window.CLIPS='+json.dumps(A,ensure_ascii=False,separators=(',',':'))+';\n')
