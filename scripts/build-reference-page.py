"""Builds public/reference/home from a browser-saved copy of the homepage.

See public/reference/home/README.md for what changes. Needs: pip install beautifulsoup4 pillow
Run from the repo root.
"""
import re, os, shutil, sys, urllib.parse
from bs4 import BeautifulSoup
from PIL import Image
if len(sys.argv) != 2:
    sys.exit('Usage: python3 scripts/build-reference-page.py <folder containing the saved page and its _files folder>')
SRC=sys.argv[1]; OUT='public/reference/home'
FILES=os.path.join(SRC,"Horizon Power - WA's Regional Energy Provider_files")
readme=open(OUT+'/README.md').read() if os.path.exists(OUT+'/README.md') else None
shutil.rmtree(OUT,ignore_errors=True); os.makedirs(OUT+'/assets'); os.makedirs(OUT+'/fonts')
if readme: open(OUT+'/README.md','w').write(readme)
soup=BeautifulSoup(open(os.path.join(SRC,"Horizon Power - WA's Regional Energy Provider.html"),encoding='utf-8',errors='replace').read(),'html.parser')
content=soup.body.find('main').find('div',class_='content')
for t in content.find_all(['script','noscript','iframe','source']): t.decompose()
used=set()
hero=content.find(class_='js-swiper-header-banner')
if hero:
    slides=hero.find_all(class_='swiper-slide',recursive=True)
    active=hero.find(class_='swiper-slide-active')
    for sl in slides:
        if sl is not active: sl.decompose()
for el in content.find_all(class_=['swiper-wrapper','swiper-slide']):
    if el.has_attr('style'): del el['style']
def asset(name):
    name=urllib.parse.unquote(name)
    src=os.path.join(FILES,name)
    if not os.path.exists(src): return None
    base,ext=os.path.splitext(name); ext=ext.lower()
    if ext in('.jpg','.jpeg','.png','.gif'):
        im=Image.open(src)
        if getattr(im,'is_animated',False): im.seek(0)
        im=im.convert('RGBA' if ext=='.png' else 'RGB')
        if im.width>1600: im=im.resize((1600,round(im.height*1600/im.width)),Image.LANCZOS)
        if ext=='.png':
            out=base+'.png'; im.save(os.path.join(OUT,'assets',out),optimize=True)
        else:
            out=base+'.jpg'; im.convert('RGB').save(os.path.join(OUT,'assets',out),quality=78,optimize=True)
    else:
        out=name; shutil.copy(src,os.path.join(OUT,'assets',out))
    used.add(out); return 'assets/'+out
for img in content.find_all('img'):
    m=re.search(r'_files/(.+)$',img.get('src',''))
    new=asset(m.group(1)) if m else None
    if new: img['src']=new
    else: img.decompose()
    for a in ('srcset','loading'):
        if img.has_attr(a): del img[a]
html=str(content)
# The textured backgrounds were not in the capture, so use their base colours.
html=re.sub(r"style='background-image: url\(\"/assets/static/images/textures/kimberley-texture-desert-dark.jpg\"\);'", "style='background-color: #790b03;'", html)
html=html.replace('url("/assets/static/images/textures/kimberley-texture-desert-dark.jpg")','none')
# CSS: site stylesheet, fonts re-pointed at the licensed woff files already in the repo
css=open(os.path.join(FILES,'top.e16d1097060eac271aa3.css'),encoding='utf-8',errors='replace').read()
fontmap={'Regular':'Regular','Medium':'Medium','Semibold':'Semibold','Bold':'Bold'}
for w in fontmap:
    shutil.copy(f'src/assets/fonts/BeausiteClassic-{w}.woff',f'{OUT}/fonts/BeausiteClassic-{w}.woff')
    css=css.replace(f'url(/assets/static/fonts/BeausiteClassic-{w}.woff2) format("woff2")',f'url(fonts/BeausiteClassic-{w}.woff) format("woff")')
css=re.sub(r'url\((/assets/static/[^)]*)\)','url("data:,")',css)
css=re.sub(r'url\((/[^)]*)\)','url("data:,")',css)
open(OUT+'/site.css','w').write(css)
page=f'''<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Reference page content</title>
<link rel="stylesheet" href="site.css">
<style>
/* Static snapshot: nothing in here is interactive. */
html {{ pointer-events: none; }}
/* Quick links below desktop (live site keeps rows at 768): */
@media (max-width: 63.99em) {{
  .hero-banner-utility-bar {{ padding: 0; }}
  .hero-banner-utility-bar > .o-container {{ padding: 0; }}
  .hero-banner-utility-bar .u-flex.u-flex-space-between {{ flex-direction: column; }}
  .hero-banner-utility-bar__control {{
    flex-direction: row; justify-content: flex-start; align-items: center; gap: 16px;
    padding: 20px 16px; border-bottom: 1px solid rgba(255,255,255,.6); text-align: left;
  }}
  .hero-banner-utility-bar__control .icon {{ width: 28px; height: 28px; flex: none; }}
  .hero-banner-utility-bar__control .icon svg {{ width: 28px; height: 28px; }}
  .hero-banner-utility-bar__control span:last-child {{ flex: 1; margin: 0; text-align: left; }}
  .hero-banner-utility-bar__control::before {{ display: none; }}
  .hero-banner-utility-bar__control::after {{
    position: static; transform: none; flex: none; width: 12px; height: 12px;
    border: 0; border-right: 2px solid #fff; border-bottom: 2px solid #fff;
    transform: rotate(45deg); content: "";
  }}
}}
/* Card photos: the live site serves a 140px-wide crop to narrow screens. */
.card__image img {{ width: 100%; height: 100%; object-fit: cover; }}
@media (max-width: 47.99em) {{
  .card-grid-links__items .card__image {{ flex: none; width: clamp(80px, 26vw, 140px); min-width: 0; aspect-ratio: auto; }}
}}
/* Regional carousel: cards at a fixed width, scrolling sideways. */
.swiper-wrapper {{ display: flex; }}
.swiper-slide {{ flex: none; width: 100%; }}
@media (min-width: 48em) {{
  .swiper-slide:not(:only-child) {{ width: 360px; margin-right: 24px; }}
}}
/* Hero carousel: below desktop the controls sit inside the navy block, so give it room. */
@media (max-width: 63.99em) {{
  /* The quick-links band overlaps the hero by this much (as on the live site). */
  .hero-banner.--carousel {{ --band-overlap: clamp(1.25rem, 7.564vw - .452rem, 8.625rem); }}
  .hero-banner.--carousel .hero-banner__contents {{ padding-bottom: calc(var(--band-overlap) + 72px); }}
  .hero-banner.--carousel .swiper-controls {{ bottom: calc(var(--band-overlap) + 28px); }}
}}
.site-footer {{ background-color: #001e3c; }}
</style>
</head>
<body class="">
<main class="layout is-pws">
{html}
</main>
</body>
</html>
'''
open(OUT+'/index.html','w').write(page)
print(len(page), sorted(used))
