"""Compile original lesson records; run python3 build-content.py after editing."""
import json, pathlib, collections
root=pathlib.Path(__file__).parent
sources=json.loads((root/'sources.json').read_text())
categories=['social','communication','emotion','relationships','bias','habits']
counts=collections.Counter()
lessons=[]
for line in (root/'content.tsv').read_text().splitlines():
    if not line.strip(): continue
    c,f,t,s,b,a,v,k,q,*options=line.split('|')
    assert c in categories and f in ['comic','story','reveal','scenario','diagram']
    assert k in sources and len(options)==3 and len(set(options))==3
    assert 20 <= len((s+' '+b+' '+a).split()) <= 105
    counts[c]+=1
    lessons.append(dict(id=f'{c}-{counts[c]:02}',category=c,format=f,title=t,scene=s,body=b,takeaway=a,visual=v,source=k,question=q,options=options))
assert all(counts[c]>=10 for c in categories)
assert len({x['title'] for x in lessons})==len(lessons)
lessons.sort(key=lambda x:(int(x['id'].split('-')[-1]),categories.index(x['category'])))
(root/'lessons.js').write_text('window.LESSONS='+json.dumps(lessons,ensure_ascii=False,separators=(',',':'))+';\nwindow.SOURCES='+json.dumps(sources,ensure_ascii=False,separators=(',',':'))+';\n')
print(f'Validated {len(lessons)} lessons: {dict(counts)}')
