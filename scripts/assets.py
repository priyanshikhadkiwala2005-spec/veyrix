# Logo PNG se saare web images banata hai:  python3 scripts/assets.py path/to/logo.png
import sys
from PIL import Image, ImageDraw, ImageFilter
src = Image.open(sys.argv[1]).convert('RGBA'); out = 'public/assets/'
def cut(poly):
    s = 4
    m = Image.new('L', (src.width*s, src.height*s), 0)
    ImageDraw.Draw(m).polygon([(x*s, y*s) for x, y in poly], fill=255)
    m = m.resize(src.size, Image.LANCZOS)
    r = src.copy()
    from PIL import ImageChops
    r.putalpha(ImageChops.multiply(src.getchannel('A'), m))
    return r.crop(r.getbbox())
v = cut([(486,171),(825,255),(950,478),(1113,257),(1432,170),(944,748)])
v.save(out+'v-mark.webp', quality=92, method=6)
logo = src.crop(src.getbbox())
logo.resize((1100, round(1100*logo.height/logo.width)), Image.LANCZOS).save(out+'logo-full.webp', quality=90, method=6)
word = src.crop((340,700,1582,884)); word = word.crop(word.getbbox())
word.resize((640, round(640*word.height/word.width)), Image.LANCZOS).save(out+'wordmark.webp', quality=92, method=6)
sq = Image.new('RGBA', (v.width+60, v.width+60), (2,8,23,255))
sq.alpha_composite(v, (30, (sq.height-v.height)//2))
sq.resize((180,180), Image.LANCZOS).save(out+'apple-touch-icon.png')
sq.resize((48,48), Image.LANCZOS).save(out+'favicon.png')
og = Image.new('RGBA', (1200,630), (2,8,23,255))
l = logo.copy(); l.thumbnail((1000,580), Image.LANCZOS)
og.alpha_composite(l, ((1200-l.width)//2, (630-l.height)//2))
og.convert('RGB').save(out+'og-image.jpg', quality=88)
