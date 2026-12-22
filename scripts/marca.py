#!/usr/bin/env python3
"""FUTBOLINI · scripts/marca.py (7.9153) — la marca propia: letras, emblema e ícono.

Pedido del autor (22 dic 2026): "que el logo tenga un diseño más propio, y las letras del título sean otra cosa más
creativa, más potente". La idea: Futbolini viene de FUTBOLÍN, el taca-taca. Las dos I son monitos de taca-taca ensartados
en la barra de cromo que cruza todo el nombre, y la O es la pelota (la proyección de verdad de un icosaedro truncado).
Todo se dibuja acá: sin fuentes ajenas, sin imágenes ajenas. Se corre y listo:
    python3 scripts/marca.py
Deja: img/marca/futbolini.svg (el nombre) · img/marca/emblema.svg (el monito) · img/icono.svg (ícono de la app).
Los PNG de la app (img/marca/icono-192.png, -512.png) salen de scripts/marca_png.mjs (Chromium).
"""
import math, os

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
F = lambda v: ("%.2f" % v).rstrip("0").rstrip(".")


# ---------- la pelota: icosaedro truncado visto en 3D ----------
def pelota(cx, cy, r, giro=(0.42, 0.62, 0.18), pid="p"):
    f = (1 + 5 ** .5) / 2
    V = []
    for a in (-1, 1):
        for b in (-f, f):
            V += [(0, a, b), (a, b, 0), (b, 0, a)]
    n = lambda v: tuple(c / math.sqrt(sum(x * x for x in v)) for c in v)
    V = [n(v) for v in V]
    d = lambda p, q: math.dist(p, q)
    m = min(d(V[0], v) for v in V[1:])
    vec = {i: [j for j in range(12) if j != i and abs(d(V[i], V[j]) - m) < 1e-6] for i in range(12)}
    mezcla = lambda a, b, t: n(tuple(a[k] * (1 - t) + b[k] * t for k in range(3)))
    ax, ay, az = giro

    def rot(p):
        x, y, z = p
        y, z = y * math.cos(ax) - z * math.sin(ax), y * math.sin(ax) + z * math.cos(ax)
        x, z = x * math.cos(ay) + z * math.sin(ay), -x * math.sin(ay) + z * math.cos(ay)
        x, y = x * math.cos(az) - y * math.sin(az), x * math.sin(az) + y * math.cos(az)
        return x, y, z

    def arco(a, b, k=8):
        return [mezcla(a, b, i / k) for i in range(k + 1)]

    pent, cost = [], []
    for i in range(12):
        c = V[i]
        # vértices del pentágono: a un tercio de cada arista; ordenados alrededor del centro
        ps = [(mezcla(c, V[j], 1 / 3), j) for j in vec[i]]
        u = n(tuple(ps[0][0][k] - c[k] * sum(ps[0][0][q] * c[q] for q in range(3)) for k in range(3)))
        w = (c[1] * u[2] - c[2] * u[1], c[2] * u[0] - c[0] * u[2], c[0] * u[1] - c[1] * u[0])
        ang = lambda p: math.atan2(sum(p[k] * w[k] for k in range(3)), sum(p[k] * u[k] for k in range(3)))
        ps.sort(key=lambda t: ang(t[0]))
        pts = []
        for k in range(5):
            pts += arco(ps[k][0], ps[(k + 1) % 5][0])[:-1]
        R = [rot(p) for p in pts]
        if max(p[2] for p in R) > 0.02:
            # lo que queda detrás del borde se pega al contorno
            q = []
            for x, y, z in R:
                if z < 0:
                    l = math.hypot(x, y) or 1
                    x, y = x / l, y / l
                q.append((cx + x * r, cy - y * r))
            pent.append("M" + "L".join("%s %s" % (F(a), F(b)) for a, b in q) + "Z")
        for j in vec[i]:
            if j > i:
                a, b = mezcla(V[i], V[j], 1 / 3), mezcla(V[i], V[j], 2 / 3)
                R = [rot(p) for p in arco(a, b)]
                R = [p for p in R if p[2] > 0.03]
                if len(R) > 1:
                    cost.append("M" + "L".join("%s %s" % (F(cx + x * r), F(cy - y * r)) for x, y, z in R))
    g = """<g><defs>
<radialGradient id="{i}b" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#eef3f7"/><stop offset=".78" stop-color="#a9b7c4"/><stop offset="1" stop-color="#52606d"/></radialGradient>
<radialGradient id="{i}n" cx=".34" cy=".26" r=".95"><stop offset="0" stop-color="#4b5763"/><stop offset=".45" stop-color="#161c22"/><stop offset="1" stop-color="#000"/></radialGradient>
<radialGradient id="{i}s" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#001018" stop-opacity=".55"/></radialGradient>
<linearGradient id="{i}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity=".04"/></linearGradient></defs>
<circle cx="{x}" cy="{y}" r="{rr}" fill="#05080b"/><circle cx="{x}" cy="{y}" r="{r}" fill="url(#{i}b)"/>
<path d="{p}" fill="url(#{i}n)"/><path d="{c}" fill="none" stroke="#1a222a" stroke-width="{sw}" stroke-linecap="round"/>
<circle cx="{x}" cy="{y}" r="{r}" fill="url(#{i}s)"/>
<ellipse cx="{gx}" cy="{gy}" rx="{grx}" ry="{gry}" fill="url(#{i}g)" transform="rotate(-24 {gx} {gy})"/></g>"""
    return g.format(i=pid, x=F(cx), y=F(cy), r=F(r), rr=F(r * 1.045), p="".join(pent), c="".join(cost), sw=F(r * .045),
                    gx=F(cx - r * .3), gy=F(cy - r * .5), grx=F(r * .5), gry=F(r * .26))


# ---------- el monito de taca-taca ----------
# caja de 100 × 216: la barra pasa por (50, 88)
def monito(x, y, k, c1, c2, c3, pid, patea=False):
    """c1 claro, c2 medio, c3 oscuro de la camiseta"""
    pie = ("M34 150L66 150L70 178L88 190L90 206L52 206L40 180Z" if patea else "M33 150L67 150L66 186L76 192L76 208L24 208L24 192L34 186Z")
    return """<g transform="translate({x} {y}) scale({k})"><defs>
<linearGradient id="{i}c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="{c3}"/><stop offset=".26" stop-color="{c1}"/><stop offset=".6" stop-color="{c2}"/><stop offset="1" stop-color="{c3}"/></linearGradient>
<linearGradient id="{i}h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa6b2"/><stop offset=".3" stop-color="#fff"/><stop offset=".7" stop-color="#d9e0e6"/><stop offset="1" stop-color="#7f8a95"/></linearGradient>
<radialGradient id="{i}k" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ffe9cf"/><stop offset=".5" stop-color="#e2ad79"/><stop offset="1" stop-color="#7c4a24"/></radialGradient>
<linearGradient id="{i}b" gradientUnits="userSpaceOnUse" x1="0" y1="150" x2="0" y2="208"><stop offset="0" stop-color="#e2ad79"/><stop offset=".18" stop-color="#c98d58"/><stop offset=".2" stop-color="{c1}"/><stop offset=".58" stop-color="{c2}"/><stop offset=".6" stop-color="#8d9aa6"/><stop offset=".72" stop-color="#3a434c"/><stop offset="1" stop-color="#14191e"/></linearGradient>
<linearGradient id="{i}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient></defs>
<g stroke="#05080b" stroke-width="7" stroke-linejoin="round">
<path d="{pie}" fill="url(#{i}b)"/>
<path d="M27 122L73 122L70 154L30 154Z" fill="url(#{i}h)"/>
<path d="M30 48L70 48L90 60L88 112L76 116L74 128L26 128L24 116L12 112L10 60Z" fill="url(#{i}c)"/>
<circle cx="50" cy="24" r="22" fill="url(#{i}k)"/></g>
<path d="M29 20C28 4 40 0 51 1C64 1 73 8 72 22C66 14 58 12 50 13C41 13 34 14 29 20Z" fill="#241710"/>
<path d="M24 60L22 112M76 60L78 112" stroke="{c3}" stroke-width="4" fill="none" opacity=".85"/>
<path d="M33 52L67 52L80 60L78 80C62 88 38 88 22 80L20 60Z" fill="url(#{i}g)" opacity=".75"/>
<ellipse cx="42" cy="15" rx="9" ry="6" fill="#fff" opacity=".45"/></g>""".format(x=F(x), y=F(y), k=F(k), i=pid, c1=c1, c2=c2, c3=c3, pie=pie)


def barra(x0, x1, y, h, pid):
    return """<defs><linearGradient id="{i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6b78"/><stop offset=".18" stop-color="#f7fbff"/><stop offset=".42" stop-color="#b9c7d3"/><stop offset=".55" stop-color="#55626f"/><stop offset=".8" stop-color="#93a3b1"/><stop offset="1" stop-color="#1b232b"/></linearGradient></defs>
<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="url(#{i})" stroke="#05080b" stroke-width="3"/>""".format(i=pid, x=F(x0), y=F(y - h / 2), w=F(x1 - x0), h=F(h), r=F(h / 2.4))


def mango(x, y, pid):
    """el mango de goma de la punta"""
    est = "".join('<rect x="%s" y="%s" width="4" height="42" fill="#000" opacity=".45"/>' % (F(x + 14 + i * 12), F(y - 21)) for i in range(5))
    return """<defs><linearGradient id="{i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b343d"/><stop offset=".25" stop-color="#8b9aa8"/><stop offset=".5" stop-color="#2a323a"/><stop offset="1" stop-color="#04070a"/></linearGradient></defs>
<path d="M{x} {a}L{b} {c}L{b} {d}L{x} {e}Z" fill="url(#{i})" stroke="#05080b" stroke-width="4" stroke-linejoin="round"/>{est}""".format(
        i=pid, x=F(x), a=F(y - 17), b=F(x + 78), c=F(y - 24), d=F(y + 24), e=F(y + 17), est=est)


# ---------- las letras: bloques cuadrados con la esquina cortada ----------
C = 15   # el corte de la esquina
LETRAS = {
    "F": (112, "M%d 0L112 0L112 44L48 44L48 68L98 68L98 110L48 110L48 172L0 172L0 %dZ" % (C, C)),
    "U": (124, "M0 0L48 0L48 128L76 128L76 0L124 0L124 %dL%d 172L%d 172L0 %dZ" % (172 - C - 6, 124 - C - 6, C + 6, 172 - C - 6)),
    "T": (124, "M%d 0L124 0L124 %dL110 44L86 44L86 172L38 172L38 44L0 44L0 %dZ" % (C, 30, C)),
    "B": (120, "M0 0L%d 0L116 22L116 66L102 84L120 104L120 %dL%d 172L0 172ZM46 38L46 66L70 66L70 38ZM46 102L46 134L74 134L74 102Z" % (94, 150, 98)),
    "L": (104, "M0 0L48 0L48 128L104 128L104 %dL%d 172L0 172Z" % (172 - C, 104 - C)),
    "N": (128, "M0 0L42 0L82 82L82 0L128 0L128 172L88 172L46 88L46 172L0 172Z"),
}
A = 172


def nombre():
    y0, ybar = 64, 64 + 84
    x, piezas, letras = 66, [], []
    esp = 13
    orden = "FUTB*L1N2"
    for ch in orden:
        if ch == "*":
            r = 97
            piezas.append(("pelota", x + r, y0 + 86, r)); x += 2 * r + esp
        elif ch in "12":
            k = 1.06
            piezas.append(("mono" + ch, x + 1, ybar - 88 * k, k)); x += 100 * k + esp - 1
        else:
            w, d = LETRAS[ch]
            letras.append((x, d)); x += w + esp
    fin = x
    W, H = fin + 100, 318
    todo = "".join('<path transform="translate(%s %s)" d="%s"/>' % (F(a), y0, d) for a, d in letras)
    s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %s %s" role="img" aria-label="Futbolini">' % (F(W), H),
         """<defs>
<linearGradient id="cara" gradientUnits="userSpaceOnUse" x1="0" y1="{a}" x2="0" y2="{b}"><stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="#e3edf5"/><stop offset=".485" stop-color="#8fa5b7"/><stop offset=".5" stop-color="#3f5364"/><stop offset=".62" stop-color="#6f889b"/><stop offset=".86" stop-color="#d4e2ec"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
<linearGradient id="canto" gradientUnits="userSpaceOnUse" x1="0" y1="{a}" x2="0" y2="{b}"><stop offset="0" stop-color="#2f8f3a"/><stop offset=".5" stop-color="#0c5a1c"/><stop offset="1" stop-color="#022b0c"/></linearGradient>
<linearGradient id="luz" gradientUnits="userSpaceOnUse" x1="0" y1="{a}" x2="0" y2="{m}"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient>
<clipPath id="recorte" clip-rule="evenodd">{todo}</clipPath>
<filter id="halo" x="-10%" y="-40%" width="120%" height="190%"><feGaussianBlur stdDeviation="13"/></filter>
</defs>""".format(a=y0, b=y0 + A, m=y0 + 88, todo=todo.replace("<path ", '<path clip-rule="evenodd" '))]
    # halo verde y sombra
    s.append('<g filter="url(#halo)" opacity=".75"><g fill="#35e06a" stroke="#35e06a" stroke-width="16">%s</g><rect x="20" y="%s" width="%s" height="14" fill="#35e06a"/></g>' % (todo, F(ybar - 7), F(fin + 40)))
    s.append(barra(18, fin + 34, ybar, 19, "bar"))
    s.append(mango(fin + 14, ybar, "man"))
    s.append('<g transform="translate(4 %s)">%s</g>' % (0, "".join('<rect x="%s" y="%s" width="12" height="34" rx="3" fill="#11171d" stroke="#05080b" stroke-width="2"/>' % (F(22 + i * 14), F(ybar - 17)) for i in range(2))))
    # canto en 3D (verde), contorno, cara de cromo, brillo y bisel
    for i in range(13, 0, -1):
        s.append('<g transform="translate(%s %s)" fill="url(#canto)" stroke="%s" stroke-width="9" stroke-linejoin="round" fill-rule="evenodd">%s</g>' % (F(i * .55), F(i), "#04140a" if i == 13 else "url(#canto)", todo))
    s.append('<g fill="#05080b" stroke="#05080b" stroke-width="13" stroke-linejoin="round" fill-rule="evenodd">%s</g>' % todo)
    s.append('<g fill="url(#cara)" fill-rule="evenodd">%s</g>' % todo)
    s.append('<g clip-path="url(#recorte)"><g fill="none" stroke="#fff" stroke-width="6" stroke-opacity=".85">%s</g><path d="M0 %s L%s %s L%s %s C%s %s %s %s 0 %s Z" fill="url(#luz)"/></g>' % (
        todo, y0 - 6, F(W), y0 - 6, F(W), y0 + 66, F(W * .66), y0 + 104, F(W * .33), y0 + 104, y0 + 70))
    for t, a, b, k in piezas:
        if t == "pelota":
            for i in range(13, 0, -1):
                s.append('<circle cx="%s" cy="%s" r="%s" fill="url(#canto)"/>' % (F(a + i * .55), F(b + i), F(k * 1.045)))
            s.append(pelota(a, b, k, pid="pel"))
        else:
            rojo = t == "mono1"
            col = ("#ff7a6a", "#d81f26", "#6d0509") if rojo else ("#7fc4ff", "#1f6fe0", "#06245e")
            s.append(monito(a, b, k, *col, pid=t, patea=not rojo))
    s.append("</svg>")
    return "".join(s), W, H


def emblema(marco=True, tam=512):
    """el monito pateando: el ícono de la app"""
    s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Futbolini">']
    if marco:
        s.append("""<defs><linearGradient id="f0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c3a2a"/><stop offset=".49" stop-color="#0a1b13"/><stop offset=".5" stop-color="#030806"/><stop offset="1" stop-color="#0c3a1d"/></linearGradient>
<radialGradient id="f1" cx=".5" cy="1.02" r=".75"><stop offset="0" stop-color="#4dff7d" stop-opacity=".85"/><stop offset=".5" stop-color="#17a043" stop-opacity=".35"/><stop offset="1" stop-color="#17a043" stop-opacity="0"/></radialGradient>
<linearGradient id="f2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity=".06"/></linearGradient>
<linearGradient id="f3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3dff7c" stop-opacity="0"/><stop offset=".5" stop-color="#e9ffe0"/><stop offset="1" stop-color="#43d9ff" stop-opacity="0"/></linearGradient>
<clipPath id="fc"><rect x="16" y="16" width="480" height="480" rx="44"/></clipPath></defs>
<rect x="6" y="6" width="500" height="500" rx="52" fill="#020504"/><rect x="16" y="16" width="480" height="480" rx="44" fill="url(#f0)"/>
<g clip-path="url(#fc)"><rect x="16" y="16" width="480" height="480" fill="url(#f1)"/>
<g fill="none" stroke="url(#f3)"><path d="M0 350C140 240 330 420 512 300" stroke-width="7"/><path d="M0 390C160 300 330 470 512 340" stroke-width="3" opacity=".7"/><path d="M0 120C170 220 340 60 512 150" stroke-width="3" opacity=".55"/></g></g>""")
    s.append('<g transform="translate(0 14)">' + barra(-10 if marco else 8, 522 if marco else 504, 196, 30, "eb") + "</g>" if not marco else '<g clip-path="url(#fc)">' + barra(-10, 522, 210, 30, "eb") + "</g>")
    s.append(monito(140, 34 if marco else 34, 2.0, "#ffffff" if False else "#8dff9e", "#1fae45", "#04401a", "em", patea=True))
    s.append(pelota(384, 400, 74, giro=(0.42, 0.95, 0.1), pid="ep"))
    if marco:
        s.append('<g clip-path="url(#fc)"><path d="M16 16H496V150C360 212 152 212 16 150Z" fill="url(#f2)"/></g><rect x="20" y="20" width="472" height="472" rx="41" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4"/>')
    s.append("</svg>")
    return "".join(s)


if __name__ == "__main__":
    os.makedirs(os.path.join(RAIZ, "img", "marca"), exist_ok=True)
    n, W, H = nombre()
    for ruta, txt in (("img/marca/futbolini.svg", n), ("img/marca/emblema.svg", emblema(False)), ("img/icono.svg", emblema(True))):
        open(os.path.join(RAIZ, ruta), "w", encoding="utf-8").write(txt + "\n")
        print(ruta, len(txt), "bytes")
    print("proporción del nombre: %d × %d" % (W, H))
