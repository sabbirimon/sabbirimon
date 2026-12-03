"""Build the profile's self-contained SVG cards from the existing lab art and typeface."""
import base64
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ART = ROOT / "docs/art"
FONTS = ROOT / "docs/fonts"
OUT = ROOT / "assets/profile-labs"

# Each motion is confined to the instrument or signal it illustrates.
CARDS = {
    "code": ("Code Lab", "A cursor types on the terminal at a coding desk.", "#8bffc1",
             '<g fill="#90ffb3"><rect class="type" x="197" y="69" width="38" height="2"/><rect class="cursor" x="236" y="67" width="3" height="5"/></g>'),
    "ai": ("AI Lab", "Points of light travel between nodes in the observatory hologram.", "#efb4ff",
           '<g transform="translate(250 65)"><path d="M0 9L16 2L32 9L20 28Z" fill="none" stroke="#efaaff" stroke-width="1.2"/><circle class="orbit" r="3" fill="#fff3ff"/></g>'),
    "circuits": ("Circuits & Signals", "A bright trace sweeps across the oscilloscope.", "#a4f6a0",
                 '<g transform="translate(143 43)"><svg width="81" height="44"><path class="sweep" d="M0 0V44" stroke="#b2ff8f" stroke-width="2"/></svg></g>'),
    "systems": ("Systems Lab", "Packets move down a radio link toward the data hall.", "#92dfef",
                '<g transform="translate(18 63)"><path d="M0 0L26 14H87L113 36H197" stroke="#87d9ef" stroke-width="1.3" fill="none"/><rect class="packet" width="5" height="4" x="-2" y="-2" fill="#f6fb98"/></g>'),
}

MOTION = """
.type { transform-box:fill-box; transform-origin:left; animation:typing 3.6s steps(8,end) infinite; }
.cursor { animation:caret 3.6s steps(8,end) infinite; }
.orbit { animation:orbit 3.6s linear infinite; }
.sweep { animation:sweep 3s linear infinite; }
.packet { animation:packet 3.6s linear infinite; }
@keyframes typing { 0%,12%{transform:scaleX(.05)} 75%,100%{transform:scaleX(1)} }
@keyframes caret { 0%,12%{transform:translateX(-37px)} 75%,100%{transform:translateX(0)} }
@keyframes orbit { 0%,100%{transform:translate(0px,9px)} 28%{transform:translate(16px,2px)} 50%{transform:translate(32px,9px)} 73%{transform:translate(20px,28px)} }
@keyframes sweep { from{transform:translateX(0)} to{transform:translateX(81px)} }
@keyframes packet { 0%{transform:translate(0,0)} 18%{transform:translate(26px,14px)} 45%{transform:translate(87px,14px)} 65%{transform:translate(113px,36px)} 100%{transform:translate(197px,36px)} }
@media(prefers-reduced-motion:reduce) { * { animation:none !important; } }
"""


def data_uri(path, mime):
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode("ascii")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    font = data_uri(FONTS / "silkscreen-regular.ttf", "font/ttf")
    license_text = escape("\n".join(line.rstrip() for line in (FONTS / "Silkscreen-OFL.txt").read_text().splitlines()))
    for key, (title, description, accent, effect) in CARDS.items():
        title = escape(title)
        image = data_uri(ART / f"lab-{key}.webp", "image/webp")
        svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="450" height="194" viewBox="0 0 450 194" role="img" aria-labelledby="title desc">
<title id="title">{title}</title><desc id="desc">{description}</desc>
<metadata>{license_text}</metadata>
<style>
@font-face {{font-family:Silkscreen;src:url("{font}") format("truetype")}}
{MOTION}
</style>
<rect width="450" height="194" rx="4" fill="#101b22"/>
<image width="450" height="150" preserveAspectRatio="xMidYMid slice" href="{image}"/>
{effect}
<path d="M0 150H450" stroke="{accent}" stroke-width="2"/>
<text x="12" y="181" font-family="Silkscreen,monospace" font-size="28" fill="{accent}">{title}</text>
</svg>
'''
        (OUT / f"{key}.svg").write_text(svg)


if __name__ == "__main__":
    main()
