"""Rebuild the offline map from the workspace without invoking lesson-cli."""
import json,re,subprocess,sys
from html import unescape
from pathlib import Path
base=Path(__file__).resolve().parent
root=base.parents[2]
def read(path):return (root/path).read_text()
def rows(name):return [row.split('|') for row in (base.parent/(name+'.txt')).read_text().splitlines() if row.strip()]
def indexed(name):return {int(i):data for i,*data in rows(name)}
packs=json.loads(subprocess.check_output(['cargo','metadata','--no-deps','--format-version','1','--locked','--offline'],cwd=root))['packages']
ex,walk=indexed('examples'),indexed('walkthroughs')
reasoning=indexed('reasoning')
assert reasoning.keys()==walk.keys()
concepts={int(i):list(map(int,rest)) for i,*rest in (s.split() for s in read('docs/visuals/concepts.txt').splitlines())}
titles={int(i):unescape(t) for i,t in re.findall(r'^- (\d+) · \[(.*?)\]\(l',read('COURSE.md'),re.M)}
groups=[]
for title,order in rows('order'):
    ids=[]
    for part in order.split():
        limits=list(map(int,part.split('-')))
        ids+=range(limits[0],limits[-1]+1)
    groups.append([title,ids])
order=sum([g[1] for g in groups],[])
assert order==list(titles) and len(order)==len(ex)==len(walk)==366
extra={'iris_classification':(901,'Iris · nearest neighbor classification',[4,73]),'sms_spam_classification':(902,'SMS spam detection · majority class baseline',[45,65]),'wine_quality_regression':(903,'Wine quality · linear regression baseline',[50,51,55])}
groups.append(['Dataset exercises',[901,902,903]])
def details(path,src,i):
    info={}
    package=path.parent.parent
    test=root/package/'tests/self_check.rs'
    if test.exists() and 'quiz::check_choice' in (v:=test.read_text()):
        texts=re.findall(r'"((?:[^"\\]|\\.)*)"',v[v.index('let question'):])
        assert len(texts)==4,(i,texts)
        info['quiz']=[*texts,int(re.search(r'selected_choice, (\d)\)',v)[1])-1]
    about=re.search(r'Зачем здесь эта тема: ([^\n]*(?:\n//   .*)*)',src)
    if about:info['context']=about[1].replace('\n//   ',' ')
    elif i<=242:
        lines=re.match(r'(?://[^\n]*\n)+',src)
        if lines:
            comment=' '.join(s[2:].strip() for s in lines[0].strip().splitlines())
            comment=re.sub(r'^Урок [\d.]+ ','',comment)
            if len(comment)<560: info['context']=comment
    md=root/package/'README.md'
    if 255<=i<=366 and md.exists():
        v=md.read_text()
        question=re.search(r'<summary>(.*?)</summary>\s*(.*?)\s*</details>',v,re.S)
        if question and not any(a in question[2] for a in ('<','```','](')):
            info['recall']=[t.replace('`','') for t in question.groups()]
        if i!=264:
            first=next((para for para in v.split('\n\n')[1:] if para and para[0].isalpha()),'')
            if first and len(first)<500 and '](' not in first:info['context']=first.replace('`','')
    local=[n for n in re.findall(r'fn (\w+)',src.split('#[test]')[0]) if n!='main' and src.count(n+'(')>1][:6]
    if local:info['local']=local
    return info
course={}
excluded={}
for p in packs:
    for t in p['targets']:
        if not set(t['kind']) & {'bin','example'}:continue
        path=Path(t['src_path']).relative_to(root)
        if t['name'] in extra:
            i,title,links=extra[t['name']]
        elif match:=re.match('l(\\d{3})-',t['name']):
            i=int(match[1])
            title=titles[i]
            deps=[int(m[1]) for d in p['dependencies'] if (m:=re.match('l(\\d{3})-',d['name']))]
            links=sorted(set(concepts.get(i,[])+deps),key=order.index)
        else:
            excluded[str(path)]={'lesson-cli':'командная оболочка','lesson-web':'сервер визуального курса','rebuild_fixture':'сборка эталона урока 252'}[t['name']]
            continue
        src=read(path)
        assert 'fn main(' in src
        lib=path.with_name('lib.rs')
        functions=[f for f in re.findall(r'pub fn (\w+)',read(lib)) if f in src] if (root/lib).exists() else []
        fragments=[line.strip() for line in src.splitlines() if re.search(r'\blet |assert[_!(]|\.map\(|\.fold\(|\.sum[(:]|\+=|\bif ',line) and not line.strip().startswith('//')]
        if '--inspect' in sys.argv and any(int(a)<=i<=int(b) for a,b in (s.split('-') for s in sys.argv[2:])):
            print(i,title,' '.join(dict.fromkeys([*fragments[:1],*fragments[len(fragments)//2:][:1],*fragments[-1:]]))[:205])
        glossary=[pair for numbers,*pair in rows('notation') if str(i) in numbers.split()]
        course[i]=dict(**details(path,src,i),title=title,path=str(path),entry='main',functions=functions,links=links,terms=glossary,example=ex.get(i),walk=walk.get(i),scenarios=['guide','compare','debug'])
        if i in reasoning:
            topic,route,causes=reasoning[i]
            course[i]['reasoning']=dict(topic=topic,route=route,causes=causes.split('~'))
assert sorted(course)==sorted(order+[901,902,903])
data=dict(groups=groups,course=course,excluded=excluded,architecture=json.loads(read(next(root.glob('l264*/architecture.json')))))
content='// inventory.py · COURSE.md, Cargo metadata, docs/visuals, l264\nconst inventory = '+json.dumps(data,ensure_ascii=False,indent=1)+';\n'
content=content.replace('Внизу можно менять вторую оценку','В сравнении можно менять вторую оценку').replace('Проверь эти слои на карте ниже','Проверь эти слои в сквозном опыте').replace('численный макет ниже','численный макет в сквозном опыте')
if '--check' in sys.argv:assert (base/'map.js').read_text()==content
else:(base/'map.js').write_text(content)
