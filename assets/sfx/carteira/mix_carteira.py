#!/usr/bin/env python3
"""Mix de "Davi Tira a Carteira" (horizontal, ~313 s, 48 kHz estereo, -14 LUFS, TP <= -1 dBTP).
Mesmo motor do mix_nsinsp.py. Zero creditos: trilhas e SFX da biblioteca (ep01..ep07, nortesul).
"""
import json, math, os, re, shutil, subprocess, sys, tempfile

ROOT = '/home/user/V-deos-de-Ia'
SFX = ROOT + '/assets/sfx'
HERE = SFX + '/carteira'
VOICE = ROOT + '/video-engine/public/carteira/narracao.mp3'
OUT = sys.argv[1] if len(sys.argv) > 1 else ROOT + '/video-engine/public/carteira/mix.wav'
COPY = ROOT + '/video-engine/out/carteira/mix.wav'
TIMING = json.load(open(ROOT + '/video-engine/src/carteira/timing.json'))
DUR = round(TIMING['duration'] + 2.2, 3)
TARGET_LUFS = -14.0
TP_MAX = -1.0
VOICE_LUFS = -15.0
MUSIC_BASE = -23.0
HARD_CUT = DUR
SYNTH = {}

_W = {l['id']: l['words'] for l in TIMING['lines']}
_L = {l['id']: l for l in TIMING['lines']}
def norm(w):
    return re.sub(r'[.,?!:;]', '', w.lower())
def W(lid, pre, nth=0):
    ex = pre.startswith('=')
    p = pre.lstrip('=')
    c = 0
    for w in _W[lid]:
        x = norm(w['w'])
        if (x == p if ex else x.startswith(p)):
            if c == nth:
                return round(w['start'], 3)
            c += 1
    raise KeyError((lid, pre, nth))
def S(lid):
    return round(_L[lid]['start'], 3)

# trilhas emendadas (biblioteca): ep02qi (abertura/lei), ep01 (placas), nortesul (infracoes/defensiva), ep02qi (simulado/final)
MUSIC_SEGS = [
    ('musica-bed-ep02qi', 0.0, 81.5, 0.0, 0.3, 1.5, 0),
    ('musica-bed-ep01', 0.0, 101.5, 80.5, 1.0, 1.5, 0),
    ('musica-bed-nortesul', 10.0, 10.0 + DUR - 181.0, 181.0, 1.0, 2.0, 0),
]
MUSIC_AUTO = [(0.0, 0), (DUR - 2.5, 0), (DUR - 2.2, 3), (DUR, 3)]

ANCHOR = {'carimbo': 0.33, 'hit-final': 0.92, 'whoosh-corte-a': 0.06, 'whoosh-corte-b': 0.06, 'estalo-trovao': 0.05,
          'swish-suave': 0.24, 'risadas-turma': 0.09, 'tensao-hit': 0.05, 'trombone-triste': 0.0, 'ns-whoosh': 0.28,
          'ns-shimmer': 0.13, 'record-scratch': 0.05, 'synth-kaching': 0.07}

CUT_TIMES = sorted(set([S(k) for k in _L]))[1:]
CUT_STEMS = ['whoosh-corte-a', 'swish-suave', 'whoosh-corte-b', 'ns-whoosh']
def cut_events():
    ev = []
    for i, t in enumerate(CUT_TIMES):
        ev.append((t, CUT_STEMS[i % 4], -36 - (i % 3), dict(rate=[1.0, 0.86, 1.12, 0.93][i % 4], pan=[-0.3, 0.3, 0.0][i % 3], hp=200)))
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
 # abertura
 (W('b0a', 'moleza'), 'synth-ding', -28, dict(rate=1.2)),
 (W('b0b', 'esse'), 'record-scratch', -24, {}),
 (W('b0b', 'viu'), 'trombone-triste', -30, {}),
 *[(W('b0c', w), 'ns-pop', -28, dict(rate=r)) for w, r in (('lei', 1.0), ('permissão', 1.05), ('pontos', 1.1), ('placas', 1.15), ('preferências', 1.2), ('infrações', 1.25), ('direção', 1.3), ('simulado', 1.4))],
 # lei
 *[(W('b1a', w), 'synth-ding', -29, dict(rate=r)) for w, r in (('imputável', 1.0), ('ler', 1.12), ('identidade', 1.25))],
 *[(W('b1b', w), 'carimbo', -28, {}) for w in ('aptidão', 'avaliação', 'legislação', 'prática')],
 (W('b1b', 'psicológica') + 0.4, 'boing-comico', -27, {}),
 (W('b1b', 'as'), 'ns-alerta', -29, {}),
 (W('b1c', '=a'), 'ns-pop', -26, {}),
 (W('b1c', '=b'), 'ns-pop', -26, dict(rate=1.2)),
 (S('b1d'), 'estrelinhas-tilintando', -27, dict(dur=1.6, fo=0.5)),
 # permissao
 (W('b2a', 'permissão'), 'ns-chime', -26, {}),
 *[(W('b2b', w), 'catraca-clank', -26, {}) for w in ('grave', 'gravíssima', 'reincidente')],
 (W('b2c', 'média'), 'carimbo', -25, {}),
 (W('b2c', 'média', 1), 'carimbo', -25, {}),
 (W('b2c', 'reincidente'), 'synth-flatline', -26, {}),
 (W('b2c', 'reincidente') + 0.3, 'trombone-triste', -26, {}),
 # pontos
 *[(W('b3a', w), 'hud-blip', -27, dict(rate=r)) for w, r in (('leve', 1.0), ('média', 1.1), ('grave', 1.2), ('gravíssima', 1.35))],
 *[(W('b3b', w), 'ns-plink', -27, dict(rate=r)) for w, r in (('vinte', 1.0), ('trinta', 1.15), ('quarenta', 1.3))],
 (W('b3c', 'videogame'), 'synth-kaching', -27, {}),
 (W('b3c', 'não'), 'carta-tapa', -24, {}),
 # hierarquia
 (S('b4a'), 'synth-sirene', -28, dict(fo=0.3)),
 (W('b4a', 'parar'), 'synth-alarme-bip', -27, {}),
 (W('b4a', 'parar') + 0.15, 'synth-derrapa', -26, {}),
 (W('b4b', 'agente'), 'ns-chime', -27, {}),
 # regulamentacao
 (S('b5a'), 'tensao-hit', -28, dict(dur=1.2, fo=0.4)),
 (W('b5b', 'totalmente'), 'synth-derrapa', -27, {}),
 (W('b5b', 'vazia'), 'synth-grilo', -25, {}),
 (W('b5c', 'desembarque'), 'porta-trem-fecha', -32, {}),
 (W('b5c', '=r', 1) + 0.8, 'synth-biip-erro', -26, {}),
 (W('b5c', 'nem') - 0.2, 'faceplant-plaft', -27, dict(rate=1.4)),
 (W('b5d', 'proíbe'), 'synth-biip-erro', -29, {}),
 (W('b5d', 'nem'), 'record-scratch', -28, {}),
 # advertencia
 (S('b6a'), 'ns-shimmer', -26, {}),
 (W('b6b', 'cima'), 'boing-comico', -24, {}),
 (W('b6c', '=a'), 'chuva-telhado', -32, dict(dur=3.0, fi=0.3, fo=0.8)),
 (W('b6c', '=a', 1) + 0.5, 'synth-ting', -27, {}),
 (W('b6c', 'na'), 'chuva-telhado', -33, dict(dur=6.0, fi=0.4, fo=1.2)),
 (W('b6d', '=a', 2) + 0.4, 'swish-suave', -30, {}),
 # preferencia e pedestre
 (W('b7a', 'direita'), 'synth-ding', -27, {}),
 (S('b7b') + 1.5, 'ns-passaro', -31, {}),
 (W('b7b', 'gravíssima'), 'carimbo', -24, {}),
 # infracoes
 *[(W('b8a', w), 'hud-blip', -28, dict(rate=r)) for w, r in (('oitenta', 1.0), ('sessenta', 1.1), ('quarenta', 1.2), ('trinta', 1.3), ('dupla', 1.0), ('simples', 1.1))],
 (S('b8b') + 0.2, 'synth-celular-vibra', -27, {}),
 (W('b8b', 'segurando') + 0.2, 'synth-fiuu', -26, {}),
 (W('b8b', 'gravíssima'), 'carimbo', -24, {}),
 (W('b8c', 'gravíssima'), 'tensao-hit', -27, {}),
 (W('b8c', 'bebeu'), 'synth-ding', -27, {}),
 (W('b8d', 'obrigatório'), 'synth-clink', -24, {}),
 (W('b8e', 'viseira') + 0.2, 'catraca-clank', -26, {}),
 (W('b8e', 'farol'), 'synth-zing', -28, {}),
 # defensiva e socorros
 *[(W('b9a', w), 'ns-plink', -28, dict(rate=r)) for w, r in (('conhecimento', 1.0), ('atenção', 1.1), ('previsão', 1.2), ('decisão', 1.3), ('habilidade', 1.4))],
 (W('b9b', 'dois'), 'synth-tique', -29, {}),
 (W('b9b', 'dois') + 1.0, 'synth-tique', -29, {}),
 (W('b9c', 'sinalize'), 'ns-alerta-2tons', -29, {}),
 (W('b9c', 'ligue'), 'tablet-beep', -27, {}),
 (W('b9c', 'capacete'), 'carimbo', -24, {}),
 # simulado
 (S('q0'), 'ns-sweep-sobe', -25, {}),
 (W('q1', 'agente', 1), 'synth-kaching', -26, {}),
 (W('q2', 'não'), 'synth-kaching', -26, {}),
 (W('q3', 'trinta'), 'synth-kaching', -26, {}),
 (W('q4', 'deixa', 1), 'synth-kaching', -26, {}),
 (W('q5', 'de', 1), 'synth-kaching', -26, {}),
 # final
 (W('b11', 'salva'), 'ns-assinatura', -25, {}),
 (W('b11', 'salva') + 0.2, 'estrelinhas-tilintando', -28, dict(dur=1.8, fo=0.6)),
]


def stem_path(n):
    for d in (HERE, SFX + '/nsinsp', SFX + '/ep07', SFX + '/ep06', SFX + '/ep05', SFX + '/ep04', SFX + '/ep03', SFX + '/ep02qi', SFX + '/ep01', SFX + '/nortesul', SFX):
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
    tmp = tempfile.mkdtemp(prefix='mix_carteira_')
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
