from PIL import Image, ImageDraw, ImageFont
import os

out = r"F:\Self-Study\Dev\richard_portfolio\profession-react\public\images"

candidates = [
    r"C:\Windows\Fonts\segoeuib.ttf",
    r"C:\Windows\Fonts\segoeui.ttf",
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\arial.ttf",
]
font_path = next((p for p in candidates if os.path.exists(p)), None)
print("font:", font_path)


def make_logo(text_color, filename="logo.png", width=520, height=120):
    img = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    font = ImageFont.truetype(font_path, 54) if font_path else ImageFont.load_default()
    text = "richard."
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    x = 24
    y = (height - th) // 2 - 4
    draw.text((x, y), text, font=font, fill=text_color)
    cx = x + tw + 28
    cy = height // 2
    r = 7
    colors = [(43, 179, 192, 255), (136, 73, 227, 255), (232, 93, 76, 255)]
    positions = [(cx - 8, cy - 10), (cx - 8, cy + 10), (cx + 10, cy)]
    for (px, py), c in zip(positions, colors):
        draw.ellipse((px - r, py - r, px + r, py + r), fill=c)
    bbox = img.getbbox()
    if bbox:
        pad = 10
        left = max(0, bbox[0] - pad)
        top = max(0, bbox[1] - pad)
        right = min(width, bbox[2] + pad)
        bottom = min(height, bbox[3] + pad)
        img = img.crop((left, top, right, bottom))
    img.save(os.path.join(out, filename))
    print("saved", filename, img.size)


make_logo((255, 255, 255, 255), filename="logo-light.png")
make_logo((34, 34, 34, 255), filename="logo-dark.png")

fav = Image.new("RGBA", (128, 128), (0, 0, 0, 0))
d = ImageDraw.Draw(fav)
d.rounded_rectangle((8, 8, 120, 120), radius=28, fill=(34, 34, 34, 255))
f2 = ImageFont.truetype(font_path, 48) if font_path else ImageFont.load_default()
rb = "RB"
bb = d.textbbox((0, 0), rb, font=f2)
rw, rh = bb[2] - bb[0], bb[3] - bb[1]
d.text(((128 - rw) / 2, (128 - rh) / 2 - 4), rb, font=f2, fill=(255, 255, 255, 255))
d.ellipse((92, 18, 108, 34), fill=(232, 93, 76, 255))
fav.save(os.path.join(out, "logo.png"))
print("saved favicon")
