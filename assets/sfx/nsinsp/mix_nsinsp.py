#!/usr/bin/env python3
"""Mix do institucional NORTESUL "A cidade escondida" (110,6 s, 48 kHz estereo, -14 LUFS, TP <= -1 dBTP).

Mesmo motor do mix_ep07.py. Zero creditos: trilha = musica-bed-nortesul (sintetizada, do video da Crise Hidrica),
SFX = biblioteca (raiz/ep01..ep07/nortesul). Instantes vem do timing.json da narracao aprovada (1:47).
"""
import json, math, os, re, shutil, subprocess, sys, tempfile

ROOT = '/home/user/V-deos-de-Ia'
SFX = ROOT + '/assets/sfx'
HERE = SFX + '/nsinsp'
VOICE = ROOT + '/video-engine/public/nsinsp/narracao.mp3'
OUT = sys.argv[1] if len(sys.argv) > 1 else ROOT + '/video-engine/public/nsinsp/mix.wav'
COPY = ROOT + '/video-engine/out/nsinsp/mix.wav'
TIMING = json.load(open(ROOT + '/video-engine/src/nsinsp/timing.json'))
DUR = 110.6
TARGET_LUFS = -14.0
TP_MAX = -1.0
VOICE_LUFS = -15.0
MUSIC_BASE = -22.0
HARD_CUT = DUR
SYNTH = {}

_W = {l['id']: l['words'] for l in TIMING['lines']}
def W(lid, n):
    return round(_W[lid][n]['start'], 3)

END = 107.0
MUSIC_SEGS = [
    ('musica-bed-nortesul', 50.0, 50.0 + DUR, 0.0, 0.8, 2.5, 0),
]
MUSIC_AUTO = [
    (0.0, 0), (W('L3', 0), 0), (W('L3', 0) + 0.3, -5), (W('L4', 0), -5), (W('L4', 0) + 0.4, 0),
    (W('L13', 0), 0), (W('L13', 11), 3), (END, 4), (DUR, 4),
]

ANCHOR = {'carimbo': 0.33, 'hit-final': 0.92, 'whoosh-corte-a': 0.06, 'whoosh-corte-b': 0.06,
          'estalo-trovao': 0.05, 'swish-suave': 0.24, 'tensao-hit': 0.05, 'ns-whoosh': 0.28,
          'ns-shimmer': 0.13, 'muro-crunch': 0.12, 'splash-duplo': 0.14, 'vento-queda': 1.39,
          'ns-vento': 0.54, 'synth-kaching': 0.07}

CUT_WORDS = [('L1',11),('L1',25),('L2',0),('L2',5),('L2',17),('L3',0),('L3',15),('L4',0),('L4',6),('L4',12),
             ('L4',17),('L4',23),('L5',0),('L5',5),('L5',8),('L5',14),('L6',0),('L6',5),('L6',12),('L7',0),
             ('L7',6),('L7',15),('L8',0),('L8',5),('L8',12),('L8',17),('L9',0),('L9',8),('L10',0),('L10',12),
             ('L10',22),('L11',0),('L11',11),('L12',0),('L12',4),('L12',10),('L13',0),('L13',11),('L14',0)]
CUTS = [W(l, n) for l, n in CUT_WORDS]
CUT_SKIP = {W('L3',0), W('L4',0), W('L13',11)}
CUT_STEMS = ['whoosh-corte-a', 'swish-suave', 'whoosh-corte-b', 'ns-whoosh']
CUT_RATE = [1.0, 0.86, 1.12, 0.93, 1.2, 0.8, 1.06]
CUT_LVL = [-35, -33, -36, -34, -37]
CUT_PAN = [-0.35, 0.3, 0.0, 0.4, -0.2]


def cut_events():
    ev = []
    for i, t in enumerate(CUTS):
        if t in CUT_SKIP:
            continue
        ev.append((t, CUT_STEMS[i % 4], CUT_LVL[i % 5], dict(rate=CUT_RATE[i % 7], pan=CUT_PAN[i % 5], hp=200)))
    return ev


def seq(t0, step, n, stem, lvl, rates=None, **o):
    out = []
    for i in range(n):
        d = dict(o)
        if rates:
            d['rate'] = rates[i % len(rates)]
        out.append((round(t0 + i * step, 3), stem, lvl, d))
    return out


EV = [
 # cidade escondida
 (0.0, 'ns-cidade', -34, dict(dur=3.0, fi=0.3, fo=0.8)),
 (W('L1',4), 'ns-scan', -27, {}),
 (W('L1',16), 'muro-crunch', -27, dict(rate=1.3)),
 (W('L1',17), 'riacho-agua-corrente', -32, dict(dur=2.6, fi=0.2, fo=0.6, lp=1500)),
 (W('L1',25), 'synth-biip-erro', -29, {}),
 # Davi + selo
 (W('L2',12), 'ns-shimmer', -24, {}),
 (W('L2',12), 'ns-pop', -26, {}),
 (W('L2',17), 'ns-sweep-sobe', -28, {}),
 (W('L2',18), 'synth-ding', -28, {}),
 (W('L2',20), 'synth-ding', -28, dict(rate=1.2)),
 # antigamente
 (W('L3',0), 'tensao-hit', -26, dict(dur=1.4, fo=0.4)),
 *seq(W('L3',9), 0.45, 6, 'passos-sapato', -32, rates=[0.7, 0.75]),
 (W('L3',17), 'ns-alerta', -28, {}),
 (W('L3',19), 'vapor-chiado', -30, dict(rate=0.6, dur=1.6, fo=0.5)),
 (W('L3',21), 'carimbo', -23, {}),
 # periscopio
 (W('L4',0), 'ns-chime', -25, {}),
 (W('L4',2), 'synth-powerdown', -34, dict(rate=1.4)),
 (W('L4',7), 'ns-blip', -27, {}),
 (W('L4',14), 'ns-blip-2', -27, {}),
 (W('L4',18), 'scan-eletronico', -30, dict(dur=0.8, fo=0.3)),
 (W('L4',20), 'synth-ting', -27, {}),
 (W('L4',27), 'synth-ding', -27, {}),
 # robo
 (W('L5',0), 'synth-escudo-hum', -32, dict(fo=0.5)),
 (W('L5',5), 'ns-monitor', -30, dict(dur=1.0)),
 (W('L5',8), 'tablet-beep', -30, {}),
 *[(W('L5',n), 'hud-blip', -27, dict(rate=r)) for n, r in ((19, 1.0), (21, 1.12), (24, 1.25))],
 # defeitos
 *[(W('L6',n), 'ns-plink', -27, dict(rate=r)) for n, r in ((0, 1.0), (1, 1.12), (2, 1.25), (4, 1.33))],
 (W('L6',8), 'ns-papel', -30, {}),
 (W('L6',14), 'tablet-beep', -29, {}),
 # vala x sem vala
 (W('L7',5), 'tensao-hit', -30, dict(dur=1.0, fo=0.3)),
 (W('L7',9), 'muro-crunch', -26, {}),
 (W('L7',15), 'synth-ding', -27, {}),
 # CIPP
 (W('L8',1), 'swish-suave', -30, {}),
 (W('L8',6), 'ns-ar-chiado', -27, {}),
 (W('L8',6), 'synth-afinador-sobe', -30, {}),
 (W('L8',15), 'ns-calor', -30, dict(dur=1.0, fo=0.4)),
 (W('L8',17), 'synth-kaching', -29, {}),
 # caminhao
 (W('L9',0), 'carro-interior-noite', -34, dict(dur=1.8, fi=0.3, fo=0.6)),
 (W('L9',10), 'synth-tung', -29, {}),
 (W('L10',1), 'ns-ar-chiado', -24, dict(rate=0.8)),
 (W('L10',1), 'torneira-pia', -30, dict(dur=2.0, fi=0.1, fo=0.5)),
 (W('L10',5), 'lama-schlorp', -24, {}),
 (W('L10',17), 'synth-vwomp', -26, {}),
 (W('L10',18), 'ns-vento', -26, dict(rate=0.7)),
 (W('L10',23), 'record-scratch', -32, dict(rate=1.2)),
 (W('L10',25), 'record-scratch', -32, dict(rate=1.35)),
 (W('L10',28), 'synth-ding', -27, {}),
 # meio ambiente
 *[(W('L11',n), 'ns-pop', -27, dict(rate=r)) for n, r in ((4, 1.0), (6, 1.12), (9, 1.25), (13, 1.33))],
 (W('L11',11), 'ns-passaro', -30, {}),
 # seguranca
 *[(W('L12',n), 'synth-ding', -29, dict(rate=r)) for n, r in ((2, 1.0), (6, 1.1), (8, 1.2), (12, 1.3))],
 # fechamento
 (W('L13',11), 'ns-shimmer', -22, {}),
 (W('L13',11) + 0.1, 'ns-assinatura', -24, {}),
 (W('L14',0), 'ns-chime', -27, {}),
]


def stem_path(n):
    for d in (HERE, SFX + '/ep07', SFX + '/ep06', SFX + '/ep05', SFX + '/ep04', SFX + '/ep03', SFX + '/ep02qi', SFX + '/ep01', SFX + '/nortesul', SFX):
        p = f'{d}/{n}.mp3'
        if os.path.exists(p):
            return p
        p = f'{d}/{n}.wav'
        if os.path.exists(p):
            return p
    raise FileNotFoundError(n)


def make_synth():
    for n, spec in SYNTH.items():
        p = f'{HERE}/{n}.mp3'
        if os.path.exists(p):
            continue
        if spec[0].startswith('lavfi:'):
            src, d, flt = spec[0][6:], spec[1], spec[2]
            run(['ffmpeg', '-y', '-v', 'error', '-f', 'lavfi', '-i', f'{src}:d={d}', '-af', flt,
                 '-ac', '2', '-c:a', 'libmp3lame', '-b:a', '128k', p])
        else:
            expr, d = spec
            run(['ffmpeg', '-y', '-v', 'error', '-f', 'lavfi', '-i',
                 f"aevalsrc='{expr}':s=48000:d={d}", '-ac', '2', '-c:a', 'libmp3lame', '-b:a', '128k', p])


def dur_of(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                 '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)


def measure(p):
    r = subprocess.run(['ffmpeg', '-nostats', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    s = r[r.rfind('Summary:'):]
    I = float(re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1))
    TP = float(re.search(r'Peak:\s+(-?[\d.inf]+) dBFS', s).group(1))
    LRA = float(re.search(r'LRA:\s+(-?[\d.]+) LU', s).group(1))
    return I, TP, LRA


_LUFS = {}
def stem_lufs(n):
    """LUFS integrado do stem (stems curtos: repete o arquivo p/ o medidor funcionar)"""
    if n not in _LUFS:
        p = stem_path(n)
        d = dur_of(p)
        if d < 0.5:
            loops = max(9, math.ceil(3.0 / d))
            r = subprocess.run(['ffmpeg', '-nostats', '-stream_loop', str(loops), '-i', p, '-af', 'ebur128',
                                '-f', 'null', '-'], capture_output=True, text=True).stderr
            s = r[r.rfind('Summary:'):]
            _LUFS[n] = float(re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1))
        else:
            _LUFS[n] = measure(p)[0]
    return _LUFS[n]


def auto_expr(pts):
    e = f'{pts[-1][1]}'
    for (t0, d0), (t1, d1) in reversed(list(zip(pts[:-1], pts[1:]))):
        if t1 <= t0:
            continue
        e = f'if(lt(t,{t1}),{d0}+({d1}-({d0}))*(t-{t0})/{t1 - t0:.4f},{e})'
    return f"pow(10,({e})/20)"


def run(args):
    subprocess.run(args, check=True)


def main():
    make_synth()
    tmp = tempfile.mkdtemp(prefix='mix_nsinsp_')
    events = sorted(EV + cut_events(), key=lambda e: e[0])

    # ---- 1) voz processada
    vraw = f'{tmp}/voice_raw.wav'
    run(['ffmpeg', '-y', '-v', 'error', '-i', VOICE, '-af',
         'aresample=48000,highpass=f=70,acompressor=threshold=-24dB:ratio=3:attack=5:release=90:makeup=2',
         '-ac', '2', '-c:a', 'pcm_f32le', vraw])
    vI, _, _ = measure(vraw)
    vgain = VOICE_LUFS - vI
    voice = f'{tmp}/voice.wav'
    run(['ffmpeg', '-y', '-v', 'error', '-i', vraw, '-af', f'volume={vgain:.2f}dB,apad,atrim=0:{DUR}',
         '-c:a', 'pcm_f32le', voice])
    print(f'voz: {vI:.1f} LUFS -> {VOICE_LUFS} (ganho {vgain:+.1f} dB)')

    # ---- 2) pre-mix
    inputs, idx = [], {}
    def inp(path):
        if path not in idx:
            idx[path] = len(inputs)
            inputs.append(path)
        return idx[path]
    iv = inp(voice)
    ims = {st: inp(stem_path(st)) for st in {s[0] for s in MUSIC_SEGS}}
    uses, plan = {}, []
    for t, n, tg, o in events:
        p = stem_path(n)
        need = o.get('ss', 0) + o.get('dur', 0)
        assert need <= dur_of(p) + 0.01, (t, n, o)   # sem loop infinito (travava o grafo)
        k = inp(p)
        uses.setdefault(k, []).append(len(plan))
        plan.append((k, t, n, tg, o))

    fc = []
    for k, lst in uses.items():
        outs = ''.join(f'[s{j}]' for j in lst)
        fc.append(f'[{k}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,asplit={len(lst)}{outs}')
    sfx_labels = []
    for j, (k, t, n, tg, o) in enumerate(plan):
        rate = o.get('rate', 1.0)
        f = []
        if o.get('rev'):
            f.append('areverse')
        if rate != 1.0:
            f.append(f'asetrate={48000 * rate:.0f},aresample=48000')
        ss = o.get('ss', 0)
        if 'dur' in o or ss:
            f.append(f'atrim=start={ss / rate:.3f}' + (f':end={(ss / rate) + o["dur"]:.3f}' if 'dur' in o else ''))
            f.append('asetpts=N/SR/TB')
        if o.get('hp'): f.append(f'highpass=f={o["hp"]}')
        if o.get('lp'): f.append(f'lowpass=f={o["lp"]}')
        f.append(f'volume={tg - stem_lufs(n):.2f}dB')
        if o.get('fi'): f.append(f'afade=t=in:d={o["fi"]}')
        if o.get('fo'):
            d = o.get('dur')
            if d is None:
                d = dur_of(stem_path(n)) / rate - ss / rate
            f.append(f'afade=t=out:st={max(0, d - o["fo"]):.3f}:d={o["fo"]}')
        if o.get('pan'):
            pn = o['pan']
            f.append(f'pan=stereo|c0={min(1, 1 - pn):.2f}*c0|c1={min(1, 1 + pn):.2f}*c1')
        anchor = o.get('anchor', max(ANCHOR.get(n, 0.0), ss)) - ss   # sem anchor: o ponto 'ss' cai em t
        start = t - anchor / rate
        if start < 0:
            f.append(f'atrim=start={-start:.3f},asetpts=N/SR/TB')
            start = 0
        ms = int(round(start * 1000))
        f.append(f'adelay={ms}|{ms}')
        fc.append(f'[s{j}]' + ','.join(f) + f'[e{j}]')
        sfx_labels.append(f'[e{j}]')
    # base silenciosa do tamanho exato: sem ela, quando o ultimo SFX acaba antes de DUR,
    # amix->apad entra em loop e o ffmpeg trava
    fc.append(f'anullsrc=r=48000:cl=stereo,atrim=0:{DUR}[sil]')
    sfx_labels.append('[sil]')
    fc.append(''.join(sfx_labels) + f'amix=inputs={len(sfx_labels)}:normalize=0:duration=longest,apad,atrim=0:{DUR}[sfx]')
    # trilha em trechos emendados (cada trecho pode vir de uma trilha diferente da biblioteca)
    for i, (st, a, b, pos, fi, fo, db) in enumerate(MUSIC_SEGS):
        f = [f'atrim=start={a}:end={b}', 'asetpts=N/SR/TB', f'volume={MUSIC_BASE + db - stem_lufs(st):.2f}dB']
        if fi: f.append(f'afade=t=in:d={fi}')
        if fo: f.append(f'afade=t=out:st={b - a - fo:.3f}:d={fo}')
        ms = int(round(pos * 1000))
        f.append(f'adelay={ms}|{ms}')
        fc.append(f'[{ims[st]}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,' + ','.join(f) + f'[mm{i}]')
    nseg = len(MUSIC_SEGS)
    fc.append(f'anullsrc=r=48000:cl=stereo,atrim=0:{DUR}[msil]')
    fc.append(''.join(f'[mm{i}]' for i in range(nseg)) + f'[msil]amix=inputs={nseg + 1}:normalize=0:duration=longest,'
              f'volume=\'{auto_expr(MUSIC_AUTO)}\':eval=frame,apad,atrim=0:{DUR}[mus]')
    fc.append(f'[{iv}:a]asplit=3[v][k1][k2]')
    fc.append('[mus][k1]sidechaincompress=threshold=0.04:ratio=3:attack=15:release=350:knee=4[mduck]')
    fc.append('[sfx][k2]sidechaincompress=threshold=0.05:ratio=2:attack=5:release=250:knee=4[sduck]')
    fc.append('[v][mduck][sduck]amix=inputs=3:normalize=0:duration=first[pre]')
    solo = os.environ.get('MIX_SOLO')  # debug: 'v', 'mduck' ou 'sduck'
    if solo:
        fc[-1] = ';'.join([f'[{b}]anullsink' for b in ['v', 'mduck', 'sduck'] if b != solo] + [f'[{solo}]anull[pre]'])
    pre = f'{tmp}/pre.wav'
    args = ['ffmpeg', '-y', '-v', 'error']
    for path in inputs:
        args += ['-i', path]
    script = f'{tmp}/graph.txt'
    open(script, 'w').write(';\n'.join(fc))
    args += ['-filter_complex_script', script, '-map', '[pre]', '-t', str(DUR), '-c:a', 'pcm_f32le', pre]
    run(args)
    pI, pTP, _ = measure(pre)
    if solo:
        shutil.copy(pre, OUT); print('solo', solo, pI, pTP); return
    print(f'pre-mix: {pI:.1f} LUFS, TP {pTP:.1f}; {len(plan)} eventos SFX')

    # ---- 3) master
    gain = TARGET_LUFS - pI + 0.2
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    for it in range(4):
        run(['ffmpeg', '-y', '-v', 'error', '-i', pre, '-af',
             f'volume={gain:.2f}dB,aresample=192000,'
             f'alimiter=limit={10 ** ((TP_MAX - 0.4) / 20):.4f}:attack=1:release=80:level=disabled,'
             f'aresample=48000,afade=t=out:st={HARD_CUT - 0.03}:d=0.03,apad,atrim=0:{DUR}',
             '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', OUT])
        I, TP, LRA = measure(OUT)
        print(f'master it{it}: ganho {gain:+.2f} dB -> {I:.1f} LUFS, TP {TP:.1f} dBTP, LRA {LRA}')
        if abs(I - TARGET_LUFS) <= 0.3 and TP <= TP_MAX:
            break
        gain += TARGET_LUFS - I
    if os.path.abspath(OUT) != COPY:
        os.makedirs(os.path.dirname(COPY), exist_ok=True)
        shutil.copy(OUT, COPY)
    print('ok:', OUT, 'dur', dur_of(OUT))
    shutil.rmtree(tmp)


if __name__ == '__main__':
    main()
