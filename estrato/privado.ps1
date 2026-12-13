param([string]$PDF = "$HOME/Downloads/PORTAFOLIO LEONARDO VILLANUEVA.pdf")
$ErrorActionPreference = 'Stop'
if ((Get-FileHash -LiteralPath $PDF).Hash -ne 'FAC701B3A4AB4201F3B54D98A94EAA369324E01683F1C59E5CE7837293BD5AD6') { throw 'PDF distinto del revisado' }
$target = Join-Path $env:LOCALAPPDATA 'EstratoPrivado'
$python = "$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe"
if (!(Test-Path $python)) { $python = 'python' }
New-Item -ItemType Directory -Path "$target/dist/img" -Force | Out-Null
foreach ($p in 3..8) {
  $stem = "$target/dist/img/casa-$p"
  pdftoppm -f $p -l $p -singlefile -scale-to 2400 "$PDF" "$stem"
  if ($LASTEXITCODE) { throw 'Error al leer el PDF' }
  & $python -c "import sys; from PIL import Image; s=sys.argv[1]; Image.open(s+'.ppm').save(s+'.webp',quality=92,method=3)" "$stem"
  if ($LASTEXITCODE) { throw 'Error al convertir la imagen' }
  Remove-Item -LiteralPath "$stem.ppm"
}
Copy-Item -Path "$PSScriptRoot/dist/*" -Destination "$target/dist" -Recurse -Force
Copy-Item -LiteralPath "$PSScriptRoot/server.mjs" -Destination $target -Force
$file = "$target/dist/index.html"
$html = [IO.File]::ReadAllText($file)
if (!$html.Contains('img/casa-3.svg')) { throw 'Falta el visor en dist' }
$html = $html.Replace('img/casa-3.svg','img/casa-3.webp') -replace '(<span id="casa-credito">)[^<]+', '$1Portafolio de Leonardo Villanueva, pp. 3 a 8 · Copia privada, no distribuir'
[IO.File]::WriteAllText($file,$html,[Text.UTF8Encoding]::new($false))
Write-Output "Copia privada disponible en $target"
