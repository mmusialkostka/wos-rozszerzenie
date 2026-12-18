# Generuje ikony PWA (granat, napis WOS, złota kreska).
from PIL import Image, ImageDraw, ImageFont
import os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'icons')
def make(size, name, maskable=False, radius=0.22):
    S = size * 4
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    if maskable: d.rectangle([0, 0, S, S], fill='#1e2f5e')
    else: d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * radius), fill='#1e2f5e')
    sc = 0.78 if maskable else 1
    f = ImageFont.truetype('C:/Windows/Fonts/seguibl.ttf' if os.path.exists('C:/Windows/Fonts/seguibl.ttf') else 'C:/Windows/Fonts/segoeuib.ttf', int(S * 0.27 * sc))
    w = d.textlength('WOS', font=f); bb = d.textbbox((0, 0), 'WOS', font=f)
    th = bb[3] - bb[1]; y = S / 2 - th / 2 - bb[1] - S * 0.04 * sc
    d.text(((S - w) / 2, y), 'WOS', font=f, fill='white')
    lw = S * 0.26 * sc; ly = S / 2 + th / 2 + S * 0.05 * sc
    d.rounded_rectangle([(S - lw) / 2, ly, (S + lw) / 2, ly + S * 0.035 * sc], radius=int(S * 0.02), fill='#f0c048')
    im.resize((size, size), Image.LANCZOS).save(os.path.join(D, name))
make(192, 'icon-192.png'); make(512, 'icon-512.png'); make(512, 'icon-maskable-512.png', True); make(180, 'apple-touch-icon.png', True)
