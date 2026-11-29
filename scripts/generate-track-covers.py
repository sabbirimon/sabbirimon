#!/usr/bin/env python3
"""Draw the pixel-art cover for a course track.

The covers on the catalog page are small scenes that read at 900 by 300.
They are drawn here as pixel art, written as PNG, and converted to WebP
by ffmpeg, so a new track gets a cover without an image generator.

Run: python3 scripts/generate-track-covers.py
"""

import math
import os
import struct
import zlib

from PIL import Image

WIDTH = 900
HEIGHT = 300
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ART = os.path.join(ROOT, "docs", "art")

# The palette the covers are drawn from. Each entry is a name and a
# colour, so a scene names colours rather than hex strings.
PALETTE = {
    "night": (18, 24, 46),
    "deep": (28, 38, 68),
    "mid": (44, 60, 96),
    "wall": (58, 76, 110),
    "floor": (34, 44, 72),
    "warm": (232, 168, 96),
    "gold": (247, 208, 128),
    "cream": (250, 238, 208),
    "mint": (110, 226, 190),
    "teal": (52, 178, 160),
    "violet": (150, 120, 232),
    "rose": (238, 128, 160),
    "amber": (240, 180, 70),
    "sky": (108, 190, 240),
    "ink": (12, 16, 32),
    "grey": (150, 162, 186),
    "white": (244, 248, 255),
}


class Canvas:
    """A pixel grid that can be drawn on and written out as a PNG."""

    def __init__(self, width, height, background):
        self.width = width
        self.height = height
        self.pixels = [[background for _ in range(width)] for _ in range(height)]

    def set(self, x, y, colour):
        if 0 <= x < self.width and 0 <= y < self.height:
            self.pixels[y][x] = colour

    def rect(self, x, y, w, h, colour):
        for row in range(y, y + h):
            for column in range(x, x + w):
                self.set(column, row, colour)

    def frame(self, x, y, w, h, colour, thickness=2):
        self.rect(x, y, w, thickness, colour)
        self.rect(x, y + h - thickness, w, thickness, colour)
        self.rect(x, y, thickness, h, colour)
        self.rect(x + w - thickness, y, thickness, h, colour)

    def disc(self, cx, cy, radius, colour):
        for row in range(cy - radius, cy + radius + 1):
            for column in range(cx - radius, cx + radius + 1):
                if (column - cx) ** 2 + (row - cy) ** 2 <= radius * radius:
                    self.set(column, row, colour)

    def line(self, x0, y0, x1, y1, colour, thickness=1):
        steps = int(max(abs(x1 - x0), abs(y1 - y0))) or 1
        for step in range(steps + 1):
            x = round(x0 + (x1 - x0) * step / steps)
            y = round(y0 + (y1 - y0) * step / steps)
            for ox in range(thickness):
                for oy in range(thickness):
                    self.set(x + ox, y + oy, colour)

    def write_png(self, path):
        raw = bytearray()
        for row in self.pixels:
            raw.append(0)
            for red, green, blue in row:
                raw += bytes((red, green, blue))
        compressed = zlib.compress(bytes(raw), 9)

        def chunk(tag, payload):
            data = tag + payload
            return (
                struct.pack(">I", len(payload))
                + data
                + struct.pack(">I", zlib.crc32(data) & 0xFFFFFFFF)
            )

        header = struct.pack(">2I5B", self.width, self.height, 8, 2, 0, 0, 0)
        png = (
            b"\x89PNG\r\n\x1a\n"
            + chunk(b"IHDR", header)
            + chunk(b"IDAT", compressed)
            + chunk(b"IEND", b"")
        )
        with open(path, "wb") as handle:
            handle.write(png)


def grain(canvas, seed, strength=10):
    """Add a little noise so a flat fill does not look like a fill."""
    state = seed
    for y in range(canvas.height):
        for x in range(canvas.width):
            state = (1103515245 * state + 12345) & 0x7FFFFFFF
            if state % 7 == 0:
                red, green, blue = canvas.pixels[y][x]
                delta = strength if state % 14 == 0 else -strength
                canvas.pixels[y][x] = (
                    max(0, min(255, red + delta)),
                    max(0, min(255, green + delta)),
                    max(0, min(255, blue + delta)),
                )


def sky_gradient(canvas, top, bottom):
    for y in range(canvas.height):
        blend = y / max(1, canvas.height - 1)
        colour = tuple(
            round(top[i] + (bottom[i] - top[i]) * blend) for i in range(3)
        )
        canvas.rect(0, y, canvas.width, 1, colour)


def draw_windows(canvas, x, y, w, h, cols, rows, glass, frame):
    """A bank of lit windows, like a city seen from a desk."""
    canvas.rect(x, y, w, h, PALETTE["ink"])
    cell_w = w // cols
    cell_h = h // rows
    for row in range(rows):
        for column in range(cols):
            wx = x + column * cell_w + 3
            wy = y + row * cell_h + 3
            lit = (row * 7 + column * 5) % 3
            colour = glass if lit else PALETTE["deep"]
            canvas.rect(wx, wy, cell_w - 6, cell_h - 6, colour)
    canvas.frame(x, y, w, h, frame, 3)


def draw_monitor(canvas, x, y, w, h, bezel, screen, glow):
    """A monitor with a lit screen and a line of code on it."""
    canvas.rect(x, y, w, h, bezel)
    canvas.frame(x, y, w, h, PALETTE["ink"], 3)
    canvas.rect(x + 10, y + 10, w - 20, h - 20, screen)
    for row in range(7):
        length = int((w - 40) * (0.35 + 0.5 * math.sin(row * 1.3 + 0.6)))
        if length > 4:
            canvas.rect(x + 18, y + 20 + row * 9, length, 4, glow)
    canvas.rect(x + w // 2 - 22, y + h, 44, 10, bezel)
    canvas.rect(x + w // 2 - 60, y + h + 10, 120, 8, bezel)


def draw_desk(canvas, y, wood, edge):
    canvas.rect(0, y, canvas.width, canvas.height - y, wood)
    canvas.rect(0, y, canvas.width, 4, edge)


def networking_cover():
    """A desk with a router, a switch and a city of lit windows beyond."""
    canvas = Canvas(WIDTH, HEIGHT, PALETTE["night"])
    sky_gradient(canvas, PALETTE["deep"], (14, 20, 38))

    # The city beyond the window.
    for column in range(0, WIDTH, 46):
        height = 60 + (column * 37) % 120
        canvas.rect(column, 200 - height, 40, height, PALETTE["mid"])
        for row in range(0, height - 12, 14):
            for offset in range(6, 34, 11):
                if (column + row + offset) % 4:
                    canvas.rect(column + offset, 200 - height + 8 + row, 5, 5, PALETTE["gold"])
    draw_windows(canvas, 40, 20, 300, 160, 4, 3, PALETTE["warm"], PALETTE["ink"])

    draw_desk(canvas, 232, (72, 44, 34), (96, 60, 44))

    # The router: a box with ports and blinking lights.
    canvas.rect(90, 190, 190, 44, PALETTE["wall"])
    canvas.rect(90, 190, 190, 5, PALETTE["grey"])
    for index in range(6):
        canvas.rect(104 + index * 28, 208, 20, 12, PALETTE["ink"])
        canvas.rect(107 + index * 28, 211, 6, 6, PALETTE["mint"] if index % 2 else PALETTE["amber"])

    # The switch with a cable running off to the side.
    canvas.rect(560, 202, 220, 34, PALETTE["wall"])
    canvas.rect(560, 202, 220, 4, PALETTE["grey"])
    for index in range(10):
        canvas.rect(572 + index * 20, 214, 12, 8, PALETTE["ink"])
    canvas.line(770, 220, 812, 236, PALETTE["mint"], 3)
    canvas.line(812, 236, 856, 250, PALETTE["mint"], 3)

    # A packet trace on the monitor, because this is the capture course.
    draw_monitor(canvas, 300, 40, 300, 180, PALETTE["grey"], PALETTE["ink"], PALETTE["mint"])
    canvas.rect(60, 250, 780, 6, (48, 34, 28))
    return canvas


def support_cover():
    """A workbench with an open machine, a scope and a tool roll."""
    canvas = Canvas(WIDTH, HEIGHT, PALETTE["night"])
    sky_gradient(canvas, (26, 30, 52), (16, 20, 36))

    draw_windows(canvas, 620, 24, 240, 150, 3, 2, PALETTE["warm"], PALETTE["ink"])
    draw_desk(canvas, 226, (78, 50, 38), (100, 66, 48))

    # The opened desktop: a board with a processor and a fan.
    canvas.rect(80, 150, 260, 76, (34, 58, 46))
    canvas.rect(80, 150, 260, 4, (52, 82, 64))
    canvas.rect(120, 168, 60, 40, PALETTE["grey"])
    canvas.frame(120, 168, 60, 40, PALETTE["ink"], 3)
    canvas.disc(232, 188, 22, PALETTE["wall"])
    canvas.disc(232, 188, 15, PALETTE["mid"])
    for angle in range(0, 360, 60):
        radians = math.radians(angle)
        canvas.line(
            232,
            188,
            232 + int(14 * math.cos(radians)),
            188 + int(14 * math.sin(radians)),
            PALETTE["grey"],
            2,
        )
    for index in range(4):
        canvas.rect(300 + index * 10, 176, 6, 22, PALETTE["amber"])

    # The tool roll on the right.
    canvas.rect(600, 196, 260, 34, (92, 58, 46))
    canvas.rect(600, 196, 260, 4, (120, 80, 62))
    for index in range(6):
        x = 618 + index * 40
        canvas.rect(x, 172, 8, 26, PALETTE["grey"])
        canvas.rect(x - 2, 166, 12, 8, PALETTE["cream"])

    # The multimeter reading a rail.
    canvas.rect(430, 176, 70, 54, PALETTE["amber"])
    canvas.rect(438, 184, 54, 18, PALETTE["ink"])
    canvas.rect(442, 188, 22, 10, PALETTE["mint"])
    canvas.line(500, 200, 560, 170, PALETTE["ink"], 3)
    canvas.line(500, 200, 560, 226, PALETTE["rose"], 3)
    return canvas


def generic_cover(accent, subject):
    """A cover for a track without a scene of its own.

    The shape is the same every time: a window on the left, a screen in
    the middle and a set of cards on the right, coloured by the track.
    """
    canvas = Canvas(WIDTH, HEIGHT, PALETTE["night"])
    sky_gradient(canvas, PALETTE["deep"], (14, 20, 38))
    draw_windows(canvas, 40, 24, 260, 150, 3, 2, PALETTE["warm"], PALETTE["ink"])
    draw_desk(canvas, 232, (72, 46, 36), (96, 62, 46))
    draw_monitor(canvas, 330, 46, 280, 168, PALETTE["grey"], PALETTE["ink"], accent)
    for index in range(4):
        y = 70 + index * 40
        canvas.rect(660, y, 190, 30, PALETTE["wall"])
        canvas.rect(660, y, 190, 4, accent)
    return canvas


def linux_cover():
    """A desk with a terminal showing a shell prompt and a penguin."""
    canvas = Canvas(WIDTH, HEIGHT, PALETTE["night"])
    sky_gradient(canvas, PALETTE["deep"], (14, 20, 38))

    # The window bank on the left, so the room reads as a room.
    draw_windows(canvas, 24, 22, 210, 140, 3, 2, PALETTE["warm"], PALETTE["ink"])

    # The desk.
    draw_desk(canvas, 232, (72, 46, 36), (96, 62, 46))

    # The terminal, filling the middle of the desk.
    canvas.rect(300, 40, 400, 176, PALETTE["grey"])
    canvas.frame(300, 40, 400, 176, PALETTE["ink"], 4)
    canvas.rect(312, 52, 376, 152, PALETTE["ink"])

    # The prompt lines, coloured the way a shell colours them.
    prompt_rows = [
        (PALETTE["mint"], 26),
        (PALETTE["cream"], 44),
        (PALETTE["mint"], 14),
        (PALETTE["amber"], 38),
        (PALETTE["cream"], 30),
        (PALETTE["teal"], 22),
    ]
    y = 64
    for colour, length in prompt_rows:
        canvas.rect(324, y, 10, 8, PALETTE["mint"])
        canvas.rect(336, y, length, 8, colour)
        y += 18

    # The cursor block on the last line.
    canvas.rect(324, y, 10, 8, PALETTE["mint"])
    canvas.rect(336, y, 12, 8, PALETTE["cream"])

    # The penguin on the right: a black body, a white belly and a beak.
    canvas.disc(790, 130, 52, PALETTE["ink"])
    canvas.rect(752, 148, 76, 68, PALETTE["ink"])
    canvas.disc(790, 156, 30, PALETTE["cream"])
    canvas.disc(774, 112, 13, PALETTE["cream"])
    canvas.disc(806, 112, 13, PALETTE["cream"])
    canvas.rect(770, 108, 7, 7, PALETTE["ink"])
    canvas.rect(803, 108, 7, 7, PALETTE["ink"])
    canvas.rect(778, 132, 24, 8, PALETTE["amber"])
    canvas.rect(766, 214, 20, 8, PALETTE["amber"])
    canvas.rect(796, 214, 20, 8, PALETTE["amber"])

    # The shelf under the terminal, with a keyboard on it.
    canvas.rect(300, 216, 400, 16, PALETTE["wall"])
    canvas.rect(300, 216, 400, 3, PALETTE["mid"])
    for index in range(12):
        canvas.rect(316 + index * 30, 200, 22, 14, PALETTE["grey"])

    return canvas


def cloudflare_cover():
    """A globe at the edge with the edge nodes lit around it."""
    canvas = Canvas(WIDTH, HEIGHT, PALETTE["night"])
    sky_gradient(canvas, (22, 30, 58), (12, 16, 34))

    # The globe on the left, drawn as a wireframe of latitude and
    # longitude lines on a dark sphere.
    cx, cy, radius = 200, 150, 96
    canvas.disc(cx, cy, radius, PALETTE["deep"])
    canvas.disc(cx, cy, radius - 8, (22, 32, 58))
    for step in range(-radius + 10, radius - 10, 14):
        # A latitude line: a chord that narrows towards the poles.
        half = int(math.sqrt(max(0, radius * radius - step * step)) * 0.92)
        canvas.rect(cx - half, cy + step, half * 2, 2, PALETTE["mid"])
    for step in range(-radius + 12, radius - 12, 18):
        # A longitude line: an ellipse whose width follows the curve.
        half = int(math.sqrt(max(0, radius * radius - step * step)) * 0.55)
        canvas.rect(cx - half, cy - radius + 14, half * 2, radius * 2 - 28, PALETTE["mid"])
    canvas.disc(cx, cy, radius, PALETTE["mid"])
    canvas.disc(cx, cy, radius - 4, (24, 34, 60))
    for step in range(-radius + 16, radius - 16, 20):
        half = int(math.sqrt(max(0, radius * radius - step * step)) * 0.55)
        canvas.rect(cx - half, cy - radius + 18, half * 2, radius * 2 - 36, PALETTE["wall"])
    canvas.disc(cx, cy, radius - 22, (22, 32, 58))

    # The lit edge nodes, placed around the globe and joined to it by
    # a line. This is the shape of the product: the code runs out here.
    nodes = [
        (cx - 150, 52),
        (cx + 132, 44),
        (cx - 168, 226),
        (cx + 158, 214),
        (cx + 42, 268),
    ]
    for x, y in nodes:
        canvas.line(cx, cy, x, y, PALETTE["mid"], 2)
    for index, (x, y) in enumerate(nodes):
        canvas.disc(x, y, 9, PALETTE["amber"])
        canvas.disc(x, y, 5, PALETTE["gold"])

    # The Worker, running at the edge: a small terminal card on the
    # right, with the orange of the platform on its edge.
    canvas.rect(360, 46, 480, 190, PALETTE["ink"])
    canvas.frame(360, 46, 480, 190, PALETTE["wall"], 4)
    canvas.rect(360, 46, 480, 6, PALETTE["amber"])
    canvas.rect(374, 66, 452, 156, (16, 22, 44))

    # The code on it: a handler, a binding and a response.
    code_rows = [
        (PALETTE["cream"], 26),
        (PALETTE["mint"], 34),
        (PALETTE["cream"], 20),
        (PALETTE["amber"], 42),
        (PALETTE["mint"], 30),
        (PALETTE["cream"], 36),
        (PALETTE["violet"], 24),
        (PALETTE["mint"], 40),
    ]
    y = 80
    for colour, length in code_rows:
        canvas.rect(388, y, 8, 8, PALETTE["mint"])
        canvas.rect(402, y, length, 8, colour)
        y += 17
    canvas.rect(388, y, 8, 8, PALETTE["amber"])

    # The bindings along the bottom: KV, D1 and R2 as three small
    # labelled blocks, which is what the course is about.
    labels = [(PALETTE["amber"], 370), (PALETTE["teal"], 560), (PALETTE["violet"], 750)]
    for colour, x in labels:
        canvas.rect(x, 252, 150, 40, PALETTE["wall"])
        canvas.rect(x, 252, 150, 5, colour)
        canvas.rect(x + 12, 268, 60, 10, colour)
        canvas.rect(x + 82, 268, 56, 10, PALETTE["grey"])
    return canvas


COVERS = {
    "networking": networking_cover,
    "support": support_cover,
    "linux": linux_cover,
    "cloudflare": cloudflare_cover,
}

# Every track on the catalog page needs a cover. The tracks without a
# scene of their own get the generic one, coloured by the accent the
# registry gives them.
GENERIC_COVERS = {
    "sql": PALETTE["sky"],
    "typescript": PALETTE["sky"],
    "node": PALETTE["mint"],
    "react": PALETTE["sky"],
    "django": PALETTE["mint"],
    "devops": PALETTE["violet"],
    "python": PALETTE["violet"],
    "ml-engineering": PALETTE["violet"],
    "llm-engineering": PALETTE["violet"],
    "mobile": PALETTE["amber"],
    "php": PALETTE["mint"],
    "java": PALETTE["rose"],
    "systems-c": PALETTE["teal"],
    "frontend": PALETTE["amber"],
    "tooling": PALETTE["sky"],
    "data-engineering": PALETTE["sky"],
    "cloud": PALETTE["amber"],
    "kubernetes": PALETTE["teal"],
    "security": PALETTE["rose"],
}


def main():
    os.makedirs(ART, exist_ok=True)
    for name, draw in COVERS.items():
        canvas = draw()
        grain(canvas, seed=sum(ord(c) for c in name) * 7919)
        webp_path = os.path.join(ART, "lab-" + name + ".webp")
        image = Image.frombytes("RGB", (canvas.width, canvas.height), bytes(
            byte for row in canvas.pixels for pixel in row for byte in pixel
        ))
        image.save(webp_path, "WEBP", quality=88, method=6)
        print("wrote " + os.path.relpath(webp_path, ROOT))
    for name, accent in GENERIC_COVERS.items():
        webp_path = os.path.join(ART, "lab-" + name + ".webp")
        if os.path.isfile(webp_path):
            continue
        canvas = generic_cover(accent, name)
        grain(canvas, seed=sum(ord(c) for c in name) * 7919)
        image = Image.frombytes("RGB", (canvas.width, canvas.height), bytes(
            byte for row in canvas.pixels for pixel in row for byte in pixel
        ))
        image.save(webp_path, "WEBP", quality=88, method=6)
        print("wrote " + os.path.relpath(webp_path, ROOT))


if __name__ == "__main__":
    main()
