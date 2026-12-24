#!/usr/bin/env python3
"""
FUTBOLINI · scripts/video_a_movimiento.py (7.9167) — de un video tuyo a un gesto del jugador 3D.

Filmas un remate con el celular, este programa mira dónde está cada articulación y deja en js/data-movimientos.js SOLO los ángulos
(cuánto dobla la rodilla, cuánto sube el brazo). El video no entra al juego ni al repositorio.

CÓMO GRABAR: celular quieto a la altura de la cintura, cuerpo entero con pies y con aire alrededor, 60 cuadros por segundo, harta luz, ropa
ajustada de un color distinto al fondo. Un gesto por video, corto. No hace falta pantalla verde ni puntos pegados.
PARA QUÉ SIRVE: piernas y tronco (patada, remate, control, muslo, entrada, salto) salen muy parecidos. Los brazos por detrás de la cabeza
(lateral, saque con la mano) el detector los pierde: ahí mejor el gesto dibujado a mano.
DESDE DÓNDE: en diagonal de frente, por el lado de la pierna con que pateas. Se midió filmando al jugador del juego (cuyos ángulos se saben):
desde ahí la pierna que patea sale con 8 grados de error medio y su envión con 2; desde el otro lado la tapa el cuerpo (12 y 35), y desde
atrás se pierde (37). Con uno basta; pasar además uno de lado mejora la rodilla y los brazos, pero achica un poco el envión.

USO (una vez: pip install mediapipe; el modelo se baja solo la primera vez y queda al lado del video):
  python scripts/video_a_movimiento.py remate.mp4 --accion remate              → lo mide y lo escribe
  python scripts/video_a_movimiento.py remate.mp4 --accion remate --probar     → solo muestra los números
  python scripts/video_a_movimiento.py diagonal.mp4 lado.mp4 --accion remate   → promedia los dos
  python scripts/video_a_movimiento.py saque.mp4 --accion lateral --desde 1.2 --hasta 2.4 --golpe 1.9
Después: node scripts/juntar.js y el doctor (chequeo «movimientos»).

  --golpe   segundo exacto en que la pelota sale (sin esto lo busca: el momento en que el pie o la mano va más rápido)
  --desde / --hasta   el pedazo del video que sirve · --zurdo no hace falta: si pateas con la izquierda, lo da vuelta solo
"""
import argparse, json, math, os, re, sys, urllib.request

ACCIONES = {  # en qué momento del gesto (0 a 1) sale la pelota en el juego, y con qué se mide el golpe
    "patada": (0.55, "pie"), "remate": (0.52, "pie"), "control": (0.45, "pie"), "muslo": (0.40, "pie"), "pecho": (0.35, None), "cabeza": (0.50, None),
    "salto": (0.30, None), "dividida": (0.40, "pie"), "entrada": (0.35, "pie"), "atrapa": (0.35, "mano"), "lanza": (0.46, "mano"), "lateral": (0.60, "mano"),
}
MODELO = "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/latest/pose_landmarker_full.task"
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DESTINO = os.path.join(RAIZ, "js", "data-movimientos.js")
# puntos de MediaPipe que se usan (izquierda, derecha)
P = dict(nariz=0, oreja=(7, 8), hombro=(11, 12), codo=(13, 14), muneca=(15, 16), cadera=(23, 24), rodilla=(25, 26), tobillo=(27, 28), talon=(29, 30), punta=(31, 32))
# la pose parada del juego (medida en el modelo): el gesto se SUMA encima de ella, así que se le resta a lo medido
BASE = [0.0, -0.08, 0.0, 0.0, 0.1, 0.35, -0.25, 0.0, -0.35, 0.45, 0.25, 0.0, 0.39, -0.32, -0.79, 0.26, 0.32, -0.57]
LIMITES = dict(t=(-2.1, 1.3), k=(-0.45, 2.5), a=(-1.3, 1.3), p=(-0.6, 0.8), s=(-3.1, 1.3), aa=(-2.4, 2.4), e=(-2.6, 0.8), pitch=(-0.7, 0.9), twist=(-0.9, 0.9), nod=(-0.6, 0.6), lift=(0, 0.7))


def leer_video(ruta, modelo, desde, hasta):
    """cuadro por cuadro: 33 puntos en metros (x a la derecha, y arriba, z hacia la cámara) y los mismos en la imagen"""
    try:
        import cv2, numpy as np, mediapipe as mp
        from mediapipe.tasks.python import BaseOptions, vision
    except ImportError as e:
        sys.exit("Falta instalar: pip install mediapipe   (%s)" % e)
    if not os.path.exists(modelo):
        print("bajando el modelo que reconoce el cuerpo (9 MB, una sola vez)…")
        urllib.request.urlretrieve(MODELO, modelo)
    v = cv2.VideoCapture(ruta)
    if not v.isOpened():
        sys.exit("No pude abrir el video " + ruta)
    fps = v.get(cv2.CAP_PROP_FPS) or 30
    op = vision.PoseLandmarkerOptions(base_options=BaseOptions(model_asset_path=modelo), running_mode=vision.RunningMode.VIDEO, num_poses=1)
    T, M, I = [], [], []
    with vision.PoseLandmarker.create_from_options(op) as lector:
        n = 0
        while True:
            ok, img = v.read()
            if not ok:
                break
            t = n / fps
            n += 1
            if t < desde or (hasta and t > hasta):
                continue
            r = lector.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(img, cv2.COLOR_BGR2RGB)), int(t * 1000))
            if not r.pose_world_landmarks:
                continue
            h, w = img.shape[:2]
            T.append(t)
            M.append([[q.x, -q.y, -q.z] for q in r.pose_world_landmarks[0]])
            I.append([[q.x * w, q.y * h] for q in r.pose_landmarks[0]])
    if len(T) < 8:
        sys.exit("Vi un cuerpo en solo %d cuadros. ¿Se ve entero, con pies y con luz?" % len(T))
    return fps, np.array(T), suavizar(np.array(T), np.array(M), 0.022), suavizar(np.array(T), np.array(I), 0.022)


def suavizar(T, X, s):
    """promedio con campana (s = ancho en segundos): saca el temblor sin comerse el golpe"""
    import numpy as np
    W = np.exp(-0.5 * ((T[:, None] - T[None, :]) / s) ** 2)
    W /= W.sum(1, keepdims=True)
    return np.tensordot(W, X, 1)


def espejar(M):
    """da vuelta izquierda y derecha: el juego patea con la derecha"""
    N = M.copy()
    for par in P.values():
        if isinstance(par, tuple):
            N[:, par[0]], N[:, par[1]] = M[:, par[1]], M[:, par[0]]
    N[..., 0] *= -1
    return N


def vuelta(a):
    return (a + math.pi) % (2 * math.pi) - math.pi


def dos_giros(d, antes):
    """hueso que cuelga (0,-1,0): primero gira en X (adelante/atrás) y después en Z (abrir). Hay dos respuestas; se queda con la que sigue a la anterior"""
    x, y, z = d
    t = math.asin(max(-1, min(1, -z)))
    a = math.atan2(x, -y)
    op = [(t, a), (vuelta(math.pi - t), vuelta(a + math.pi))]
    ref = antes or (0, 0)
    return min(op, key=lambda q: abs(vuelta(q[0] - ref[0])) + abs(vuelta(q[1] - ref[1])) + (0 if antes else 0.3 * abs(q[1])))


def medir(M, I, T):
    """ángulos de cada cuadro con las mismas convenciones de js/modelo3d.js modelo3dGesto"""
    import numpy as np
    u = lambda v: v / (np.linalg.norm(v) + 1e-9)
    cen = lambda f, n: (M[f, P[n][0]] + M[f, P[n][1]]) / 2
    # hacia dónde mira: la cadera, promedio de todo el gesto (así se nota cuando la gira para pegarle)
    lado = u(np.mean([u((M[f, P["cadera"][0]] - M[f, P["cadera"][1]]) * [1, 0, 1]) for f in range(len(M))], 0))
    ejes = np.array([lado, [0, 1, 0], np.cross(lado, [0, 1, 0])])
    ang = lambda a, b: math.acos(max(-1, min(1, float(np.dot(u(a), u(b))))))
    suelo, alto = np.max([I[:, k, 1] for k in P["punta"] + P["talon"]]), None
    alto = np.percentile([max(I[f, k, 1] for k in P["punta"] + P["talon"]) - I[f, P["nariz"], 1] for f in range(len(M))], 90) / 1.62
    G, ant = [], {}
    for f in range(len(M)):
        d = lambda a, b: ejes @ u(M[f, b] - M[f, a])
        tor = ejes @ u(cen(f, "hombro") - cen(f, "cadera"))
        hom = ejes @ u(M[f, P["hombro"][0]] - M[f, P["hombro"][1]])
        g = dict(pitch=math.atan2(tor[2], tor[1]), twist=math.atan2(-hom[2], hom[0]))
        cab = ejes @ u(M[f, P["nariz"]] - cen(f, "oreja"))
        g["nod"] = (math.atan2(-cab[1], cab[2]) - 0.15 - 0.5 * g["pitch"]) * 0.6
        g["lift"] = max(0.0, (suelo - max(I[f, k, 1] for k in P["punta"] + P["talon"])) / alto)
        g["lift"] = g["lift"] if g["lift"] > 0.06 else 0.0
        for k, i in ((0, 1), (1, 0)):  # 0 = derecha
            mu, pi = d(P["cadera"][i], P["rodilla"][i]), d(P["rodilla"][i], P["tobillo"][i])
            ant["L%d" % k] = t, a = dos_giros(mu, ant.get("L%d" % k))
            g["L%d" % k] = dict(t=t, a=a, k=ang(mu, pi), p=(ang(-pi, d(P["talon"][i], P["punta"][i])) - 1.75) * 0.6)
            br, an = d(P["hombro"][i], P["codo"][i]), d(P["codo"][i], P["muneca"][i])
            ant["A%d" % k] = s, a = dos_giros(br, ant.get("A%d" % k))
            g["A%d" % k] = dict(s=s - g["pitch"], a=a, e=-ang(br, an))
        G.append(g)
    return G


def plano(g):
    r = [g["pitch"], g["twist"], g["nod"], g["lift"]]
    for k in ("L0", "L1"):
        r += [g[k][c] for c in "tkap"]
    for k in ("A0", "A1"):
        r += [g[k][c] for c in "sae"]
    return r


def armar(r):
    lim = lambda n, v: round(max(LIMITES[n][0], min(LIMITES[n][1], v)), 2)
    o = {n: lim(n, r[i]) for i, n in enumerate(("pitch", "twist", "nod", "lift"))}
    for j, k in enumerate(("L0", "L1")):
        o[k] = {c: lim(c, r[4 + j * 4 + i]) for i, c in enumerate("tkap")}
    for j, k in enumerate(("A0", "A1")):
        o[k] = {c: lim("aa" if c == "a" else c, r[12 + j * 3 + i]) for i, c in enumerate("sae")}
    return o


def claves(U, R, tope=0.09, maximo=10):
    """pocas poses clave que dibujan lo mismo (el juego mezcla suave entre una y otra)"""
    import numpy as np
    U, R = np.array(U), np.array(R)
    peso = np.array([1, 1, 0.5, 2] + [1, 1, 1, 0.3] * 2 + [0.7, 0.7, 0.5] * 2)
    K = [0, len(U) - 1]
    while True:
        K.sort()
        E = np.zeros(len(U))
        for a, b in zip(K, K[1:]):
            w = (U[a:b + 1] - U[a]) / max(1e-6, U[b] - U[a])
            w = w * w * (3 - 2 * w)
            E[a:b + 1] = np.max(np.abs(R[a] + (R[b] - R[a]) * w[:, None] - R[a:b + 1]) * peso, 1)
        f = int(E.argmax())
        if E[f] < tope or len(K) >= maximo or f in K:
            return K, float(E.max())
        K.append(f)


def escribir(accion, dato):
    s = open(DESTINO, encoding="utf8").read()
    m = re.search(r"(const MOVIMIENTOS=)(\{.*?\})(;\n/\* FIN \*/)", s, re.S)
    if not m:
        sys.exit("No encuentro MOVIMIENTOS en " + DESTINO)
    d = json.loads(m.group(2))
    d[accion] = dato
    cuerpo = "{\n" + ",\n".join(" %s:%s" % (json.dumps(k), json.dumps(v, ensure_ascii=False, separators=(",", ":"))) for k, v in d.items()) + "\n}"
    open(DESTINO, "w", encoding="utf8").write(s[:m.start(2)] + cuerpo + s[m.end(2):])


def medir_video(ruta, o):
    """un video → ángulos a lo largo del gesto (u de 0 a 1, con el golpe donde lo espera el juego)"""
    import numpy as np
    fps, T, M, I = leer_video(ruta, o.modelo or os.path.join(os.path.dirname(os.path.abspath(ruta)), "pose_landmarker_full.task"), o.desde, o.hasta)
    ug, con = ACCIONES[o.accion]
    # velocidad HACIA ADELANTE (el envión para atrás también es rápido y no es el golpe)
    lado = np.mean((M[:, P["cadera"][0]] - M[:, P["cadera"][1]]) * [1, 0, 1], 0)
    frente = np.cross(lado / (np.linalg.norm(lado) + 1e-9), [0, 1, 0])
    vel = lambda k: np.gradient(M[:, k], T, axis=0) @ frente
    gol, volteado = o.golpe, False
    if con:
        i, d = (P["punta"] if con == "pie" else P["muneca"])
        gana = i if vel(i).max() > vel(d).max() else d
        if gol is None:
            gol = float(T[vel(gana).argmax()])
        if gana == i:
            M, volteado = espejar(M), True
    elif gol is None:
        gol = float(T[0] + (T[-1] - T[0]) * ug)
    a, b = (o.desde or max(T[0], gol - o.antes)) if con else T[0], (o.hasta or min(T[-1], gol + o.despues)) if con else T[-1]
    s = (T >= a - 1e-6) & (T <= b + 1e-6)
    T, M, I = T[s], M[s], I[s]
    U = [ug * (t - T[0]) / max(1e-6, gol - T[0]) if t <= gol else ug + (1 - ug) * (t - gol) / max(1e-6, T[-1] - gol) for t in T]
    return U, [plano(g) for g in medir(M, I, T)], T, gol, fps, volteado


def main():
    import numpy as np
    A = argparse.ArgumentParser(description="De un video a un gesto del jugador 3D")
    A.add_argument("video", nargs="+", help="uno o varios videos del MISMO gesto (se promedian)"); A.add_argument("--accion", required=True, choices=sorted(ACCIONES))
    A.add_argument("--desde", type=float, default=0); A.add_argument("--hasta", type=float, default=0); A.add_argument("--golpe", type=float)
    A.add_argument("--antes", type=float, default=0.38, help="segundos antes del golpe"); A.add_argument("--despues", type=float, default=0.34)
    A.add_argument("--modelo", default=""); A.add_argument("--probar", action="store_true"); A.add_argument("--crudo", default="", help="deja los ángulos de cada cuadro en este .json")
    o = A.parse_args()
    L = [medir_video(v, o) for v in o.video]
    U, R, T, gol, fps, volteado = L[0]
    if len(L) > 1:  # varios videos del mismo gesto: se promedian en el mismo momento del gesto (lo que uno tapa, el otro lo ve)
        X = np.linspace(0, 1, 61)
        Q = [np.array([np.interp(X, u, np.unwrap(np.array(r)[:, k])) for k in range(18)]).T for u, r, *_ in L]
        R, U = [list(x) for x in np.mean(Q, 0)], list(X)
    R = [[a - b for a, b in zip(r, BASE)] for r in R]
    K, err = claves(U, R)
    dato = {"dur": round(float(T[-1] - T[0]), 2), "claves": [[round(float(U[k]), 3), armar(R[k])] for k in K]}
    print("%s: %d cuadros a %.0f por segundo · golpe en %.2f s%s · %d poses clave · error máximo %.0f°" % (o.accion, len(T), fps, gol, " · pateas con la izquierda, lo di vuelta" if volteado else "", len(K), math.degrees(err)))
    if o.crudo:
        json.dump(dict(g=gol, t=[float(x) for x in T], volteado=volteado, u=[float(x) for x in U], r=[[float(x) for x in r] for r in R]), open(o.crudo, "w"))
    if o.probar:
        print(json.dumps(dato, ensure_ascii=False)); return
    escribir(o.accion, dato)
    print("Escrito en js/data-movimientos.js. Ahora: node scripts/juntar.js y bash test/doctor.sh")


if __name__ == "__main__":
    main()
