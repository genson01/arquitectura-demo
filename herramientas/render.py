"""Uso: python render.py '[{"casa":"medano","hora":17,"spp":60,"sale":"x.png"}]'"""
import sys,json,base64,os
from playwright.sync_api import sync_playwright
aca=os.path.dirname(os.path.abspath(__file__))
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('console',lambda m:print(m.text));g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+aca+'/render.html')
    for q in json.loads(sys.argv[1]):
        r=g.evaluate('q=>render(q)',q);open(q['sale'],'wb').write(base64.b64decode(r['d'].split(',')[1]));print(q['sale'],round(r['ms']/1000,1),'s',r['cajas'],r['err'],flush=True)
    b.close()
