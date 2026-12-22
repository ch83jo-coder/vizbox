"""受領した原本 PNG から Web 用画像を書き出す。

使い方: python3 scripts/build-images.py <原本フォルダ>
原本フォルダには SOURCES のファイル名で PNG を置く(原本はリポジトリに含めない)。
"""
import sys
from pathlib import Path
from PIL import Image, ImageFilter

SRC = Path(sys.argv[1])
OUT = Path(__file__).resolve().parent.parent / "public" / "images"
SOURCES = ["rin-railway", "rin-rooftop", "rin-tunnel", "yua-lounge", "duo-studio", "duo-dusk"]


def load(name):
    return Image.open(SRC / f"{name}.png").convert("RGB")


def save(im, name, q=84):
    im.save(OUT / name, quality=q, method=6)
    print(name, im.size)


for name in SOURCES:
    save(load(name), f"{name}.webp")

# 会員ポートレート 4:5
save(load("rin-railway").crop((0, 130, 941, 1306)).resize((1080, 1350), Image.LANCZOS), "rin-profile.webp")
save(load("yua-lounge").crop((0, 60, 941, 1236)).resize((1080, 1350), Image.LANCZOS), "yua-profile.webp")

duo = load("duo-dusk")
# モバイルヒーロー 4:5
save(duo.crop((172, 30, 940, 990)).resize((1080, 1350), Image.LANCZOS), "hero-duo-mobile.webp")

# デスクトップヒーロー 16:9: 右に写真、左は写真の左端の色を引き伸ばした余白
W, H = 2400, 1350
crop = duo.crop((0, 20, 1122, 900))
pw = round(crop.width * H / crop.height)
photo = crop.resize((pw, H), Image.LANCZOS)
x0 = W - pw
edge = photo.crop((0, 0, 24, H)).resize((1, H), Image.BOX).resize((W, H)).filter(ImageFilter.GaussianBlur(28))
mask = Image.linear_gradient("L").rotate(90).resize((180, H))
full = Image.new("L", (pw, H), 255)
full.paste(mask, (0, 0))
edge.paste(photo, (x0, 0), full)
save(edge, "hero-duo-desktop.webp", 82)
