"""Control documental local. Python 3.11 o posterior, sin red ni escritura."""
import re
import tomllib
from pathlib import Path

creative = Path(__file__).resolve().parents[1]
root = creative.parents[1]
agents = root / ".codex" / "agents"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def read(path):
    return path.read_text(encoding="utf-8")


for path in agents.glob("*.toml"):
    require(tomllib.loads(read(path))["name"] == path.stem, path)

for role, marker in (("web_brand_strategist", "Estrategia de marca V1.0 · TRIAL"),
                     ("web_creative_director", "contrato BRAND 1")):
    profile = tomllib.loads(read(agents / (role + ".toml")))
    require(profile["sandbox_mode"] == "read-only", role)
    require(profile["features"] == dict.fromkeys(
        ("shell_tool", "apps", "plugins", "memories", "request_permissions_tool"), False), role)
    require(marker in profile["developer_instructions"], role)
    print(role, len(profile["developer_instructions"]), "caracteres")

docs = [creative / (name + ".md") for name in
        ("README", "WORKFLOW", "AGENT_SPEC", "TOOL_RADAR", "PROMPT_CODEX", "TEMPLATES")]
docs += [root / "AGENTS.md", root / "web/README.md", creative / "v1/RESULTADOS.md"]
for doc in docs:
    for link in re.findall(r"\]\(([^)]+)\)", read(doc)):
        if link.startswith("https://"):
            continue
        relative, _, anchor = link.partition("#")
        target = (doc.parent / relative).resolve() if relative else doc
        require(target.is_relative_to(root) and target.exists(), link)
        if anchor:
            headings = re.findall(r"^#+ (.+)$", read(target), flags=re.M)
            require(anchor in [h.lower().replace(" ", "-") for h in headings], link)

flow = read(creative / "WORKFLOW.md")
require(re.findall(r"^\| (\d+)\.", flow, re.M) == [str(i) for i in range(1, 12)], "secuencia")
for name in ("CLIENT_BRIEF.md", "BRAND.md", "DESIGN.md"):
    require(name in flow and name in read(creative / "PROMPT_CODEX.md"), name)
    require(read(creative / "templates" / name).startswith("# "), name)

cases = read(creative / "v1/CASOS.md")
for case in re.split(r"^## ", cases, flags=re.M)[1:]:
    if case.startswith(("Reparación", "Cine")):
        print(case.splitlines()[0], len(case), "caracteres")
print("OK · perfiles, enlaces, secuencia y plantillas")
