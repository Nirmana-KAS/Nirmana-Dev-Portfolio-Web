#!/usr/bin/env python3
"""Regenerate .github/assets: python tools/generate_readme_assets.py .github/assets"""
"""Animated SVG assets for the Nirmana-Dev-Portfolio-Web README.
Usage: python gen_web.py <out_dir>
"""
import math, os, sys

OUT = sys.argv[1] if len(sys.argv) > 1 else ".github/assets"
sys.argv = [sys.argv[0], OUT]
from readme_gen_base import (svg, defs_common, window, header, footer, esc, kf, ICONS, _lum,
                 BG, PANEL, PANEL2, BORDER, TEXT, MUTED, DIM, CYAN, VIOLET, GREEN, AMBER, RED, BLUE, PINK)

os.makedirs(OUT, exist_ok=True)


def icon_color(slug):
    hx = ICONS[slug]["h"]
    L = _lum(hx)
    if L < 0.06:
        return TEXT
    if L < 0.4:
        return "#" + "".join(f"{int(int(hx[i:i+2],16)+(255-int(hx[i:i+2],16))*0.45):02x}" for i in (0, 2, 4))
    return "#" + hx


def glyph(slug, x, y, size=26, mono=None):
    if mono:
        txt, col = mono
        return f'<text x="{x+size/2}" y="{y+size*0.72}" text-anchor="middle" class="s" font-size="{size*0.62}" font-weight="800" fill="{col}">{esc(txt)}</text>'
    return f'<path transform="translate({x} {y}) scale({size/24:.4f})" d="{ICONS[slug]["p"]}" fill="{icon_color(slug)}"/>'


# ---------------------------------------------------------------- banner
def banner():
    W, H = 1000, 420
    b = [defs_common(), f'''<defs>
<radialGradient id="bv" cx=".78" cy=".35" r=".55"><stop offset="0" stop-color="{VIOLET}" stop-opacity=".24"/><stop offset="1" stop-color="{VIOLET}" stop-opacity="0"/></radialGradient>
<radialGradient id="bc" cx=".1" cy="1" r=".5"><stop offset="0" stop-color="{CYAN}" stop-opacity=".14"/><stop offset="1" stop-color="{CYAN}" stop-opacity="0"/></radialGradient>
</defs>''', window(W, H, "", tabs=["page.tsx", "NeuralCore.tsx", "Work.tsx", "vercel.json"], right="nirmana-dev-portfolio-web")]
    b.append(f'<rect x="1" y="38" width="{W-2}" height="{H-66}" fill="url(#bv)"/><rect x="1" y="38" width="{W-2}" height="{H-66}" fill="url(#bc)"/>')
    css = ".u{animation:fadeUp .8s ease-out both}"
    b.append(f'<g class="u" style="animation-delay:.05s"><text x="48" y="92" class="m" font-size="12.5" fill="{CYAN}" letter-spacing="3">OPEN SOURCE  /  DEVELOPER PORTFOLIO</text></g>')
    b.append(f'<g class="u" style="animation-delay:.15s"><text x="46" y="160" class="s t" font-size="64" font-weight="800" letter-spacing="-2">Shehan</text></g>')
    b.append(f'<g class="u" style="animation-delay:.25s"><text x="48" y="228" font-family="\'Instrument Serif\',Georgia,\'Times New Roman\',serif" font-style="italic" font-size="68" fill="url(#brand)">Nirmana.dev</text></g>')
    b.append(f'<g class="u" style="animation-delay:.4s"><text x="48" y="268" class="s mu" font-size="17">An animated portfolio built with WebGL shaders, scroll choreography</text>'
             f'<text x="48" y="292" class="s mu" font-size="17">and a component system that reads like a product.</text></g>')
    chips = [("Next.js 16", TEXT), ("React 19", BLUE), ("Three.js", TEXT), ("GSAP", GREEN), ("Tailwind v4", CYAN)]
    x = 48
    for i, (t, c) in enumerate(chips):
        w = len(t) * 7.6 + 26
        b.append(f'<g class="u" style="animation-delay:{0.55+i*0.08:.2f}s"><rect x="{x}" y="318" width="{w}" height="28" rx="14" fill="{PANEL}" stroke="{BORDER}"/>'
                 f'<circle cx="{x+13}" cy="332" r="3.5" fill="{c}"/><text x="{x+22}" y="336.5" class="m" font-size="12" fill="{TEXT}">{t}</text></g>')
        x += w + 8
    # rotating particle sphere (projected rotation, depth → opacity/size)
    cx, cy, R = 790, 215, 130
    n, steps, dur = 190, 20, 18
    golden = math.pi * (3 - math.sqrt(5))
    b.append(f'<circle cx="{cx}" cy="{cy}" r="{R+30}" fill="{VIOLET}" opacity=".12" filter="url(#softglow)"/>')
    g = ['<g>']
    for i in range(n):
        yv = 1 - (i / (n - 1)) * 2
        rr = math.sqrt(1 - yv * yv)
        th = golden * i
        x0, z0 = math.cos(th) * rr, math.sin(th) * rr
        wob = 1 + 0.07 * math.sin(i * 1.7)
        xs, ops, rs = [], [], []
        for s in range(steps + 1):
            a = 2 * math.pi * s / steps
            xr = x0 * math.cos(a) + z0 * math.sin(a)
            zr = -x0 * math.sin(a) + z0 * math.cos(a)
            xs.append(f"{cx + R * wob * xr:.1f}")
            ops.append(f"{0.12 + 0.88 * (zr + 1) / 2:.2f}")
            rs.append(f"{1.0 + 1.3 * (zr + 1) / 2:.2f}")
        t = (yv + 1) / 2
        col = VIOLET if t > 0.66 else (BLUE if t > 0.33 else CYAN)
        g.append(f'<circle cy="{cy + R * wob * -yv:.1f}" cx="{xs[0]}" r="{rs[0]}" fill="{col}" opacity="{ops[0]}">'
                 f'<animate attributeName="cx" values="{";".join(xs)}" dur="{dur}s" repeatCount="indefinite"/>'
                 f'<animate attributeName="opacity" values="{";".join(ops)}" dur="{dur}s" repeatCount="indefinite"/>'
                 f'<animate attributeName="r" values="{";".join(rs)}" dur="{dur}s" repeatCount="indefinite"/></circle>')
    g.append('</g>')
    b += g
    for k, (rx, ry, rot, col, d) in enumerate([(185, 48, -14, CYAN, 14), (165, 66, 22, VIOLET, 20)]):
        b.append(f'<g transform="rotate({rot} {cx} {cy})"><ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="none" stroke="{col}" stroke-opacity=".35" stroke-dasharray="2 6"/>'
                 f'<circle r="3.5" fill="#fff" filter="url(#glow)"><animateMotion dur="{d}s" begin="-{k*3}s" repeatCount="indefinite" '
                 f'path="M{cx-rx} {cy}a{rx} {ry} 0 1 0 {2*rx} 0a{rx} {ry} 0 1 0 -{2*rx} 0"/></circle></g>')
    # status bar
    sy = H - 28
    b.append(f'<path d="M1 {sy}H{W-1}V{H-13}A12 12 0 0 1 {W-13} {H-1}H13A12 12 0 0 1 1 {H-13}Z" fill="{PANEL}"/>'
             f'<line x1="1" y1="{sy-.5}" x2="{W-1}" y2="{sy-.5}" stroke="{BORDER}"/>'
             f'<path d="M1 {sy}H140V{H-1}H13A12 12 0 0 1 1 {H-13}Z" fill="{VIOLET}" fill-opacity=".9"/>'
             f'<text x="16" y="{sy+18}" class="m" font-size="12" fill="#0d1117" font-weight="700">▲ Vercel · prod</text>'
             f'<text x="160" y="{sy+18}" class="m mu" font-size="12" xml:space="preserve"><tspan fill="{GREEN}">●</tspan> Ready   <tspan fill="{GREEN}">✓</tspan> lint   <tspan fill="{GREEN}">✓</tspan> typecheck   <tspan fill="{GREEN}">✓</tspan> build   8/8 routes static</text>'
             f'<text x="{W-16}" y="{sy+18}" text-anchor="end" class="m mu" font-size="12" xml:space="preserve">Next.js 16.5   React 19   TypeScript</text>')
    return svg(W, H, "\n".join(b), css, "Shehan Nirmana — animated developer portfolio built with Next.js 16, React Three Fiber and GSAP")


# ---------------------------------------------------------------- features
def features():
    W, H = 1000, 470
    b = [defs_common(), window(W, H, "features.ts — what's inside", right="12 sections · 0 images")]
    css = []
    tiles = [
        ("WebGL Neural Core", "14k particles · GLSL noise shader", "webgl", CYAN),
        ("Scroll Choreography", "Lenis × GSAP ticker sync", "scroll", VIOLET),
        ("Pinned Work Gallery", "ScrollTrigger horizontal pin", "pin", GREEN),
        ("Command Palette", "Ctrl / ⌘ K · jump · open · copy", "palette", AMBER),
        ("Kinetic Typography", "split reveal · scramble · scrub", "type", PINK),
        ("SEO & A11y", "OG image · JSON-LD · a11y", "seo", BLUE),
    ]
    tw, th, gx, gy = 302, 188, 17, 17
    x0, y0 = 24, 58
    for i, (t, sub, kind, col) in enumerate(tiles):
        x = x0 + (i % 3) * (tw + gx)
        y = y0 + (i // 3) * (th + gy)
        b.append(f'<g style="animation:fadeUp .5s ease-out {0.1+i*0.1:.2f}s both">'
                 f'<rect x="{x}" y="{y}" width="{tw}" height="{th}" rx="12" fill="{PANEL}" stroke="{BORDER}"/>'
                 f'<rect x="{x}" y="{y}" width="{tw}" height="2.5" rx="1.25" fill="{col}"/>')
        vx, vy, vw, vh = x + 16, y + 16, tw - 32, 96
        b.append(f'<rect x="{vx}" y="{vy}" width="{vw}" height="{vh}" rx="8" fill="{PANEL2}" stroke="{BORDER}" stroke-opacity=".6"/>')
        mx, my = vx + vw / 2, vy + vh / 2
        if kind == "webgl":
            for k in range(46):
                a = k * 2.399
                r = 8 + (k % 11) * 3.6
                px, py = mx + math.cos(a) * r, my + math.sin(a) * r * 0.75
                b.append(f'<circle cx="{px:.1f}" cy="{py:.1f}" r="1.6" fill="{CYAN if k%3 else VIOLET}">'
                         f'<animate attributeName="r" values="1;2.6;1" dur="{1.6+(k%7)*0.3:.1f}s" begin="-{k*0.13:.2f}s" repeatCount="indefinite"/></circle>')
        elif kind == "scroll":
            b.append(f'<rect x="{mx-60}" y="{vy+10}" width="120" height="{vh-20}" rx="6" fill="none" stroke="{BORDER}"/>')
            b.append(f'<g><rect x="{mx-50}" y="{vy+18}" width="100" height="10" rx="3" fill="{VIOLET}" opacity=".7"/><rect x="{mx-50}" y="{vy+34}" width="70" height="6" rx="3" fill="{MUTED}" opacity=".5"/>'
                     f'<rect x="{mx-50}" y="{vy+46}" width="86" height="6" rx="3" fill="{MUTED}" opacity=".5"/><rect x="{mx-50}" y="{vy+62}" width="100" height="22" rx="4" fill="{CYAN}" opacity=".25"/>'
                     f'<animateTransform attributeName="transform" type="translate" values="0 0;0 -26;0 0" dur="3.2s" calcMode="spline" keySplines=".6 0 .2 1;.6 0 .2 1" repeatCount="indefinite"/></g>')
            b.append(f'<rect x="{mx+66}" y="{vy+12}" width="3" height="20" rx="1.5" fill="{VIOLET}"><animate attributeName="y" values="{vy+12};{vy+64};{vy+12}" dur="3.2s" calcMode="spline" keySplines=".6 0 .2 1;.6 0 .2 1" repeatCount="indefinite"/></rect>')
        elif kind == "pin":
            b.append(f'<svg x="{vx}" y="{vy}" width="{vw}" height="{vh}"><g>')
            for k in range(5):
                c = [CYAN, VIOLET, GREEN, AMBER, PINK][k]
                b.append(f'<rect x="{20+k*92}" y="16" width="80" height="64" rx="6" fill="{c}" fill-opacity=".18" stroke="{c}" stroke-opacity=".7"/>'
                         f'<text x="{28+k*92}" y="72" class="m" font-size="9" fill="{c}">0{k+1}</text>')
            b.append(f'<animateTransform attributeName="transform" type="translate" values="0 0;-200 0;0 0" dur="6s" calcMode="spline" keySplines=".5 0 .5 1;.5 0 .5 1" repeatCount="indefinite"/></g></svg>')
        elif kind == "palette":
            b.append(f'<rect x="{mx-110}" y="{vy+14}" width="220" height="68" rx="7" fill="{PANEL}" stroke="{BORDER}"/>'
                     f'<text x="{mx-98}" y="{vy+32}" class="m" font-size="11" fill="{CYAN}">❯ <tspan fill="{TEXT}">ora</tspan><tspan fill="{TEXT}"><animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/>▋</tspan></text>'
                     f'<rect x="{mx-104}" y="{vy+42}" width="208" height="16" rx="4" fill="{BORDER}"><animate attributeName="y" values="{vy+42};{vy+60};{vy+42}" dur="2.4s" repeatCount="indefinite"/></rect>'
                     f'<text x="{mx-98}" y="{vy+54}" class="s" font-size="10" fill="{TEXT}">ORAVA Gems B2B</text><text x="{mx-98}" y="{vy+72}" class="s" font-size="10" fill="{MUTED}">ORAVA Certificate Store</text>'
                     f'<text x="{mx+98}" y="{vy+32}" text-anchor="end" class="m" font-size="9" fill="{DIM}">Ctrl K</text>')
        elif kind == "type":
            cid = f"clip{i}"
            b.append(f'<clipPath id="{cid}"><rect x="{mx-90}" y="{my-30}" width="0" height="60"><animate attributeName="width" values="0;180;180;0" keyTimes="0;.35;.85;1" dur="4s" calcMode="spline" keySplines=".2 .8 .2 1;0 0 1 1;.6 0 .4 1" repeatCount="indefinite"/></rect></clipPath>'
                     f'<text x="{mx}" y="{my+13}" text-anchor="middle" font-family="\'Instrument Serif\',Georgia,serif" font-style="italic" font-size="38" fill="url(#brand)" clip-path="url(#{cid})">Nirmana.</text>'
                     f'<rect x="{mx-90}" y="{my-22}" width="2" height="44" fill="{PINK}"><animate attributeName="x" values="{mx-90};{mx+90};{mx+90};{mx-90}" keyTimes="0;.35;.85;1" dur="4s" calcMode="spline" keySplines=".2 .8 .2 1;0 0 1 1;.6 0 .4 1" repeatCount="indefinite"/></rect>')
        elif kind == "seo":
            items = ["og:image 1200×630", "JSON-LD Person", "sitemap.xml", "prefers-reduced-motion"]
            for k, it in enumerate(items):
                b.append(f'<text x="{vx+16}" y="{vy+24+k*19}" class="m" font-size="10.5" fill="{TEXT}" opacity="0"><tspan fill="{GREEN}">✓ </tspan>{esc(it)}'
                         f'<animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;{0.04+k*0.08:.2f};{0.08+k*0.08:.2f};.95;1" dur="7s" repeatCount="indefinite"/></text>')
            b.append(f'<text x="{vx+vw-16}" y="{vy+vh-14}" text-anchor="end" class="s" font-size="22" font-weight="800" fill="{GREEN}">100</text>')
        b.append(f'<text x="{x+16}" y="{y+th-46}" class="s t" font-size="15" font-weight="700">{esc(t)}</text>'
                 f'<text x="{x+16}" y="{y+th-24}" class="m mu" font-size="10.5">{esc(sub)}</text></g>')
    return svg(W, H, "\n".join(b), "".join(css), "Features: WebGL neural core, scroll choreography, pinned work gallery, command palette, kinetic typography, SEO and accessibility")


# ---------------------------------------------------------------- deploy flow
def deploy():
    W, H = 1000, 300
    b = [defs_common(), window(W, H, "", tabs=["deploy.flow"], right="git push → production")]
    css = []
    stages = [("Commit", "GitHub Desktop", "github", None, VIOLET), ("Push", "GitHub · main", "github", None, TEXT),
              ("CI", "lint · types · build", "githubactions", None, BLUE), ("Build", "Vercel · Next.js", "vercel", None, TEXT),
              ("Preview", "every pull request", None, ("PR", AMBER), AMBER), ("Live", "Edge network", None, ("▲", GREEN), GREEN)]
    n = len(stages)
    xs = [92 + i * (W - 184) / (n - 1) for i in range(n)]
    cy = 140
    D = 10.0
    pct = lambda t: t / D * 100
    S = [0.5 + i * 1.3 for i in range(n)]
    for i in range(n - 1):
        x1, x2 = xs[i] + 34, xs[i + 1] - 34
        L = x2 - x1
        b.append(f'<line x1="{x1}" y1="{cy}" x2="{x2}" y2="{cy}" stroke="{BORDER}" stroke-width="2" stroke-dasharray="3 5"/>')
        css.append(kf(f"f{i}", [(0, f"stroke-dashoffset:{L:.0f}"), (pct(S[i] + 0.6), f"stroke-dashoffset:{L:.0f}"), (pct(S[i + 1]), "stroke-dashoffset:0"),
                                 (94, "stroke-dashoffset:0;opacity:1"), (98, "opacity:0"), (100, f"stroke-dashoffset:{L:.0f};opacity:0")]))
        b.append(f'<line x1="{x1}" y1="{cy}" x2="{x2}" y2="{cy}" stroke="{GREEN}" stroke-width="2" stroke-dasharray="{L:.0f}" style="animation:f{i} {D}s linear infinite"/>')
    for i, (t, sub, slug, mono, col) in enumerate(stages):
        x = xs[i]
        css.append(kf(f"s{i}", [(0, "opacity:.35"), (pct(S[i]), "opacity:.35"), (pct(S[i]) + 2, "opacity:1"), (94, "opacity:1"), (98, "opacity:.35"), (100, "opacity:.35")]))
        css.append(kf(f"r{i}", [(0, "opacity:0"), (pct(S[i]), "opacity:0"), (pct(S[i]) + 2, "opacity:1"), (94, "opacity:1"), (98, "opacity:0"), (100, "opacity:0")]))
        b.append(f'<g style="animation:s{i} {D}s linear infinite">'
                 f'<rect x="{x-32}" y="{cy-32}" width="64" height="64" rx="16" fill="{PANEL}" stroke="{BORDER}"/>'
                 f'{glyph(slug, x-14, cy-14, 28, mono)}</g>'
                 f'<rect x="{x-32}" y="{cy-32}" width="64" height="64" rx="16" fill="none" stroke="{col}" stroke-width="2" style="animation:r{i} {D}s linear infinite"/>'
                 f'<text x="{x}" y="{cy+58}" text-anchor="middle" class="s t" font-size="14" font-weight="700">{t}</text>'
                 f'<text x="{x}" y="{cy+76}" text-anchor="middle" class="m mu" font-size="10.5">{esc(sub)}</text>')
    css.append(kf("ready", [(0, "opacity:0"), (pct(S[-1]) + 2, "opacity:0"), (pct(S[-1]) + 4, "opacity:1"), (94, "opacity:1"), (98, "opacity:0"), (100, "opacity:0")]))
    b.append(f'<text x="28" y="74" class="m mu" font-size="12" xml:space="preserve">repo <tspan fill="{TEXT}">Nirmana-Dev-Portfolio-Web</tspan>   branch <tspan fill="{TEXT}">main</tspan>   framework <tspan fill="{TEXT}">nextjs</tspan></text>'
             f'<g style="animation:ready {D}s linear infinite"><rect x="{W-168}" y="58" width="144" height="24" rx="12" fill="{GREEN}" fill-opacity=".14" stroke="{GREEN}" stroke-opacity=".7"/>'
             f'<text x="{W-96}" y="74" text-anchor="middle" class="m" font-size="12" fill="{GREEN}">● Ready · deployed</text></g>')
    b.append(f'<line x1="24" y1="{H-46}" x2="{W-24}" y2="{H-46}" stroke="{BORDER}" stroke-dasharray="2 4"/>'
             f'<text x="{W/2}" y="{H-20}" text-anchor="middle" class="m mu" font-size="11.5">push to main → production  <tspan fill="{DIM}">·</tspan>  open a PR → preview URL  <tspan fill="{DIM}">·</tspan>  zero config</text>')
    return svg(W, H, "\n".join(b), "".join(css), "Deployment flow: commit in GitHub Desktop, push to GitHub, CI checks, Vercel build, preview deployments and live edge network")


# ---------------------------------------------------------------- stack
def stack_web():
    rows = [
        ("FRAMEWORK", [("nextdotjs", "Next.js 16"), ("react", "React 19"), ("typescript", "TypeScript"), ("tailwindcss", "Tailwind v4"), ("nodedotjs", "Node 20+")]),
        ("MOTION & 3D", [("threedotjs", "Three.js"), (None, "R3F", ("R3F", CYAN)), ("gsap", "GSAP"), (None, "Lenis", ("Ln", PINK)), (None, "Motion", ("M", AMBER))]),
        ("QUALITY", [("eslint", "ESLint"), ("typescript", "tsc strict"), ("githubactions", "CI"), (None, "Playwright", ("PW", GREEN))]),
        ("DELIVERY", [("github", "GitHub"), ("vercel", "Vercel"), ("npm", "npm"), ("simpleicons", "simple-icons")]),
    ]
    TW, TH, G = 76, 72, 10
    W = 1000
    H = 60 + len(rows) * (TH + 14) + 8
    b = [defs_common(), window(W, H, "package.json — dependencies", right="0 vulnerabilities")]
    n = 0
    for r, (label, items) in enumerate(rows):
        y = 58 + r * (TH + 14)
        b.append(f'<text x="30" y="{y+34}" class="m" font-size="11" fill="{CYAN}" letter-spacing="2" font-weight="700">{esc(label)}</text>'
                 f'<rect x="30" y="{y+42}" width="22" height="2" rx="1" fill="url(#brand)"/>')
        for c, item in enumerate(items):
            slug, name = item[0], item[1]
            mono = item[2] if len(item) > 2 else None
            x = 210 + c * (TW + G)
            col = mono[1] if mono else icon_color(slug)
            b.append(f'<g style="animation:fadeUp .4s ease-out {0.1+n*0.04:.2f}s both">'
                     f'<rect x="{x}" y="{y}" width="{TW}" height="{TH}" rx="12" fill="{PANEL}" stroke="{BORDER}"/>'
                     f'<rect x="{x}" y="{y}" width="{TW}" height="{TH}" rx="12" fill="none" stroke="{col}" stroke-opacity="0">'
                     f'<animate attributeName="stroke-opacity" values="0;0;.9;0;0" keyTimes="0;.45;.5;.6;1" dur="8s" begin="-{(n*0.61)%8:.2f}s" repeatCount="indefinite"/></rect>'
                     f'{glyph(slug, x+TW/2-14, y+11, 28, mono)}'
                     f'<text x="{x+TW/2}" y="{y+TH-11}" text-anchor="middle" class="m mu" font-size="9.5">{esc(name)}</text></g>')
            n += 1
    # side note
    b.append(f'<text x="{W-30}" y="{H-24}" text-anchor="end" class="m di" font-size="11">fonts: Geist · Geist Mono · Instrument Serif (self-hosted)</text>')
    return svg(W, H, "\n".join(b), "", "Tech: Next.js 16, React 19, TypeScript, Tailwind v4, Three.js, React Three Fiber, GSAP, Lenis, Motion, ESLint, GitHub Actions, Vercel")


files = {"banner.svg": banner(), "features.svg": features(), "deploy.svg": deploy(), "stack.svg": stack_web(), "footer.svg": footer()}
for n_, t_, tag_ in [("01", "Live Preview", "screenshots/"), ("02", "Features", "features.ts"), ("03", "Tech Stack", "package.json"),
                     ("04", "Getting Started", "npm run dev"), ("05", "Deploy", "vercel.json"), ("06", "Project Structure", "src/")]:
    files[f"h{n_}.svg"] = header(n_, t_, tag_)
for name, content in files.items():
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        f.write(content)
print("wrote", len(files))
