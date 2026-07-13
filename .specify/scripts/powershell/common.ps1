#!/usr/bin/env pwsh
# Minimal, self-contained Spec Kit helpers for this project.
# Repo root is resolved via SPECIFY_INIT_DIR (explicit override) or by
# searching upward for a .specify/ directory. Feature context is persisted
# in .specify/feature.json so it survives across separate shell invocations.

function Find-SpecifyRoot {
    param([string]$StartDir = (Get-Location).Path)
    $resolved = Resolve-Path -LiteralPath $StartDir -ErrorAction SilentlyContinue
    $current = if ($resolved) { $resolved.Path } else { $null }
    if (-not $current) { return $null }
    while ($true) {
        if (Test-Path -LiteralPath (Join-Path $current ".specify") -PathType Container) { return $current }
        $parent = Split-Path $current -Parent
        if ([string]::IsNullOrEmpty($parent) -or $parent -eq $current) { return $null }
        $current = $parent
    }
}

function Get-RepoRoot {
    if ($env:SPECIFY_INIT_DIR) {
        $initDir = $env:SPECIFY_INIT_DIR
        if (-not [System.IO.Path]::IsPathRooted($initDir)) { $initDir = Join-Path (Get-Location).Path $initDir }
        $resolved = Resolve-Path -LiteralPath $initDir -ErrorAction SilentlyContinue
        if (-not $resolved -or -not (Test-Path -LiteralPath $resolved.Path -PathType Container)) {
            [Console]::Error.WriteLine("ERROR: SPECIFY_INIT_DIR does not point to an existing directory: $($env:SPECIFY_INIT_DIR)")
            exit 1
        }
        # PS 5.1 (.NET Framework) lacks Path.TrimEndingDirectorySeparator; trim manually.
        $initRoot = $resolved.Path
        if ($initRoot.Length -gt 3) { $initRoot = $initRoot.TrimEnd('\', '/') }
        if (-not (Test-Path -LiteralPath (Join-Path $initRoot '.specify') -PathType Container)) {
            [Console]::Error.WriteLine("ERROR: SPECIFY_INIT_DIR is not a Spec Kit project (no .specify/): $initRoot")
            exit 1
        }
        return $initRoot
    }
    $root = Find-SpecifyRoot
    if ($root) { return $root }
    return (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot "../../..")).Path
}

function Get-CurrentBranch {
    if ($env:SPECIFY_FEATURE) { return $env:SPECIFY_FEATURE }
    return ""
}

function Save-FeatureJson {
    param(
        [Parameter(Mandatory = $true)][string]$RepoRoot,
        [Parameter(Mandatory = $true)][string]$FeatureDirectory
    )
    $prefix = $RepoRoot + [System.IO.Path]::DirectorySeparatorChar
    if ($FeatureDirectory.StartsWith($prefix, [System.StringComparison]::OrdinalIgnoreCase)) {
        $FeatureDirectory = $FeatureDirectory.Substring($prefix.Length)
    }
    $specifyDir = Join-Path $RepoRoot '.specify'
    if (-not (Test-Path -LiteralPath $specifyDir -PathType Container)) { New-Item -ItemType Directory -Path $specifyDir -Force | Out-Null }
    $fjPath = Join-Path $specifyDir 'feature.json'
    $json = @{ feature_directory = $FeatureDirectory } | ConvertTo-Json -Compress
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($fjPath, $json, $utf8NoBom)
}

function Get-FeaturePathsEnv {
    $repoRoot = Get-RepoRoot
    $currentBranch = Get-CurrentBranch
    $featureJson = Join-Path $repoRoot '.specify/feature.json'
    if ($env:SPECIFY_FEATURE_DIRECTORY) {
        $featureDir = $env:SPECIFY_FEATURE_DIRECTORY
        if (-not [System.IO.Path]::IsPathRooted($featureDir)) { $featureDir = Join-Path $repoRoot $featureDir }
        Save-FeatureJson -RepoRoot $repoRoot -FeatureDirectory $env:SPECIFY_FEATURE_DIRECTORY
    } elseif (Test-Path $featureJson) {
        $cfg = Get-Content -LiteralPath $featureJson -Raw | ConvertFrom-Json
        if (-not $cfg.feature_directory) {
            [Console]::Error.WriteLine("ERROR: feature_directory missing from .specify/feature.json")
            exit 1
        }
        $featureDir = $cfg.feature_directory
        if (-not [System.IO.Path]::IsPathRooted($featureDir)) { $featureDir = Join-Path $repoRoot $featureDir }
    } else {
        [Console]::Error.WriteLine("ERROR: No feature context. Run /speckit-specify first to create .specify/feature.json.")
        exit 1
    }
    [PSCustomObject]@{
        REPO_ROOT      = $repoRoot
        CURRENT_BRANCH = $currentBranch
        FEATURE_DIR    = $featureDir
        FEATURE_SPEC   = Join-Path $featureDir 'spec.md'
        IMPL_PLAN      = Join-Path $featureDir 'plan.md'
        TASKS          = Join-Path $featureDir 'tasks.md'
        RESEARCH       = Join-Path $featureDir 'research.md'
        DATA_MODEL     = Join-Path $featureDir 'data-model.md'
        QUICKSTART     = Join-Path $featureDir 'quickstart.md'
        CONTRACTS_DIR  = Join-Path $featureDir 'contracts'
    }
}

function Resolve-Template {
    param(
        [Parameter(Mandatory = $true)][string]$TemplateName,
        [Parameter(Mandatory = $true)][string]$RepoRoot
    )
    $core = Join-Path $RepoRoot ".specify/templates/$TemplateName.md"
    if (Test-Path $core) { return $core }
    return $null
}

function Test-FileExists {
    param([string]$Path, [string]$Description)
    if (Test-Path -Path $Path -PathType Leaf) { Write-Output "  [OK] $Description"; return $true }
    else { Write-Output "  [FAIL] $Description"; return $false }
}

function Test-DirHasFiles {
    param([string]$Path, [string]$Description)
    if ((Test-Path -Path $Path -PathType Container) -and (Get-ChildItem -Path $Path -ErrorAction SilentlyContinue | Where-Object { -not $_.PSIsContainer } | Select-Object -First 1)) {
        Write-Output "  [OK] $Description"; return $true
    } else { Write-Output "  [FAIL] $Description"; return $false }
}
