from pathlib import Path
import math

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent
SIZE = 1024
CENTER = (512, 484)

# Deep indigo diagonal gradient with soft cyan and violet glows.
y, x = np.mgrid[0:SIZE, 0:SIZE]
t = (x + y) / (2 * (SIZE - 1))
start = np.array([7, 14, 36], dtype=float)
end = np.array([38, 20, 75], dtype=float)
pixels = start[None, None, :] * (1 - t[..., None]) + end[None, None, :] * t[..., None]
for cx, cy, radius, color, strength in [
    (180, 180, 650, np.array([8, 145, 178]), 0.22),
    (850, 800, 700, np.array([124, 58, 237]), 0.20),
]:
    distance = np.sqrt((x - cx) ** 2 + (y - cy) ** 2)
    alpha = np.clip(1 - distance / radius, 0, 1) ** 2 * strength
    pixels = pixels * (1 - alpha[..., None]) + color[None, None, :] * alpha[..., None]
image = Image.fromarray(np.uint8(np.clip(pixels, 0, 255)), "RGB").convert("RGBA")

# A subtle inner border keeps the mark crisp on light and dark pages.
draw = ImageDraw.Draw(image, "RGBA")
draw.rounded_rectangle((22, 22, 1002, 1002), radius=176, outline=(255, 255, 255, 24), width=3)

# Soft halo behind the recursive cycle.
halo = Image.new("RGBA", image.size, (0, 0, 0, 0))
halo_draw = ImageDraw.Draw(halo, "RGBA")
halo_draw.ellipse((208, 180, 816, 788), fill=(80, 110, 255, 42))
halo = halo.filter(ImageFilter.GaussianBlur(70))
image = Image.alpha_composite(image, halo)
draw = ImageDraw.Draw(image, "RGBA")


def arrow_arc(box, start_angle, end_angle, color, width=48):
    """Draw one clockwise arc with a tangent arrowhead."""
    draw.arc(box, start=start_angle, end=end_angle, fill=color, width=width)
    cx = (box[0] + box[2]) / 2
    cy = (box[1] + box[3]) / 2
    rx = (box[2] - box[0]) / 2
    ry = (box[3] - box[1]) / 2
    angle = math.radians(end_angle)
    px, py = cx + rx * math.cos(angle), cy + ry * math.sin(angle)
    tangent = np.array([-math.sin(angle), math.cos(angle)])
    tangent /= np.linalg.norm(tangent)
    normal = np.array([math.cos(angle), math.sin(angle)])
    point = np.array([px, py])
    tip = point + tangent * 24
    base = point - tangent * 48
    triangle = [tuple(tip), tuple(base + normal * 48), tuple(base - normal * 48)]
    draw.polygon(triangle, fill=color)


cycle_box = (166, 138, 858, 830)
arrow_arc(cycle_box, 32, 142, (103, 232, 249, 255))
arrow_arc(cycle_box, 152, 262, (129, 140, 248, 255))
arrow_arc(cycle_box, 272, 382, (192, 132, 252, 255))

# Centered wordmark, with a very soft shadow for small-size legibility.
font = ImageFont.truetype(str(ROOT / "Arial-Bold.ttf"), 252)
caption_font = ImageFont.truetype(str(ROOT / "Arial-Bold.ttf"), 36)
wordmark = "RSI"
word_box = draw.textbbox((0, 0), wordmark, font=font)
word_width = word_box[2] - word_box[0]
word_height = word_box[3] - word_box[1]
word_x = (SIZE - word_width) / 2
word_y = 457 - word_height / 2 - word_box[1]
draw.text((word_x, word_y + 10), wordmark, font=font, fill=(0, 0, 0, 65))
draw.text((word_x, word_y), wordmark, font=font, fill=(248, 250, 252, 255))

caption = "RECURSIVE SELF-IMPROVEMENT"
caption_box = draw.textbbox((0, 0), caption, font=caption_font)
caption_width = caption_box[2] - caption_box[0]
draw.text(((SIZE - caption_width) / 2, 872), caption, font=caption_font, fill=(165, 243, 252, 235))

output = ROOT / "awesome-rsi-logo.png"
image.convert("RGB").save(output, format="PNG", optimize=True)
print(output)
