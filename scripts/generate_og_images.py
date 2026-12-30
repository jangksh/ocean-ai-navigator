#!/usr/bin/env python3
"""유형별 1200x630 공유 이미지를 만든다 (og/types/<코드>.png, .en.png, .es.png).

3D 로고(mark.js)를 브라우저로 그려 찍는다. 저장소 루트에서 실행:
  pip install playwright pillow && playwright install chromium
  python3 scripts/generate_og_images.py
"""
import functools, http.server, io, json, subprocess, threading
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "og" / "types"
COPY = {"ko": ("나의 성격 유형", "무료 · 25문항 · 약 3분", ["개방성", "성실성", "외향성", "친화성", "정서안정성"]),
        "en": ("My personality type", "Free · 25 questions · about 3 min", ["Openness", "Conscientiousness", "Extraversion", "Agreeableness", "Stability"]),
        "es": ("Mi tipo de personalidad", "Gratis · 25 preguntas · unos 3 min", ["Apertura", "Responsabilidad", "Extraversión", "Amabilidad", "Estabilidad"])}
GROUNDS = [("#F6C9B8", "#0B2A5B"), ("#BFE7F0", "#0B2A5B"), ("#B9C6FA", "#0B2A5B"), ("#FFB49E", "#0B2A5B"), ("#0B2A5B", "#EDF6F3")]
PAGE = """<!doctype html><meta charset=utf-8><style>
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;background:var(--g);color:var(--i);font-family:'Pretendard Variable',Pretendard,Inter,'Noto Sans KR','Noto Sans CJK KR',sans-serif;word-break:keep-all}
canvas{position:absolute;left:0;top:0;width:560px;height:630px}main{position:absolute;left:560px;right:50px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center}
p{font-size:28px;font-weight:600}h1{font-size:var(--s);font-weight:800;line-height:1.08;letter-spacing:-.05em;margin:14px 0 26px;text-wrap:balance}ul{display:flex;flex-wrap:wrap;gap:8px;padding:0;list-style:none;margin-bottom:34px}
li{padding:7px 18px;border-radius:24px;font-size:22px;font-weight:700;box-shadow:inset 0 0 0 2px currentColor;opacity:.6}li.h{background:var(--i);color:var(--g);opacity:1;box-shadow:none}
img{height:44px;width:auto;align-self:flex-start;margin-bottom:40px}.w img{filter:brightness(0) invert(1)}small{font-size:24px;font-weight:600}</style>
<body><canvas width=1120 height=1260></canvas><main><img src=/logo.svg><p id=k></p><h1 id=n></h1><ul id=d></ul><small id=f></small></main><script src=/mark.js></script><script>
const m=OceanMark.create(document.querySelector('canvas'),{keep:1});
window.show=(o)=>{const b=document.body;b.style.setProperty('--g',o.g);b.style.setProperty('--i',o.i);b.className=o.i==='#0B2A5B'?'':'w';b.style.setProperty('--s',(o.name.length>22?58:o.name.length>13?68:80)+'px');
k.textContent=o.k;n.textContent=o.name;f.textContent=o.f;d.innerHTML='';o.dims.forEach((t,j)=>{const l=document.createElement('li');l.textContent=t;if(o.code[j]==='1')l.className='h';d.append(l)});
Object.assign(m.st,{scale:.46,x:.03,y:.02,rx:-.3,ry:.38,rz:0,lv:[...o.code].map(Number),ground:o.g});m.draw()}</script>"""


def main():
    meta = json.loads(subprocess.check_output(["node", str(ROOT / "scripts" / "export_og_meta.js")], cwd=ROOT))
    types = meta["types"] if isinstance(meta, dict) else meta

    class Handler(http.server.SimpleHTTPRequestHandler):
        def do_GET(self):
            if self.path != "/__og":
                return super().do_GET()
            body = PAGE.encode()
            self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8"); self.end_headers(); self.wfile.write(body)
        def log_message(self, *a): pass

    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Handler, directory=str(ROOT)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        g = b.new_page(viewport={"width": 1200, "height": 630}); g.goto(f"http://127.0.0.1:{srv.server_port}/__og"); g.wait_for_timeout(600)
        for t in types:
            ground, ink = GROUNDS[int(t["code"], 2) % 5]
            for lang, (kicker, foot, dims) in COPY.items():
                name = t["name" + lang.capitalize()]
                g.evaluate("o => show(o)", {"code": t["code"], "name": name, "g": ground, "i": ink, "k": kicker, "f": foot, "dims": dims})
                img = Image.open(io.BytesIO(g.screenshot())).convert("RGB").quantize(160, dither=Image.Dither.FLOYDSTEINBERG)
                img.save(OUT / (t["code"] + ("" if lang == "ko" else "." + lang) + ".png"), optimize=True)
        b.close()
    print("og/types:", len(types) * 3)


if __name__ == "__main__":
    main()
