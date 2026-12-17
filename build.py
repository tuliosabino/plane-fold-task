"""Gera o manifest.json a partir do template e do config.json (fora do git)."""
import json
from pathlib import Path

root = Path(__file__).parent
config = root / "config.json"
if not config.exists():
    raise SystemExit("config.json not found: copy config.example.json and set planeUrl")

url = json.loads(config.read_text())["planeUrl"].rstrip("/")
template = (root / "manifest.template.json").read_text()
(root / "manifest.json").write_text(template.replace("__PLANE_URL__", url))
print(f"manifest.json generated for {url}/*")
