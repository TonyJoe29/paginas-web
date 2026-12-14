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
    instructions = profile["developer_instructions"]
    require(marker in instructions, role)
    if role == "web_creative_director":
        require("Dirección creativa V0.4 · TRIAL" in instructions, "versión del director")
        require("Sin aprobación devuelve bloqueos" in instructions, "aprobación de BRAND")
        for marker in ("Fotografía real obligatoria", "BLOQUEADO", "PARCIAL", "PREPARADO",
                       "alta fidelidad", "Crítica visual", "decisión humana"):
            require(marker in instructions, f"Falta {marker} en el director")
    print(role, len(instructions), "caracteres")

docs = [creative / (name + ".md") for name in
        ("README", "WORKFLOW", "AGENT_SPEC", "TOOL_RADAR", "PROMPT_CODEX", "TEMPLATES")]
docs += [root / "AGENTS.md", root / "web/README.md", creative / "v1/RESULTADOS.md"]
docs += [creative / "v04" / "RESULTADOS.md", creative / "v04" / "PROTOCOLO.md",
         creative / "templates" / "DESIGN.md"]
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

for doc in ("WORKFLOW.md", "TEMPLATES.md", "templates/DESIGN.md"):
    body = read(creative / doc)
    for state in ("BLOQUEADO", "PARCIAL", "PREPARADO"):
        require(state in body, f"Falta {state} en {doc}")
    for obsolete in ("Sin recursos: tipografía", "Si no hace falta fotografía", "alternativa sin imágenes"):
        require(obsolete not in body, f"Excepción fotográfica obsoleta en {doc}")
require("web_creative_director V0.4" in read(root / "AGENTS.md"), "método base")

cases = read(creative / "v1/CASOS.md")
sections = re.split(r"^## ", cases, flags=re.M)[1:]
for brief in ("CLIENT_BRIEF R1", "CLIENT_BRIEF C1"):
    matches = [case for case in sections if case.partition("\n")[0].endswith(brief)]
    require(len(matches) == 1 and matches[0].partition("\n")[2].strip(), brief)
    print(matches[0].splitlines()[0], len(matches[0]), "caracteres")
print("OK · perfiles, enlaces, secuencia y plantillas")
