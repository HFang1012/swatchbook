# Make palette N the default for the given samples: python3 tools/lead.py id:N id:N
import re,sys,glob
want=dict((a.split(':')[0],int(a.split(':')[1])) for a in sys.argv[1:])
for f in glob.glob('samples/*.js'):
    t=open(f).read(); o=t
    for i,n in want.items():
        m=re.search(r"id: ?'"+re.escape(i)+r"'.*?\bp: ?\[(.*?)\]",t,re.S)
        if not m: continue
        ps=re.findall(r"'(?:[^'\\]|\\.)*'",m.group(1))
        ps.insert(0,ps.pop(n))
        t=t[:m.start(1)]+', '.join(ps)+t[m.end(1):]
        want[i]=None
    if t!=o: open(f,'w').write(t)
left=[i for i,n in want.items() if n is not None]
if left: print('not found:',left)
