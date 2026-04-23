#!/usr/bin/env python3
"""Dark tech background for 云伴 document cover."""
import subprocess, os

OUT = "/mnt/agents/output/bg"
os.makedirs(OUT, exist_ok=True)
PW, PH = 794, 1123

C = {'bg':'#0d1117','accent1':'#38BDF8','accent2':'#10B981','dim':'#161b22'}

DEFS = f'''<defs>
<radialGradient id="rc" cx="50%" cy="30%" r="60%">
 <stop offset="0%" stop-color="{C['accent1']}" stop-opacity="0.15"/>
 <stop offset="50%" stop-color="{C['accent2']}" stop-opacity="0.06"/>
 <stop offset="100%" stop-opacity="0"/>
</radialGradient>
<linearGradient id="gl" x1="0" y1="0" x2="1" y2="1">
 <stop offset="0%" stop-color="{C['accent1']}" stop-opacity="0.08"/>
 <stop offset="100%" stop-color="{C['accent2']}" stop-opacity="0.03"/>
</linearGradient>
<filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" stitchTiles="stitch" result="n"/>
 <feColorMatrix type="saturate" values="0" in="n" result="m"/>
 <feBlend in="SourceGraphic" in2="m" mode="multiply"/></filter>
</defs>'''

SVG = lambda body: (f'<!DOCTYPE html><html><head><meta charset="utf-8">'
 f'<style>*{{margin:0;padding:0}}body{{width:{PW}px;height:{PH}px;background:{C["bg"]}}}</style></head><body>'
 f'<svg width="{PW}" height="{PH}" xmlns="http://www.w3.org/2000/svg">'
 f'{DEFS}<rect width="100%" height="100%" fill="{C["bg"]}"/>'
 f'<rect width="100%" height="100%" fill="url(#rc)"/>'
 f'<circle cx="120" cy="200" r="300" fill="url(#gl)"/>'
 f'<circle cx="650" cy="900" r="250" fill="url(#gl)"/>'
 f'{body}<rect width="100%" height="100%" filter="url(#n)" opacity="0.03"/>'
 f'</svg></body></html>')

html_cover = SVG('')
html_back = SVG(f'<rect width="100%" height="100%" fill="{C["dim"]}" opacity="0.5"/>')

def screenshot(html, path):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        page = p.chromium.launch().new_page(viewport={'width':PW,'height':PH})
        page.set_content(html)
        page.screenshot(path=path, clip={'x':0,'y':0,'width':PW,'height':PH}, scale='css')
        print(f"Generated: {path}")

screenshot(html_cover, os.path.join(OUT, "cover_bg.png"))
screenshot(html_back, os.path.join(OUT, "backcover_bg.png"))
print("Done.")
