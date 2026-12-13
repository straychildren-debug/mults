"""Reassemble the original PDFs and MP4s without a network connection."""
from pathlib import Path
import hashlib
import json
import tempfile

ROOT = Path(__file__).resolve().parent

def restore():
    manifest = json.loads((ROOT / "media-parts/manifest.json").read_text(encoding="utf-8"))
    for name, info in manifest.items():
        dest = ROOT / name
        if dest.exists():
            if hashlib.sha256(dest.read_bytes()).hexdigest() != info["sha256"]:
                raise SystemExit(f"Local file differs. Move it to a safe place before restoring: {name}")
            print("Verified", name)
            continue
        dest.parent.mkdir(parents=True, exist_ok=True)
        digest = hashlib.sha256()
        with tempfile.TemporaryDirectory(dir=dest.parent) as temp:
            path = Path(temp) / "assembled"
            with path.open("wb") as stream:
                for part in info["parts"]:
                    data = (ROOT / part).read_bytes()
                    digest.update(data)
                    stream.write(data)
            if digest.hexdigest() != info["sha256"]:
                raise SystemExit(f"Checksum mismatch: {name}")
            path.replace(dest)
        print("Restored", name)

if __name__ == "__main__":
    restore()
