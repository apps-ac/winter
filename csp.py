#!/usr/bin/env python3
# Aggiorna i siti permessi (Content-Security-Policy) di index.html.
# Da lanciare dopo OGNI modifica agli script dentro index.html: senza, l'app resta bianca.
import base64,hashlib,re
p='index.html';s=open(p,encoding='utf-8',newline='').read()
SITI="default-src 'none'; script-src 'self' IMPRONTE; worker-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; media-src 'self' data: blob:; connect-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'"
m=re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n?','',s)
h=[]
for a,c in re.findall(r'<script\b([^>]*)>(.*?)</script>',m.replace('\r\n','\n'),re.S):
    if 'src=' not in a:
        x="'sha256-"+base64.b64encode(hashlib.sha256(c.encode()).digest()).decode()+"'"
        if x not in h:h.append(x)
t='<meta http-equiv="Content-Security-Policy" content="'+SITI.replace('IMPRONTE',' '.join(h))+'">\n'
n=re.sub(r'(<meta charset="utf-8">\n?)',lambda k:k[1]+t,m,count=1)
assert n!=m
open(p,'w',encoding='utf-8',newline='').write(n);print(len(h),'script')
