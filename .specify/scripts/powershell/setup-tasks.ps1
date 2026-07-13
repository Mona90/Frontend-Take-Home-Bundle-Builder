#!/usr/bin/env pwsh
# Seed tasks.md from the tasks template for the active feature and echo paths.
[CmdletBinding()]
param([switch]$Json)
$ErrorActionPreference = 'Stop'
. "$PSScriptRoot/common.ps1"

$paths = Get-FeaturePathsEnv
New-Item -ItemType Directory -Path $paths.FEATURE_DIR -Force | Out-Null

if (-not (Test-Path $paths.TASKS -PathType Leaf)) {
    $template = Resolve-Template -TemplateName 'tasks-template' -RepoRoot $paths.REPO_ROOT
    if ($template -and (Test-Path $template)) {
        $content = [System.IO.File]::ReadAllText($template)
        $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
        [System.IO.File]::WriteAllText($paths.TASKS, $content, $utf8NoBom)
    } else {
        New-Item -ItemType File -Path $paths.TASKS -Force | Out-Null
    }
}

if ($Json) {
    [PSCustomObject]@{
        FEATURE_SPEC = $paths.FEATURE_SPEC
        IMPL_PLAN    = $paths.IMPL_PLAN
        TASKS        = $paths.TASKS
        SPECS_DIR    = $paths.FEATURE_DIR
        BRANCH       = $paths.CURRENT_BRANCH
    } | ConvertTo-Json -Compress
} else {
    Write-Output "TASKS: $($paths.TASKS)"
    Write-Output "SPECS_DIR: $($paths.FEATURE_DIR)"
    Write-Output "BRANCH: $($paths.CURRENT_BRANCH)"
}
