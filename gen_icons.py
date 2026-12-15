from PIL import Image, ImageDraw
import os

BG = (19, 32, 26, 255)
TRACK = (43, 59, 50, 255)
HI = (92, 197, 147, 255)
INK = (234, 242, 236, 255)
S = 1024


def icon(size, maskable=False, rounded=False):
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if rounded:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=230, fill=BG)
    else:
        d.rectangle([0, 0, S, S], fill=BG)
    k = 0.72 / 0.86 if maskable else 1.0
    c = S / 2
    r = S * 0.43 * k
    w = S * 0.075 * k
    box = [c - r + w / 2, c - r + w / 2, c + r - w / 2, c + r - w / 2]
    d.arc(box, 0, 360, fill=TRACK, width=int(w))
    d.arc(box, -90, 150, fill=HI, width=int(w))

    def p(x, y):
        return (c + x * k, c + y * k)
    t = 70  # grosor del trazo de la K
    h = 175  # media altura de la K
    x0 = -105  # borde izquierdo de la K
    d.polygon([p(x0, -h), p(x0 + t, -h), p(x0 + t, h), p(x0, h)], fill=INK)
    d.polygon([p(x0 + t - 10, 20), p(95, -h), p(95 + t * 1.25, -h), p(x0 + t + 20, 60)], fill=INK)
    d.polygon([p(-5, -25), p(115 + t * 0.4, h), p(115 + t * 0.4 - t * 1.25, h), p(-55, 40)], fill=INK)
    return im.resize((size, size), Image.LANCZOS)


def main(out='icons'):
    os.makedirs(out, exist_ok=True)
    icon(192).save(os.path.join(out, 'icon-192.png'))
    icon(512).save(os.path.join(out, 'icon-512.png'))
    icon(512, maskable=True).save(os.path.join(out, 'icon-maskable-512.png'))
    icon(180).convert('RGB').save(os.path.join(out, 'apple-touch-icon.png'))
    icon(64, rounded=True).save(os.path.join(out, 'favicon.png'))


if __name__ == '__main__':
    main()
