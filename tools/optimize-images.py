"""Optional maintenance task. Install Pillow and run from any directory."""
from hashlib import sha256
from io import BytesIO
from pathlib import Path
import json
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
BACKUPS = ROOT / "cache" / "original-webp"
THUMBS = PUBLIC / "thumbs"
MANIFEST = ROOT / "tools" / "optimized-webp.json"
LIMIT = 1500


def encode(image, edge, quality):
    copy = image.copy()
    copy.thumbnail((edge, edge), Image.Resampling.LANCZOS)
    buf = BytesIO()
    copy.save(buf, "WEBP", quality=quality, method=6,
              icc_profile=image.info.get("icc_profile", b""))
    return buf.getvalue()


def write_manifest(entries):
    tmp = MANIFEST.with_suffix(".tmp")
    tmp.write_text(json.dumps(entries, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    tmp.replace(MANIFEST)


def optimize():
    THUMBS.mkdir(exist_ok=True)
    BACKUPS.mkdir(parents=True, exist_ok=True)
    previous = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
    current = {}
    saved = changed = generated = 0
    for path in sorted(PUBLIC.glob("*.webp")):
        data = path.read_bytes()
        digest = sha256(data).hexdigest()
        thumb = THUMBS / path.name
        specimen = path.stem not in {"blue", "art0", "art1", "art2", "art3"}
        known = previous.get(path.name) == digest
        if known and (not specimen or thumb.exists()):
            current[path.name] = digest
            continue
        with Image.open(BytesIO(data)) as source:
            if getattr(source, "is_animated", False):
                continue
            image = ImageOps.exif_transpose(source)
            if specimen:
                thumb.write_bytes(encode(image, 480, 80))
                generated += 1
            if not known and (len(data) > 180 * 1024 or max(image.size) > LIMIT):
                optimized = encode(image, LIMIT, 82)
                if len(optimized) < len(data) * 0.95:
                    backup = BACKUPS / (digest + ".webp")
                    if not backup.exists():
                        backup.write_bytes(data)
                    path.write_bytes(optimized)
                    saved += len(data) - len(optimized)
                    changed += 1
                    digest = sha256(optimized).hexdigest()
            current[path.name] = digest
        # 每张处理后记录指纹，中断后可继续，避免重复有损编码。
        previous[path.name] = digest
        write_manifest(previous)
    write_manifest(current)
    print(f"Optimized {changed}, saved {saved:,} bytes, generated {generated} thumbnails")


if __name__ == "__main__":
    optimize()
