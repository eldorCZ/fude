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
まち|町|machi|město
がくせい|学生|gakusei|student
ぎんこう|銀行|ginkō|banka
ごご|午後|gogo|odpoledne
かぐ|家具|kagu|nábytek
かぞく|家族|kazoku|rodina
じかん|時間|jikan|čas
せんせい|先生|sensei|učitel
ぜんぜん|全然|zenzen|vůbec (se záporem)
どこ|どこ|doko|kde
ともだち|友達|tomodachi|kamarád
だいがく|大学|daigaku|univerzita
どうぞ|どうぞ|dōzo|prosím (nabídka)
ばんごう|番号|bangō|číslo
ぼうし|帽子|bōshi|čepice
ばんごはん|晩ご飯|bangohan|večeře
たべもの|食べ物|tabemono|jídlo
えんぴつ|鉛筆|enpitsu|tužka
さんぽ|散歩|sanpo|procházka
しんぱい|心配|shinpai|starost
ゆき|雪|yuki|sníh
やすみ|休み|yasumi|volno, přestávka
ゆめ|夢|yume|sen
よく|よく|yoku|často, dobře
げつようび|月曜日|getsuyōbi|pondělí
これ|これ|kore|tohle (u mě)
それ|それ|sore|tamto (u tebe)
あれ|あれ|are|támhleto
どれ|どれ|dore|které
だれ|誰|dare|kdo
いくら|いくら|ikura|kolik (stojí)
えん|円|en|jen
わたし|私|watashi|já
わかります|分かります|wakarimasu|rozumím
のみます|飲みます|nomimasu|piju
たべます|食べます|tabemasu|jím
みます|見ます|mimasu|dívám se
がっこう|学校|gakkō|škola
しゃしん|写真|shashin|fotografie
きょう|今日|kyō|dnes
じゅう|十|jū|deset
べんきょう|勉強|benkyō|učení
ちょっと|ちょっと|chotto|trochu
つづく|続く|tsuzuku|pokračovat
びょういん|病院|byōin|nemocnice
ひゃく|百|hyaku|sto
おじさん|おじさん|ojisan|strýc
コーヒー|コーヒー|kōhī|káva
コート|コート|kōto|kabát
トースト|トースト|tōsuto|topinka
アイス|アイス|aisu|zmrzlina, led
アイスコーヒー|アイスコーヒー|aisu kōhī|ledová káva
エコ|エコ|eko|eko
ケーキ|ケーキ|kēki|dort
スキー|スキー|sukī|lyžování
ココア|ココア|kokoa|kakao
カート|カート|kāto|vozík
セーター|セーター|sētā|svetr
タクシー|タクシー|takushī|taxi
サイト|サイト|saito|web
ソース|ソース|sōsu|omáčka
テニス|テニス|tenisu|tenis
ノート|ノート|nōto|sešit
ネクタイ|ネクタイ|nekutai|kravata
テスト|テスト|tesuto|test
ホース|ホース|hōsu|hadice
ハート|ハート|hāto|srdce (symbol)
マスク|マスク|masuku|rouška
メモ|メモ|memo|poznámka
カメラ|カメラ|kamera|fotoaparát
ミス|ミス|misu|chyba
ホテル|ホテル|hoteru|hotel
ミルク|ミルク|miruku|mléko
レモン|レモン|remon|citron
ランチ|ランチ|ranchi|oběd
レストラン|レストラン|resutoran|restaurace
ユーモア|ユーモア|yūmoa|humor
ワイン|ワイン|wain|víno
ワンタン|ワンタン|wantan|wonton
ゲーム|ゲーム|gēmu|hra
ゴルフ|ゴルフ|gorufu|golf
ガス|ガス|gasu|plyn
ジーンズ|ジーンズ|jīnzu|džíny
グラス|グラス|gurasu|sklenice
バス|バス|basu|autobus
ドア|ドア|doa|dveře
デート|デート|dēto|rande
ビール|ビール|bīru|pivo
ダンス|ダンス|dansu|tanec
パン|パン|pan|chleba
ペン|ペン|pen|pero
ポスト|ポスト|posuto|schránka
ピアノ|ピアノ|piano|klavír
プール|プール|pūru|bazén
ピザ|ピザ|piza|pizza
ゼロ|ゼロ|zero|nula
シャツ|シャツ|shatsu|košile
ジュース|ジュース|jūsu|džus
コップ|コップ|koppu|sklenice, hrnek
ベッド|ベッド|beddo|postel
ショップ|ショップ|shoppu|obchod""".split('\n')
W=[w.split('|') for w in W]
H="あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽゃゅょっ"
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
for i,c in enumerate(H): clip({'を':'オ','ぢ':'ジ','づ':'ズ','ゃ':'ヤ','ゅ':'ユ','ょ':'ヨ','っ':'ッタ'}.get(c,K[i]),c)
kt=lambda s:''.join(chr(ord(c)+96) if 'ぁ'<=c<='ん' else c for c in s)
for k,j,r,cz in W:
    g=pyopenjtalk.g2p(j,kana=True).replace('’','')
    fj=pyopenjtalk.run_frontend(j); acc=[(f['pron'],f['acc'],f['mora_size']) for f in fj]
    ok=g.replace('ー','イ')==kt(k)
    print(j,g,acc,'' if ok else '<<<')
    clip(j if ok else kt(k),j)
open('data.js','w').write('window.STROKES='+json.dumps(S,ensure_ascii=False,separators=(',',':'))+';\nwindow.WORDS='+json.dumps(W,ensure_ascii=False,separators=(',',':'))+';\n')
open('audio.js','w').write('window.CLIPS='+json.dumps(A,ensure_ascii=False,separators=(',',':'))+';\n')
