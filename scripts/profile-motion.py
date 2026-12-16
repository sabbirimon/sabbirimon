"""Generate the two self-contained, script-free SVG loops used on the profile."""
from pathlib import Path
from random import Random
from math import sin,pi
from subprocess import run
root = Path(__file__).resolve().parents[1] / 'assets'
rng = Random(516)
colors = ['#76fafa','#ff799f','#fff4a1','#b58bff']
def export(name,title,h,scene,motion):
    svg=f'''<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="{title}" viewBox="0 0 960 {h}" width="960" height="{h}">
<title>{title}</title>
<defs>
<linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#060b24"/><stop offset=".54" stop-color="#39248a"/><stop offset=".81" stop-color="#cc4788"/><stop offset="1" stop-color="#ffad71"/></linearGradient>
<linearGradient id="sun" x2="0" y2="1"><stop stop-color="#fff3ae"/><stop offset=".44" stop-color="#ff9867"/><stop offset="1" stop-color="#ff3882"/></linearGradient>
<linearGradient id="signal"><stop stop-color="#20fff0"/><stop offset=".5" stop-color="#b08bff"/><stop offset="1" stop-color="#ff6391"/></linearGradient>
<radialGradient id="halo"><stop stop-color="#ffd3aa" stop-opacity=".5"/><stop offset="1" stop-color="#ff6788" stop-opacity="0"/></radialGradient>
<clipPath id="frame"><rect width="960" height="{h}" rx="20"/></clipPath>
</defs>
<style>{motion}
@media (prefers-reduced-motion:reduce){{*{{animation:none!important}}}}</style>
<g clip-path="url(#frame)">{scene}</g></svg>'''
    path=root/(name+'.svg')
    path.write_text(svg)
    run(['rsvg-convert',str(path),'-o',str(path.with_suffix('.png'))],check=True)

def stars(n,h):
    return ''.join(f'<circle class="star{j%3}" fill="{rng.choice(colors)}" cx="{rng.randrange(960)}" cy="{rng.randrange(h)}" r="{rng.choice([.5,1,1.4])}"/>' for j in range(n))
twinkle = '.star1{animation:glow 3s ease-in-out infinite alternate}.star2{animation:glow 4s -2s ease-in-out infinite alternate}@keyframes glow{from{opacity:.24}to{opacity:1}}'
s='<rect width="960" height="332" fill="url(#dusk)"/>'+stars(135,190)
s+='<circle cx="494" cy="175" r="207" fill="url(#halo)"/><circle cx="494" cy="175" r="100" fill="url(#sun)"/>'
for i in range(8):
    s+=f'<rect x="390" y="{164+i*13}" width="208" height="{i+1}" fill="#822c88"/>'
s+='<path fill="#512679" d="M0 184L152 102 218 157 274 132 448 237 618 167 689 193 820 104 960 215V300H0Z"/>'
for layer in range(2):
    x=-6
    while x<960:
        w=rng.randint(16,59)
        top=round(169+80*sin(x*pi/960)**4+rng.randint(-62,30)+layer*28)
        light=rng.choice(colors)
        s+=f'<path fill="{["#232059","#10143c"][layer]}" d="M{x} 302V{top}h{w}V302Z"/><path stroke="{light}" d="M{x} {top}h{w}"/>'
        if w>34 and top<200:
            s+=f'<path stroke="#766fb6" stroke-width="2" d="M{x+9} {top}v-23"/><circle class="star2" fill="#ff637e" cx="{x+9}" cy="{top-23}" r="2"/>'
        windows=''.join(f'M{px} {y}h4' for px in range(x+5,x+w-4,9) for y in range(top+9,295,10) if rng.random()<.37)
        s+=f'<path stroke="{light}" opacity="{.32+layer*.48}" stroke-width="3" d="{windows}"/>'
        x+=w+2
s+='<rect y="302" width="960" height="78" fill="#080e2d"/>'
for i in range(104):
    s+=f'<path class="star{i%3}" stroke="{rng.choice(colors)}" opacity=".4" d="M{rng.randrange(960)} {rng.randrange(304,378)}h{rng.randrange(3,32)}"/>'
for i,(x,y,x1,y1) in enumerate([(60,155,426,223),(262,173,764,129),(574,227,910,141)]):
    d=f'M{x} {y} Q{(x+x1)//2} {-67+i*26} {x1} {y1}'
    s+=f'<path d="{d}" fill="none" stroke="{colors[i]}" stroke-opacity=".4"/><path d="{d}" fill="none" stroke="{colors[i]}" stroke-width="3" stroke-linecap="round" stroke-dasharray="8 48" class="flow"/>'
    for a,b in [(x,y),(x1,y1)]:
        s+=f'<circle cx="{a}" cy="{b}" r="7" stroke="{colors[i]}" fill="#11173d"/><circle cx="{a}" cy="{b}" r="3" fill="{colors[i]}"/>'
s+='<path stroke="#0a1128" stroke-width="13" d="M0 298H960M80 298V380M320 298V380M640 298V380M880 298V380"/><path stroke="#7afff4" stroke-width="2" d="M0 292H960"/>'
s+='<g class="train"><path fill="#d5ddff" d="M271 290l21-15h230q16 0 31 15Z"/><path stroke="#1e255c" stroke-width="6" stroke-dasharray="12 3" d="M299 282h227"/><path stroke="#ff5689" stroke-width="3" d="M275 289h275"/><path stroke="#ffda98" d="M550 289h24"/></g>'
s+='<g font-family="monospace" fill="white" font-size="15" letter-spacing="3"><text x="28" y="34">01 / CITY CIRCUIT</text><text x="934" y="34" text-anchor="end" fill="#72fff3">DHAKA · BD</text></g>'
export('city-circuit','A sunset commuter train passes through a connected skyline',380,s,twinkle+'.flow{animation:run 2.5s linear infinite}@keyframes run{to{stroke-dashoffset:-112}}.train{animation:rail 12s -5s linear infinite}@keyframes rail{from{transform:translateX(-580px)}to{transform:translateX(710px)}}')
s='<rect width="960" height="234" fill="#090e26"/>'+stars(63,234)
for x in range(0,960,24):
    s+=f'<path d="M{x} 38V198" stroke="#24284a" opacity=".6"/>'
for i in range(19):
    d='M'+' '.join(f'{x},{119+round((65-i*1.4)*sin(x/57+i*.14)*sin(pi*(x-60)/840),1)}' for x in range(60,901,6))
    s+=f'<path class="wave" style="animation-delay:-{i*.13:.2f}s" fill="none" stroke="url(#signal)" opacity="{.27+.02*i:.2f}" d="{d}"/>'
s+='<path stroke="url(#signal)" stroke-width="3" stroke-dasharray="8 24" class="bits" d="M60 119H900"/>'
for x,color,label in [(60,colors[0],'INPUT'),(480,colors[3],'CHANNEL'),(900,colors[1],'OUTPUT')]:
    s+=f'<circle cx="{x}" cy="119" r="17" fill="#080e27" stroke="{color}" stroke-width="2"/><circle cx="{x}" cy="119" r="7" fill="{color}"/><text font-family="monospace" fill="{color}" text-anchor="middle" x="{x}" y="214" font-size="15" letter-spacing="3">{label}</text>'
export('signal-flow','Packets pass through a moving band of cyan and magenta waves',234,s,twinkle+'.bits{animation:send 2s linear infinite}@keyframes send{to{stroke-dashoffset:-128}}.wave{transform-origin:480px 119px;animation:roll 4s ease-in-out infinite alternate}@keyframes roll{0%{transform:scaleY(.35)}100%{transform:scaleY(1.16)}}')
