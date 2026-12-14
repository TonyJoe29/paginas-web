"""Comprobación de solo lectura del control y constantes del ensayo Mazatlán V2."""
from hashlib import sha256
from pathlib import Path
import tomllib

root = Path(__file__).resolve().parents[3]
control = Path(__file__).with_name("control-v03.toml.txt")
control04 = root / "web/creative-director/v05/control-v04.toml.txt"
frozen = {
    control04: "2d5af8ca9a4e456089ace1d19916203f1eb29adff70aa5433935e06aabfba733",
    control: "557f4eed66acb44b07cb01b1fe8a9f7182164fba718aa81c4af1ae0b4dd647d0",
    root / ".codex/agents/web_brand_strategist.toml": "760352ab58f27138479034c7cca9fa1b418ba1dc223f24ba412904a0f85c6d76",
    root / "web/creative-director/PROMPT_CODEX.md": "e31759d3e6ff7399c8ab44d1023252375ac221c02156667f483a9573d8cdfcca",
    root / "web/creative-director/TOOL_RADAR.md": "c5d757d7a0e548817af7066947d65ddc83bc82cf4cddb6bcf6db01d77a60ec2e",
}
for path, expected in frozen.items():
    if sha256(path.read_bytes()).hexdigest() != expected:
        raise SystemExit(f"Revisar cambio antes del ensayo: {path.name}")
for path, version in [(control, "V0.3"), (control04, "V0.4")]:
    profile = tomllib.loads(path.read_text(encoding="utf-8"))
    if f"Dirección creativa {version} · TRIAL" not in profile["developer_instructions"]:
        raise SystemExit(f"Versión inesperada: {path.name}")
    print(version, sha256(path.read_bytes()).hexdigest())
print("OK · control, marca, prompt y radar")
