# Turns the plain text files in this folder into ../data.js (characters, ties, stories).
import re,json,glob,os,subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
rd=lambda p:[l for l in open(p,encoding='utf8').read().split('\n') if l.strip() and not l.startswith('//')]
P={}
for f in range(1,5):
    for l in rd(f'chars{f}.txt'):
        i,en,zh,gr,k,re_,rz,ae,az,rom,ic=l.split('|')
        P[i]=dict(n=[en,zh],g=gr,k=k,r=[re_,rz],a=[ae,az],m=rom,i=ic)
FAM=[];ALT=[];UN=[];REL=[];seen={}
for l in rd('rels.txt'):
    t,r=l.split(' ',1);b=r.split('|')
    if t in 'FA':
        ps,ch=b[0].split('>');ps=[p for p in ps.split('+') if p!='-']
        for c in ch.split():
            assert c in P and all(p in P for p in ps),l
            if t=='F':
                assert (c not in seen),('two families',c,l);seen[c]=ps;FAM.append([ps,c])
            else: ALT.append([ps,c,b[1],b[2]])
    if t=='U':
        a,c=b[0].split('+');assert a in P and c in P,l
        assert not any({x[0],x[1]}=={a,c} for x in UN),('dup',l)
        UN.append([a,c,b[1],b[2] if len(b)>2 else '',b[3] if len(b)>3 else ''])
    if t=='R':
        a,c=b[0].split('>');assert a in P and c in P and len(b)==5,l
        REL.append([a,c]+b[1:])
have={frozenset(u[:2]) for u in UN}
for ps,c in FAM:
    if len(ps)==2 and frozenset(ps) not in have: UN.append([ps[0],ps[1],'c','','']);have.add(frozenset(ps))
T='https://www.theoi.com/Text/'
W={'HT':('Hesiod, Theogony','赫西俄德《神谱》','HesiodTheogony'),'HW':('Hesiod, Works and Days','赫西俄德《工作与时日》','HesiodWorksDays'),
'AP':('Aeschylus, Prometheus Bound','埃斯库罗斯《被缚的普罗米修斯》','AeschylusPrometheus'),'AeS':('Aeschylus, Suppliants','埃斯库罗斯《乞援人》','AeschylusSuppliants'),
'AeT':('Aeschylus, Seven against Thebes','埃斯库罗斯《七将攻忒拜》','AeschylusSeven'),'AeA':('Aeschylus, Agamemnon','埃斯库罗斯《阿伽门农》','AeschylusAgamemnon'),
'AeL':('Aeschylus, Libation Bearers','埃斯库罗斯《奠酒人》','AeschylusLibation'),'AeF':('Aeschylus, Eumenides','埃斯库罗斯《善好者》','AeschylusEumenides'),
'PB':('Pausanias, Description of Greece','保萨尼阿斯《希腊志》','Pausanias1B'),'AE':('Apollodorus, Epitome','阿波罗多洛斯《书藏·摘要》','ApollodorusE'),
'CH2':('Callimachus, Hymn','卡利马科斯《颂诗》','CallimachusHymns2'),'HF':('Hyginus, Fabulae','许癸努斯《传说集》','HyginusFabulae2')}
def src(s):
    c,_,x=s.strip().partition(' ');x=x.replace('E.','').replace('-','–')
    if c=='W': return [x.replace('_',' ').replace(' (play)',''),x.replace('_',' ').replace(' (play)',''),'https://en.wikipedia.org/wiki/'+x]
    if c=='TH': return ['Apuleius, The Golden Ass 4.28–6.24','阿普列尤斯《金驴记》4.28–6.24','https://www.theoi.com/'+x]
    if c in W: e,z,u=W[c]
    else:
        m=re.match(r'([A-Z]+?)(\d+)$',c);assert m,s
        k,n=m.groups();e,z,u={'A':('Apollodorus, Library','阿波罗多洛斯《书藏》','Apollodorus'),'I':(f'Homer, Iliad {n},',f'荷马《伊利亚特》第{n}卷','HomerIliad'),
        'O':(f'Homer, Odyssey {n},',f'荷马《奥德赛》第{n}卷','HomerOdyssey'),'OM':(f'Ovid, Metamorphoses {n},',f'奥维德《变形记》第{n}卷','OvidMetamorphoses'),
        'HH':('Homeric Hymn','《荷马颂诗》','HomericHymns'),'AR':(f'Apollonius, Argonautica {n},',f'阿波罗尼俄斯《阿耳戈英雄纪》第{n}卷','ApolloniusRhodius'),
        'QS':(f'Quintus of Smyrna {n},',f'士麦那的昆图斯《特洛伊的陷落》第{n}卷','QuintusSmyrnaeus'),'VA':(f'Virgil, Aeneid {n},',f'维吉尔《埃涅阿斯纪》第{n}卷','VirgilAeneid')}[k];u+=n
        if k=='HH': x=re.sub(r'^(\d+)\.',r'\1, ',x)
    return [f'{e} {x}'.strip(),f'{z} {x}'.strip(),T+u+'.html']
S=[]
for f in sorted(glob.glob('stories*.txt')):
    for b in re.split(r'(?m)^#',open(f,encoding='utf8').read())[1:]:
        ls=[x for x in b.split('\n') if x.strip()];h=ls[0].split('|')
        hk=ls[1][1:].split('|');so=[src(x) for x in ls[2][1:].split(';')]
        i=ls.index('--');e=ls[3:i];z=[x for x in ls[i+1:] if x[0]!='~'];v=[x[1:].split('|') for x in ls if x[0]=='~']
        assert len(e)==len(z) and len(hk)==2 and all(len(x)==2 for x in v),h
        cast=[]
        for x in re.findall(r'\{(\w+)',' '.join(e)):
            assert x in P,(h[0],x)
            if x not in cast: cast.append(x)
        assert set(cast)==set(re.findall(r'\{(\w+)',' '.join(z))),h[0]
        S.append(dict(id=h[0],c=h[1],t=h[2:4],h=hk,s=so,e=e,z=z,v=v,p=cast))
ids={s['id'] for s in S};assert all(r[5] in ids for r in REL)
# height on the big map: gods by generation, everyone else by where their stories come in the book
par={c:ps for ps,c in FAM}
def g0(c): return 1+max(g0(p) for p in par[c]) if par.get(c) else 0
God=set('pr ti ol go'.split());G={}
for c in P:
    if P[c]['k'] in God: G[c]=min(5.6,g0(c)*.95)
at={}
for n,s in enumerate(S):
    for c in s['p']: at.setdefault(c,[]).append(n)
for c in P:
    if c in G: continue
    if c in at:
        m=sorted(at[c]);G[c]=4.6+10.4*m[len(m)//2]/len(S)
for _ in range(4):
    for ps,c in FAM:
        k=[G[p] for p in ps if p in G and P[p]['k'] not in God]
        if c not in G and ps: G[c]=(max(k) if k else 6)+.9
        for p in ps:
            if p not in G and c in G: G[p]=G[c]-.9
for u in UN:
    for a,b in (u[:2],u[1::-1]):
        if a not in G and b in G: G[a]=G[b]
for c in P: G.setdefault(c,7)
# distinct story mentions decide who gets a big dot
N={c:0 for c in P}
for s in S:
    for c in s['p']: N[c]+=1
deg={c:0 for c in P}
for ps,c in FAM:
    for p in ps: deg[p]+=1;deg[c]+=1
for r in UN+REL: deg[r[0]]+=1;deg[r[1]]+=1
json.dump(dict(G=G,links=[[p,c,3] for ps,c in FAM for p in ps]+[[u[0],u[1],2] for u in UN]+[[r[0],r[1],1] for r in REL],deg=deg),open('/tmp/lay.json','w'))
xy=json.loads(subprocess.check_output(['node','layout.mjs']))
for c in P: P[c]['x'],P[c]['y']=xy[c]
print(len(P),'people',len(FAM),'families',len(UN),'unions',len(REL),'ties',len(S),'stories',len(ALT),'other versions')
j=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
with open('../data.js','w',encoding='utf8') as f:
    f.write('// People: n name [English, Chinese], g Greek, k kind, r role, a about, m Roman name, i drawing, x y place on the big map\nconst PEOPLE={\n'+',\n'.join(f'{k}:{j(v)}' for k,v in P.items())+'\n};\n')
    f.write('// [parents, child]\nconst FAMILY=[\n'+',\n'.join(map(j,FAM))+'\n];\n// other versions: [parents, child, source English, source Chinese]\nconst OTHER=[\n'+',\n'.join(map(j,ALT))+'\n];\n')
    f.write('// couples: [a, b, kind, note English, note Chinese]\nconst COUPLES=[\n'+',\n'.join(map(j,UN))+'\n];\n// other ties: [from, to, kind, English, Chinese, story]\nconst TIES=[\n'+',\n'.join(map(j,REL))+'\n];\n')
    f.write('// stories: c cycle, t title, h opening line, s sources, e English, z Chinese, v other versions, p people\nconst STORIES=[\n'+',\n'.join(map(j,S))+'\n];\n')
