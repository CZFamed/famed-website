import sys, os
from PIL import Image, ImageDraw

d, out = sys.argv[1], sys.argv[2]
cols = int(sys.argv[3]) if len(sys.argv) > 3 else 4
files = sorted(f for f in os.listdir(d) if f.lower().endswith(('.jpg', '.jpeg', '.png')))
tw, th = 430, 290
rows = (len(files) + cols - 1) // cols
sheet = Image.new('RGB', (cols * tw, rows * (th + 26)), (22, 22, 22))
draw = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    try:
        im = Image.open(os.path.join(d, f)).convert('RGB')
    except Exception:
        continue
    w, h = im.size
    im.thumbnail((tw - 8, th - 8))
    x = (i % cols) * tw
    y = (i // cols) * (th + 26)
    sheet.paste(im, (x + (tw - im.width) // 2, y + (th - im.height) // 2))
    draw.text((x + 6, y + th + 5), f"{os.path.splitext(f)[0]}  {w}x{h}", fill=(235, 235, 235))
sheet.save(out, quality=88)
print(out, sheet.size, len(files))
