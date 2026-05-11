"""Generate 6 monochrome 81x81 PNG tab-bar icons (home / order / user × normal & active).

Stdlib only (zlib + struct + os). Run from project root:
    python3 scripts/gen_tab_icons.py
"""
import os, struct, zlib

W = H = 81
INACTIVE = (150, 139, 124)   # text-3 #968b7c
ACTIVE   = (232, 138, 78)    # primary #e88a4e
OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'images')

def make_canvas():
    """Return W*H array of (r,g,b,a) tuples, transparent by default."""
    return [(0, 0, 0, 0) for _ in range(W * H)]

def put(buf, x, y, color):
    if 0 <= x < W and 0 <= y < H:
        r, g, b = color
        buf[y * W + x] = (r, g, b, 255)

def line(buf, x0, y0, x1, y1, color, thickness=4):
    """Bresenham with thickness (square brush)."""
    dx, dy = abs(x1 - x0), abs(y1 - y0)
    sx, sy = (1 if x0 < x1 else -1), (1 if y0 < y1 else -1)
    err = dx - dy
    while True:
        for ox in range(-thickness // 2, thickness // 2 + (thickness & 1)):
            for oy in range(-thickness // 2, thickness // 2 + (thickness & 1)):
                put(buf, x0 + ox, y0 + oy, color)
        if x0 == x1 and y0 == y1:
            break
        e2 = err * 2
        if e2 > -dy: err -= dy; x0 += sx
        if e2 < dx:  err += dx; y0 += sy

def stroke_rect(buf, x, y, w, h, color, thickness=4):
    line(buf, x,     y,     x + w, y,     color, thickness)
    line(buf, x + w, y,     x + w, y + h, color, thickness)
    line(buf, x + w, y + h, x,     y + h, color, thickness)
    line(buf, x,     y + h, x,     y,     color, thickness)

def stroke_circle(buf, cx, cy, r, color, thickness=4):
    """Midpoint circle, walked at every degree, with brush."""
    import math
    for deg in range(0, 360):
        a = math.radians(deg)
        x = int(round(cx + r * math.cos(a)))
        y = int(round(cy + r * math.sin(a)))
        for ox in range(-thickness // 2, thickness // 2 + (thickness & 1)):
            for oy in range(-thickness // 2, thickness // 2 + (thickness & 1)):
                put(buf, x + ox, y + oy, color)

def stroke_arc(buf, cx, cy, r, start_deg, end_deg, color, thickness=4):
    import math
    deg = start_deg
    while deg <= end_deg:
        a = math.radians(deg)
        x = int(round(cx + r * math.cos(a)))
        y = int(round(cy + r * math.sin(a)))
        for ox in range(-thickness // 2, thickness // 2 + (thickness & 1)):
            for oy in range(-thickness // 2, thickness // 2 + (thickness & 1)):
                put(buf, x + ox, y + oy, color)
        deg += 1

# ── Icon shapes ──────────────────────────────────────────────────
def home_icon(color):
    buf = make_canvas()
    # Roof: peak (40,16) — slopes down to (15,38) and (66,38)
    line(buf, 15, 38, 40, 16, color, 4)
    line(buf, 40, 16, 66, 38, color, 4)
    # House body
    stroke_rect(buf, 20, 36, 40, 30, color, 4)
    return buf

def order_icon(color):
    buf = make_canvas()
    stroke_rect(buf, 20, 12, 40, 58, color, 4)
    line(buf, 28, 28, 52, 28, color, 4)
    line(buf, 28, 41, 52, 41, color, 4)
    line(buf, 28, 54, 44, 54, color, 4)
    return buf

def user_icon(color):
    buf = make_canvas()
    # head — circle radius 13 around (40, 27)
    stroke_circle(buf, 40, 27, 13, color, 4)
    # shoulders/body — bottom arc
    stroke_arc(buf, 40, 64, 26, 200, 340, color, 4)
    return buf

# ── PNG encoding (no deps) ───────────────────────────────────────
def write_png(path, pixels):
    """pixels: list of (r,g,b,a) length W*H"""
    raw = bytearray()
    for y in range(H):
        raw.append(0)  # filter byte: None
        for x in range(W):
            r, g, b, a = pixels[y * W + x]
            raw.extend([r, g, b, a])

    def chunk(tag, data):
        return (struct.pack('>I', len(data)) + tag + data
                + struct.pack('>I', zlib.crc32(tag + data) & 0xffffffff))

    sig   = b'\x89PNG\r\n\x1a\n'
    ihdr  = struct.pack('>IIBBBBB', W, H, 8, 6, 0, 0, 0)  # 8-bit, RGBA
    idat  = zlib.compress(bytes(raw), 9)
    iend  = b''
    blob  = sig + chunk(b'IHDR', ihdr) + chunk(b'IDAT', idat) + chunk(b'IEND', iend)
    with open(path, 'wb') as f:
        f.write(blob)
    print(f'wrote {path} ({len(blob)} bytes)')

# ── Main ─────────────────────────────────────────────────────────
def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    for shape, name in [(home_icon, 'tab-home'), (order_icon, 'tab-order'), (user_icon, 'tab-user')]:
        write_png(os.path.join(OUT_DIR, f'{name}.png'),        shape(INACTIVE))
        write_png(os.path.join(OUT_DIR, f'{name}-active.png'), shape(ACTIVE))

if __name__ == '__main__':
    main()
