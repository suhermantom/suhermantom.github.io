#!/usr/bin/env python3
"""Beginner-friendly batch image converter: JPEG/PNG/TIFF/BMP(/HEIC) -> WebP.

Preserves subfolder taxonomy (e.g. raw_photos/Portraits/ -> webp_photos/Portraits/),
fixes phone/camera EXIF orientation, resizes large originals cleanly, saves
compressed .webp files (typically 90-97% smaller), and can optionally generate a
starter JSON manifest for your GitHub Pages gallery.

Install dependency once:
    pip install pillow
Optional iPhone HEIC support:
    pip install pillow-heif

Example usage:
    python convert_to_webp.py --input raw_photos --output assets/webp
    python convert_to_webp.py -i jpegs_for_web -o assets/webp --max-width 1800 --quality 82 --manifest photos.json
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from PIL import Image, ImageOps

try:
    import pillow_heif  # type: ignore

    pillow_heif.register_heif_opener()
    HEIC_SUPPORTED = True
except ImportError:
    HEIC_SUPPORTED = False

SUPPORTED_EXTS = {".jpg", ".jpeg", ".png", ".tif", ".tiff", ".bmp"}
if HEIC_SUPPORTED:
    SUPPORTED_EXTS.update({".heic", ".heif"})


def convert_folder(
    input_dir: Path,
    output_dir: Path,
    max_width: int = 1800,
    quality: int = 82,
    manifest_path: Path | None = None,
) -> int:
    if not input_dir.exists():
        print(f"Input folder not found: {input_dir}")
        return 1

    output_dir.mkdir(parents=True, exist_ok=True)
    files = sorted(
        p for p in input_dir.rglob("*")
        if p.is_file() and p.suffix.lower() in SUPPORTED_EXTS
    )
    if not files:
        exts = ", ".join(sorted(SUPPORTED_EXTS))
        print(f"No matching images ({exts}) found in {input_dir}")
        return 0

    total_before = 0
    total_after = 0
    manifest: list[dict[str, str]] = []

    for src in files:
        rel = src.relative_to(input_dir)
        dst = (output_dir / rel).with_suffix(".webp")
        dst.parent.mkdir(parents=True, exist_ok=True)

        with Image.open(src) as img:
            img = ImageOps.exif_transpose(img)
            if img.mode not in ("RGB", "RGBA"):
                img = img.convert("RGBA" if "A" in img.getbands() else "RGB")
            if max_width > 0 and max(img.size) > max_width:
                img.thumbnail((max_width, max_width), Image.Resampling.LANCZOS)
            img.save(dst, format="WEBP", quality=quality, method=6)

        before_b = src.stat().st_size
        after_b = dst.stat().st_size
        total_before += before_b
        total_after += after_b
        pct = (1.0 - after_b / before_b) * 100.0 if before_b else 0.0
        print(f"OK  {rel.as_posix()} -> {dst.as_posix()} ({before_b / 1024:.0f} KB -> {after_b / 1024:.0f} KB, -{pct:.1f}%)")

        category = rel.parts[0] if len(rel.parts) > 1 else "Featured"
        manifest.append({
            "src": dst.as_posix(),
            "category": category,
            "title": src.stem.replace("_", " ").replace("-", " "),
        })

    if manifest_path is not None:
        manifest_path.parent.mkdir(parents=True, exist_ok=True)
        manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
        print(f"\nManifest saved -> {manifest_path.as_posix()} ({len(manifest)} items)")

    saved_pct = (1.0 - total_after / total_before) * 100.0 if total_before else 0.0
    print(
        f"\nDone: {len(files)} images | "
        f"{total_before / (1024 * 1024):.2f} MB -> {total_after / (1024 * 1024):.2f} MB "
        f"(-{saved_pct:.1f}% saved)"
    )
    return 0


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Convert JPEG/PNG/TIFF/BMP(/HEIC) folders into web-ready WebP files."
    )
    parser.add_argument(
        "-i", "--input", type=Path, default=Path("raw_photos"),
        help="Folder containing original JPEGs/PNGs (default: raw_photos)",
    )
    parser.add_argument(
        "-o", "--output", type=Path, default=Path("assets/webp"),
        help="Destination folder for compressed .webp files (default: assets/webp)",
    )
    parser.add_argument(
        "--max-width", type=int, default=1800,
        help="Resize longest edge to at most N pixels; 0 disables resizing (default: 1800)",
    )
    parser.add_argument(
        "-q", "--quality", type=int, default=82,
        help="WebP compression quality 1-100 (default: 82)",
    )
    parser.add_argument(
        "--manifest", type=Path, default=None,
        help="Optional output path for starter JSON manifest (e.g. photo_manifest.json)",
    )
    return parser.parse_args()


if __name__ == "__main__":
    args = parse_args()
    raise SystemExit(
        convert_folder(
            input_dir=args.input,
            output_dir=args.output,
            max_width=args.max_width,
            quality=args.quality,
            manifest_path=args.manifest,
        )
    )
