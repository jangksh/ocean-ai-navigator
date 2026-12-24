#!/usr/bin/env python3
"""Generate 1200x630 OG share cards for the 8 AI work style types (KO/EN/ES).

Writes:
  og/ai-setup/<typeId>.png
  og/ai-setup/<typeId>.en.png
  og/ai-setup/<typeId>.es.png
"""
from __future__ import annotations

import json
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "og" / "ai-setup"
OUT_DIR.mkdir(parents=True, exist_ok=True)

FONT_BLACK = "/usr/share/fonts/truetype/sand-box/google/Gothic A1/GothicA1-Black.ttf"
FONT_BOLD = "/usr/share/fonts/truetype/sand-box/google/Gothic A1/GothicA1-Bold.ttf"
FONT_MED = "/usr/share/fonts/truetype/sand-box/google/Gothic A1/GothicA1-Medium.ttf"
FONT_REG = "/usr/share/fonts/truetype/sand-box/google/Gothic A1/GothicA1-Regular.ttf"

W, H = 1200, 630
WHITE = (255, 255, 255)
TEXT = (26, 27, 46)
SUB = (92, 102, 118)
PAGE_BG = (247, 248, 252)
BRAND = (76, 110, 245)

AXIS_LABEL = {
    "ko": [("O", "개방", "실무"), ("C", "체계", "유연"), ("E", "협업", "집중")],
    "en": [("O", "Explore", "Grounded"), ("C", "Structured", "Flexible"), ("E", "Outward", "Solo")],
    "es": [("O", "Explora", "Práctico"), ("C", "Orden", "Flexible"), ("E", "Social", "Foco")],
}

COPY = {
    "ko": {
        "eyebrow": "내 성향 전용 AI 설정서",
        "role": "추천 AI 역할",
        "chips": ["Claude 맞춤 지침", "ChatGPT 설정", "12주 업무 프롬프트"],
        "footer": "무료 · 약 3분 · 친구와 AI 궁합    thepersonalityai.com/ai-setup",
        "brand_sub": "OCEAN AI Navigator",
    },
    "en": {
        "eyebrow": "PERSONAL AI SETUP GUIDE",
        "role": "Best AI role",
        "chips": ["Claude Instructions", "ChatGPT Setup", "12-Week Prompts"],
        "footer": "Free · about 3 min · Friend AI Pairing    thepersonalityai.com/en/ai-setup",
        "brand_sub": "OCEAN AI Navigator",
    },
    "es": {
        "eyebrow": "GUÍA DE IA PERSONALIZADA",
        "role": "Rol ideal de IA",
        "chips": ["Claude", "ChatGPT", "12 semanas de prompts"],
        "footer": "Gratis · unos 3 min · Compatibilidad IA    thepersonalityai.com/es/ai-setup",
        "brand_sub": "OCEAN AI Navigator",
    },
}

def hex_rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def mix(c1, c2, t):
    return tuple(int(c1[i] * (1 - t) + c2[i] * t) for i in range(3))

def wrap_lines(draw, text, font, max_w, max_lines=2):
    words = text.split(" ")
    lines = []
    cur = ""
    for idx, w in enumerate(words):
        test = (cur + " " + w).strip()
        if draw.textlength(test, font=font) <= max_w:
            cur = test
        else:
            if cur:
                lines.append(cur)
            cur = w
            if len(lines) >= max_lines:
                return lines[:max_lines]
    if cur:
        lines.append(cur)
    return lines[:max_lines]

def load_types():
    out = subprocess.check_output(
        ["node", "-e", "const d=require('./ai-setup-data.js'); console.log(JSON.stringify(d.TYPES));"],
        cwd=str(ROOT),
        text=True,
    )
    return json.loads(out)

def render_card(t: dict, lang: str) -> Path:
    c = COPY[lang]
    accent = hex_rgb(t["color"])
    soft = mix(accent, WHITE, 0.90)
    soft2 = mix(accent, WHITE, 0.80)

    img = Image.new("RGB", (W, H), PAGE_BG)
    draw = ImageDraw.Draw(img)

    # Soft tinted header background
    for y in range(H):
        ratio = y / H
        col = mix(soft, PAGE_BG, min(1.0, ratio * 1.15))
        draw.line([(0, y), (W, y)], fill=col)

    # Top accent bar
    draw.rectangle([0, 0, W, 10], fill=accent)

    # Main card surface
    draw.rounded_rectangle([48, 42, W - 48, H - 72], radius=28, fill=WHITE, outline=mix(accent, (225, 230, 240), 0.72), width=2)

    # Right-side visual panel with O/C/E axis badges
    panel_x0 = 768
    draw.rounded_rectangle([panel_x0, 74, W - 80, H - 104], radius=22, fill=soft, outline=soft2, width=2)

    f_eyebrow = ImageFont.truetype(FONT_BOLD, 21)
    f_title = ImageFont.truetype(FONT_BLACK, 58 if lang == "ko" else 50)
    f_tag = ImageFont.truetype(FONT_MED, 23)
    f_role_k = ImageFont.truetype(FONT_BOLD, 18)
    f_role_v = ImageFont.truetype(FONT_BOLD, 22)
    f_chip = ImageFont.truetype(FONT_BOLD, 18)
    f_axis_l = ImageFont.truetype(FONT_BLACK, 24)
    f_axis_v = ImageFont.truetype(FONT_BOLD, 21)
    f_code = ImageFont.truetype(FONT_BLACK, 22)
    f_foot = ImageFont.truetype(FONT_MED, 19)
    f_brand = ImageFont.truetype(FONT_BLACK, 20)

    # Brand mark top-left inside card
    draw.rounded_rectangle([88, 82, 114, 108], radius=7, fill=accent)
    draw.text((126, 83), c["brand_sub"], font=f_brand, fill=TEXT)

    # Eyebrow pill
    ey = c["eyebrow"]
    ew = int(draw.textlength(ey, font=f_eyebrow))
    draw.rounded_rectangle([88, 134, 88 + ew + 34, 178], radius=22, fill=soft)
    draw.text((105, 143), ey, font=f_eyebrow, fill=accent)

    # Type name
    name = t["name"][lang]
    draw.text((88, 206), name, font=f_title, fill=TEXT)

    # Tagline (wrapped)
    tag_lines = wrap_lines(draw, t["tagline"][lang], f_tag, 640, max_lines=2)
    ty = 286
    for line in tag_lines:
        draw.text((88, ty), line, font=f_tag, fill=SUB)
        ty += 38

    # Role line
    ry = max(ty + 22, 376)
    draw.text((88, ry), c["role"].upper(), font=f_role_k, fill=accent)
    draw.text((88, ry + 26), t["aiRole"][lang], font=f_role_v, fill=TEXT)

    # Bottom feature chips
    cx = 88
    cy = 468
    for chip in c["chips"]:
        cw = int(draw.textlength(chip, font=f_chip))
        draw.rounded_rectangle([cx, cy, cx + cw + 30, cy + 42], radius=21, fill=(241, 243, 248))
        draw.text((cx + 15, cy + 10), chip, font=f_chip, fill=TEXT)
        cx += cw + 42

    # Right panel: OCE visual key
    px_center = (panel_x0 + (W - 80)) // 2
    code_txt = f"OCE  {t['oce']}"
    ctw = int(draw.textlength(code_txt, font=f_code))
    draw.rounded_rectangle([px_center - ctw // 2 - 20, 108, px_center + ctw // 2 + 20, 152], radius=22, fill=accent)
    draw.text((px_center - ctw // 2, 118), code_txt, font=f_code, fill=WHITE)

    # Axis rows
    ay = 188
    for idx, (letter, hi_lbl, lo_lbl) in enumerate(AXIS_LABEL[lang]):
        is_hi = t["oce"][idx] == "1"
        bar_x = panel_x0 + 34
        bar_w = (W - 80) - bar_x - 34
        draw.rounded_rectangle([bar_x, ay, bar_x + bar_w, ay + 78], radius=16, fill=WHITE, outline=soft2, width=1)
        draw.ellipse([bar_x + 16, ay + 19, bar_x + 56, ay + 59], fill=accent if is_hi else (218, 224, 234))
        lw = draw.textlength(letter, font=f_axis_l)
        draw.text((bar_x + 36 - lw / 2, ay + 25), letter, font=f_axis_l, fill=WHITE if is_hi else SUB)
        val_txt = hi_lbl if is_hi else lo_lbl
        draw.text((bar_x + 72, ay + 27), val_txt, font=f_axis_v, fill=TEXT)
        # Indicator bar
        bx0 = bar_x + 195
        bx1 = bar_x + bar_w - 20
        draw.rounded_rectangle([bx0, ay + 34, bx1, ay + 46], radius=6, fill=(233, 237, 245))
        fill_end = bx1 if is_hi else bx0 + int((bx1 - bx0) * 0.36)
        draw.rounded_rectangle([bx0, ay + 34, fill_end, ay + 46], radius=6, fill=accent if is_hi else (160, 174, 192))
        ay += 98

    # Mini note inside panel
    sub_note = "O · C · E → 8 Styles" if lang == "en" else ("O · C · E → 8 estilos" if lang == "es" else "O · C · E → 8가지 AI 스타일")
    nw = draw.textlength(sub_note, font=f_chip)
    draw.text((px_center - nw / 2, 486), sub_note, font=f_chip, fill=SUB)

    # Footer
    fw = draw.textlength(c["footer"], font=f_foot)
    draw.text(((W - fw) / 2, H - 52), c["footer"], font=f_foot, fill=SUB)

    suffix = ".png" if lang == "ko" else f".{lang}.png"
    out_path = OUT_DIR / f"{t['id']}{suffix}"
    img.save(out_path, optimize=True)
    return out_path

def main():
    types = load_types()
    count = 0
    total_bytes = 0
    for t in types:
        for lang in ("ko", "en", "es"):
            p = render_card(t, lang)
            total_bytes += p.stat().st_size
            count += 1
    print(f"Generated {count} cards in {OUT_DIR} ({total_bytes / 1024:.1f} KB total)")

if __name__ == "__main__":
    main()
