# usage: fix.py file <<< python list of (old,new) pairs. Reports anything it cannot find.
import sys,ast
p=sys.argv[1]; s=open(p).read()
for a,b in ast.literal_eval(sys.stdin.read()):
    n=s.count(a)
    if n!=1: print(f'{n} matches:',a[:70])
    if n: s=s.replace(a,b,1)
open(p,'w').write(s)
