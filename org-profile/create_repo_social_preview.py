from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
WIDTH, HEIGHT = 1280, 640

y, x = np.mgrid[0:HEIGHT, 0:WIDTH]
t = (x / (WIDTH - 1) + y / (HEIGHT - 1)) / 2
start = np.array([7, 14, 36], dtype=float)
end = np.array([38, 20, 75], dtype=float)
pixels = start[None, None, :] * (1 - t[..., None]) + end[None, None, :] * t[..., None]
for cx, cy, radius, color, strength in [
    (120, 100, 620, np.array([8, 145, 178]), 0.24),
    (1180, 580, 740, np.array([124, 58, 237]), 0.23),
]:
    distance = np.sqrt((x - cx) ** 2 + (y - cy) ** 2)
    alpha = np.clip(1 - distance / radius, 0, 1) ** 2 * strength
    pixels = pixels * (1 - alpha[..., None]) + color[None, None, :] * alpha[..., None]

image = Image.fromarray(np.uint8(np.clip(pixels, 0, 255)), "RGB").convert("RGBA")
logo = Image.open(ROOT / "awesome-rsi-logo.png").convert("RGBA").resize((440, 440), Image.Resampling.LANCZOS)
image.alpha_composite(logo, (80, 100))

draw = ImageDraw.Draw(image, "RGBA")
font_path = str(ROOT / "Arial-Bold.ttf")
title_font = ImageFont.truetype(font_path, 102)
heading_font = ImageFont.truetype(font_path, 31)
body_font = ImageFont.truetype(font_path, 38)
url_font = ImageFont.truetype(font_path, 27)

draw.text((580, 125), "RSI-papers", font=title_font, fill=(248, 250, 252, 255))
draw.text((584, 255), "RECURSIVE SELF-IMPROVEMENT", font=heading_font, fill=(103, 232, 249, 255))
draw.text((584, 330), "A searchable collection of papers,", font=body_font, fill=(226, 232, 240, 255))
draw.text((584, 383), "metadata, abstracts and FAQs.", font=body_font, fill=(226, 232, 240, 255))
draw.text((584, 490), "awesome-rsi.github.io/RSI-papers", font=url_font, fill=(196, 181, 253, 255))

output = ROOT / "rsi-papers-social-preview.png"
image.convert("RGB").save(output, format="PNG", optimize=True)
print(output)
