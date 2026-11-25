"""Sinh ảnh avatar WebP tối ưu và bộ ảnh Open Graph PNG 1200x630."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "static" / "img"
OG_DIR = IMG_DIR / "og"
OG_DIR.mkdir(parents=True, exist_ok=True)

FONT_BOLD = "C:/Windows/Fonts/segoeuib.ttf"
FONT_SEMIBOLD = "C:/Windows/Fonts/seguisb.ttf"
FONT_REGULAR = "C:/Windows/Fonts/segoeui.ttf"


def convert_avatars() -> None:
    real_src = IMG_DIR / "avatar-real.jpg"
    if real_src.exists():
        with Image.open(real_src) as im:
            im = im.convert("RGB").resize((480, 640), Image.Resampling.LANCZOS)
            im.save(IMG_DIR / "avatar-real.webp", "WEBP", quality=84, method=6)

    pixel_src = IMG_DIR / "avatar.png"
    if pixel_src.exists():
        with Image.open(pixel_src) as im:
            im = im.convert("RGBA").resize((256, 256), Image.Resampling.LANCZOS)
            im.save(IMG_DIR / "avatar.webp", "WEBP", quality=90, method=6)


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        bbox = draw.textbbox((0, 0), candidate, font=font)
        if bbox[2] - bbox[0] <= max_width or not current:
            current = candidate
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def draw_gradient_bg(width: int, height: int) -> Image.Image:
    base = Image.new("RGB", (width, height))
    pixels = base.load()
    c1 = (15, 23, 42)   # #0f172a
    c2 = (30, 41, 59)   # #1e293b
    for y in range(height):
        t_y = y / max(1, height - 1)
        for x in range(width):
            t_x = x / max(1, width - 1)
            t = 0.6 * t_x + 0.4 * t_y
            # Vùng sáng nhẹ ở 2 góc tạo chiều sâu
            r = int(c1[0] + (c2[0] - c1[0]) * t)
            g = int(c1[1] + (c2[1] - c1[1]) * t)
            b = int(c1[2] + (c2[2] - c1[2]) * t)
            pixels[x, y] = (r, g, b)
    return base


def draw_og_card(
    out_path: Path,
    kicker: str,
    title: str,
    subtitle: str,
    tags: list[str],
    accent_color: tuple[int, int, int] = (56, 189, 248),
) -> None:
    width, height = 1200, 630
    img = draw_gradient_bg(width, height).convert("RGBA")

    overlay = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    # Vòng tròn glow trang trí
    od.ellipse((820, -140, 1340, 380), fill=(37, 99, 235, 36))
    od.ellipse((-120, 340, 360, 820), fill=(6, 182, 212, 28))
    # Thẻ kính trung tâm
    od.rounded_rectangle((68, 68, 1132, 562), radius=30, fill=(24, 35, 58, 225), outline=(59, 91, 152, 210), width=2)
    # Thanh nhấn bên trái thẻ
    od.rounded_rectangle((68, 128, 76, 502), radius=4, fill=(*accent_color, 255))
    img = Image.alpha_composite(img, overlay)

    draw = ImageDraw.Draw(img)

    # Nhúng avatar nhỏ ở góc trên phải
    avatar_path = IMG_DIR / "avatar.png"
    if avatar_path.exists():
        with Image.open(avatar_path) as av:
            av = av.convert("RGBA").resize((92, 92), Image.Resampling.LANCZOS)
            mask = Image.new("L", (92, 92), 0)
            ImageDraw.Draw(mask).rounded_rectangle((0, 0, 92, 92), radius=22, fill=255)
            img.paste(av, (996, 110), mask)

    f_domain = ImageFont.truetype(FONT_BOLD, 25)
    f_kicker = ImageFont.truetype(FONT_SEMIBOLD, 22)
    f_title = ImageFont.truetype(FONT_BOLD, 50 if len(title) < 42 else 44)
    f_sub = ImageFont.truetype(FONT_REGULAR, 26)
    f_tag = ImageFont.truetype(FONT_SEMIBOLD, 21)

    # Header trái
    draw.text((120, 112), "manhddm.github.io", font=f_domain, fill=accent_color)
    draw.text((120, 148), kicker, font=f_kicker, fill=(148, 163, 184))

    # Tiêu đề chính (tối đa 2 dòng)
    title_lines = wrap_text(draw, title, f_title, max_width=840)[:2]
    y_cursor = 212
    for line in title_lines:
        draw.text((120, y_cursor), line, font=f_title, fill=(248, 250, 252))
        y_cursor += 64

    # Phụ đề
    sub_lines = wrap_text(draw, subtitle, f_sub, max_width=940)[:2]
    y_cursor += 14
    for line in sub_lines:
        draw.text((120, y_cursor), line, font=f_sub, fill=(203, 213, 225))
        y_cursor += 36

    # Pills tags ở đáy thẻ
    x_cursor = 120
    tag_y = 468
    for tag in tags:
        label = f"#{tag}"
        bbox = draw.textbbox((0, 0), label, font=f_tag)
        tw = bbox[2] - bbox[0]
        pill_w = tw + 36
        draw.rounded_rectangle(
            (x_cursor, tag_y, x_cursor + pill_w, tag_y + 44),
            radius=22,
            fill=(30, 58, 110),
            outline=(71, 112, 185),
            width=1,
        )
        draw.text((x_cursor + 18, tag_y + 8), label, font=f_tag, fill=(191, 219, 254))
        x_cursor += pill_w + 14

    # Tác giả bên phải dưới
    author_text = "Đồng Đức Mạnh"
    abox = draw.textbbox((0, 0), author_text, font=f_kicker)
    draw.text((1088 - (abox[2] - abox[0]), 477), author_text, font=f_kicker, fill=(255, 166, 1))

    img.convert("RGB").save(out_path, "PNG", optimize=True)


def main() -> None:
    convert_avatars()

    draw_og_card(
        IMG_DIR / "social-card.png",
        kicker="Unity & C# Game Developer — Blog & Portfolio",
        title="Đồng Đức Mạnh (Manhddm)",
        subtitle="Thiết kế kiến trúc game dễ mở rộng, lập trình C# & tối ưu từng khung hình.",
        tags=["Unity", "CSharp", "CleanArchitecture", "UniTask"],
        accent_color=(56, 189, 248),
    )

    draw_og_card(
        OG_DIR / "dependency-injection-trong-unity.png",
        kicker="Kiến trúc Unity thực chiến • Phần 1",
        title="Dependency Injection trong Unity: Viết code dễ thay, dễ test",
        subtitle="Tách phụ thuộc khỏi Singleton, inject cho MonoBehaviour và viết Unit Test không cần framework.",
        tags=["Unity", "DependencyInjection", "CleanCode", "NUnit"],
        accent_color=(96, 165, 250),
    )

    draw_og_card(
        OG_DIR / "unitask-coroutine.png",
        kicker="Kiến trúc Unity thực chiến • Phần 2",
        title="Tạm biệt Coroutine: Làm quen với UniTask trong Unity",
        subtitle="Xử lý bất đồng bộ zero-allocation trên PlayerLoop với CancellationToken & PlayerLoopTiming.",
        tags=["Unity", "UniTask", "AsyncAwait", "Performance"],
        accent_color=(34, 211, 238),
    )


if __name__ == "__main__":
    main()
