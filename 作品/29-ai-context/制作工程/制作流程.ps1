param(
    [string]$Python,
    [string]$Browser,
    [ValidateRange(1, 8)][int]$Workers = 6,
    [switch]$RebuildVoice,
    [switch]$CheckOnly
)

$ErrorActionPreference = 'Stop'
if (-not $Python) {
    $bundledPython = Join-Path $env:USERPROFILE '.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe'
    $Python = if (Test-Path -LiteralPath $bundledPython) { $bundledPython } else { 'python' }
}

function Invoke-Step {
    param([string]$Label, [string]$Program, [string[]]$Arguments)
    Write-Host "`n$Label"
    & $Program @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$Label 失败（退出码 $LASTEXITCODE）。" }
}

$previousBrowser = $env:HYPERFRAMES_BROWSER_PATH
$previousProducerBrowser = $env:PRODUCER_HEADLESS_SHELL_PATH
$previousEncoding = $env:PYTHONIOENCODING
Push-Location -LiteralPath $PSScriptRoot
try {
    $env:PYTHONIOENCODING = 'utf-8'
    if (-not (Test-Path -LiteralPath 'node_modules/playwright/package.json')) {
        Invoke-Step '安装项目依赖' 'npm.cmd' @('ci')
    }
    if ($Browser) { $env:HYPERFRAMES_BROWSER_PATH = $Browser }
    $browserExe = & $Python -c 'import sys; sys.path.insert(0,"scripts"); from render_local import pick_browser; print(pick_browser(None))'
    if ($LASTEXITCODE -ne 0 -or -not $browserExe) { throw '找不到可用的 Chromium Headless Shell，可通过 -Browser 指定。' }
    $env:HYPERFRAMES_BROWSER_PATH = $browserExe
    $env:PRODUCER_HEADLESS_SHELL_PATH = $browserExe

    if ($RebuildVoice) {
        Invoke-Step '合成逐句旁白并测量时间轴' $Python @('scripts/build_audio_timeline.py','--storyboard','storyboard.json','--work-dir','.','--public-dir','.','--timeline-dir','data')
    } else {
        Invoke-Step '确认时间轴使用的是当前文案' $Python @('-c', 'import json,pathlib; read=lambda p:json.loads(pathlib.Path(p).read_text(encoding="utf-8-sig")); current=[(s["id"],s["lines"]) for s in read("storyboard.json")]; rendered=[(s["id"],[c["text"] for c in s["lines"]]) for s in read("timeline.json")["scenes"]]; assert current==rendered, "Storyboard and audio differ. Run with -RebuildVoice."')
    }

    $runFolder = Join-Path 'output' ("候选-{0}" -f (Get-Date -Format 'yyyyMMdd-HHmmss-fff'))
    Invoke-Step '校验逐句时序并导出字幕' $Python @('scripts/audit_timeline.py','--timeline','timeline.json','--public-dir','.','--output-dir',$runFolder,'--name','AI上下文科普')
    Invoke-Step '混合旁白、配乐和音效' $Python @('scripts/assemble.py')
    Invoke-Step '构建画面' 'node' @('build.mjs')
    Invoke-Step '检查关键帧和对白位置' 'node' @('check-frames.mjs')

    $renderArgs = @('scripts/render_local.py','--project','.','--workers',"$Workers",'--browser',$browserExe)
    if ($CheckOnly) {
        Invoke-Step '检查浏览器合成' $Python ($renderArgs + '--check-only')
    } else {
        $video = Join-Path $runFolder 'AI上下文科普候选成片.mp4'
        Invoke-Step '渲染候选成片' $Python ($renderArgs + @('--output',$video))
        Invoke-Step '校验整片解码、规格和逐句音轨' $Python @('scripts/verify.py',$video,'--report-dir',$runFolder)
    }
    Write-Host "`n产物位置 $((Resolve-Path -LiteralPath $runFolder).Path)"
} finally {
    $env:HYPERFRAMES_BROWSER_PATH = $previousBrowser
    $env:PRODUCER_HEADLESS_SHELL_PATH = $previousProducerBrowser
    $env:PYTHONIOENCODING = $previousEncoding
    Pop-Location
}
