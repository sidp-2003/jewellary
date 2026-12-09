#!/usr/bin/env python3
"""Generates static product-N.html pages, sitemap.xml and 404.html. Run from the project root: python3 tools/build-products.py
Keep PRODUCTS in sync with app.js (id, name, cat, price, was, type, gem, desc)."""
import json,re
SITE='https://www.aurelia-jewellery.com'
src=open('app.js').read()
P=[]
for m in re.finditer(r"\{ id: (\d+), name: '([^']+)', cat: '(\w+)', price: (\d+), was: (\d+), rating: (\d), badge: '[^']*', type: '(\w+)', gem: '(#\w+)', desc: '([^']+)' \}",src):
    i,n,c,pr,w,r,t,g,d=m.groups(); P.append(dict(id=int(i),name=n,cat=c,price=int(pr),was=int(w),rating=int(r),type=t,gem=g,desc=d))
tpl=open('shop.html').read()
head=tpl.split('<body')[0]
for p in P:
    h=re.sub(r'<title>.*?</title>',f"<title>{p['name']} | Aurelia Fine Jewellery</title>",head)
    h=re.sub(r'name="description" content="[^"]*"',f'name="description" content="{p["desc"]} ₹{p["price"]:,}. Certified, hallmarked, insured delivery."',h)
    h=re.sub(r'href="https://www[^"]*"',f'href="{SITE}/product-{p["id"]}.html"',h)
    h=re.sub(r'og:title" content="[^"]*"',f'og:title" content="{p["name"]}"',h)
    ld={"@context":"https://schema.org","@type":"Product","name":p['name'],"description":p['desc'],"category":p['cat'],"brand":{"@type":"Brand","name":"Aurelia"},
        "aggregateRating":{"@type":"AggregateRating","ratingValue":str(p['rating']),"reviewCount":"48"},
        "offers":{"@type":"Offer","priceCurrency":"INR","price":str(p['price']),"availability":"https://schema.org/InStock","url":f"{SITE}/product-{p['id']}.html"}}
    was=f"<s>₹{p['was']:,}</s>" if p['was'] else ''
    body=f'''<body data-page="shop"><div id="hdr"></div>
<section class="phero"><div class="wrap"><span class="eyebrow">{p['cat']}</span><h1>{p['name']}</h1><div class="crumb"><a href="index.html">Home</a> / <a href="shop.html">Shop</a> / {p['name']}</div></div></section>
<section class="sec"><div class="wrap"><div class="mbox" style="margin:auto;background:#fff;border:1px solid var(--line)"><div class="pic" id="pArt" role="img" aria-label="{p['name']}"></div>
<div class="txt"><span class="eyebrow" style="gap:0">{p['cat']}</span><h2>{p['name']}</h2><div class="stars">{'★'*p['rating']}{'☆'*(5-p['rating'])}</div>
<div class="price" style="font-size:20px;margin-top:10px">₹{p['price']:,}{was}</div><p>{p['desc']}</p>
<ul><li>18k gold-plated, tarnish resistant</li><li>Certified stones · BIS hallmarked</li><li>Luxury gift box included</li><li>Free insured shipping over ₹5,000 · 30-day returns</li></ul>
<button class="btn dark" data-add="{p['id']}" style="width:100%">Add to bag</button></div></div></div></section>
<div id="ftr"></div><script src="app.js"></script><script>document.getElementById('pArt').innerHTML=art('{p['type']}','{p['gem']}')</script></body></html>'''
    h=h.replace('</head>',f'<script type="application/ld+json">{json.dumps(ld)}</script></head>')
    open(f"product-{p['id']}.html",'w').write(h+body)
urls=['','shop.html','about.html','contact.html']+[f"product-{p['id']}.html" for p in P]
open('sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{SITE}/{u}</loc></url>' for u in urls)+'</urlset>')
nf=head.replace('Shop Luxury Jewellery | Rings, Necklaces, Earrings | Aurelia','Page not found | Aurelia')+'''<body data-page="x"><div id="hdr"></div><section class="phero" style="padding:140px 0"><div class="wrap"><span class="eyebrow">404</span><h1>This page has <em>slipped away</em></h1><p style="margin:20px 0 34px;color:var(--muted)">Let us help you find something beautiful instead.</p><a class="btn dark" href="shop.html">Shop the collection</a></div></section><div id="ftr"></div><script src="app.js"></script></body></html>'''
open('404.html','w').write(nf.replace('<meta name="description"','<meta name="robots" content="noindex"><meta name="description"',1))
print(len(P),'products built')
# server-side price list used by api/create-order.js
import os; os.makedirs('api',exist_ok=True)
json.dump({str(p['id']):p['price'] for p in P},open('api/_catalog.json','w'))
