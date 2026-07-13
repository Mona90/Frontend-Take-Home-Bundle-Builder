#!/usr/bin/env pwsh
# Create a new feature: allocates specs/NNN-<short-name>/, seeds spec.md from
# the template, and records the active feature in .specify/feature.json.
[CmdletBinding()]
param(
    [switch]$Json,
    [switch]$AllowExistingBranch,
    [string]$ShortName,
    [long]$Number = 0,
    [Parameter(Position = 0, ValueFromRemainingArguments = $true)][string[]]$FeatureDescription
)
$ErrorActionPreference = 'Stop'
. "$PSScriptRoot/common.ps1"

if (-not $FeatureDescription -or $FeatureDescription.Count -eq 0) {
    Write-Error "Usage: create-new-feature.ps1 [-Json] [-ShortName <name>] [-Number N] <feature description>"
    exit 1
}
$featureDesc = ($FeatureDescription -join ' ').Trim()
if ([string]::IsNullOrWhiteSpace($featureDesc)) { Write-Error "Feature description cannot be empty"; exit 1 }

function ConvertTo-CleanBranchName {
    param([string]$Name)
    return $Name.ToLower() -replace '[^a-z0-9]', '-' -replace '-{2,}', '-' -replace '^-', '' -replace '-$', ''
}

$repoRoot = Get-RepoRoot
Set-Location $repoRoot
$specsDir = Join-Path $repoRoot 'specs'
New-Item -ItemType Directory -Path $specsDir -Force | Out-Null

if ($ShortName) {
    $branchSuffix = ConvertTo-CleanBranchName -Name $ShortName
} else {
    $clean = ConvertTo-CleanBranchName -Name $featureDesc
    $branchSuffix = (($clean -split '-') | Where-Object { $_ } | Select-Object -First 4) -join '-'
}

if ($Number -eq 0) {
    [long]$highest = 0
    Get-ChildItem -Path $specsDir -Directory -ErrorAction SilentlyContinue | ForEach-Object {
        if ($_.Name -match '^(\d{3,})-') {
            [long]$n = 0
            if ([long]::TryParse($matches[1], [ref]$n) -and $n -gt $highest) { $highest = $n }
        }
    }
    $Number = $highest + 1
}
$featureNum = ('{0:000}' -f $Number)
$branchName = "$featureNum-$branchSuffix"
$featureDir = Join-Path $specsDir $branchName
$specFile = Join-Path $featureDir 'spec.md'

if ((Test-Path -LiteralPath $featureDir -PathType Container) -and -not $AllowExistingBranch) {
    Write-Error "Feature directory '$featureDir' already exists. Use -AllowExistingBranch or a different -ShortName/-Number."
    exit 1
}

New-Item -ItemType Directory -Path $featureDir -Force | Out-Null
if (-not (Test-Path -PathType Leaf $specFile)) {
    $template = Resolve-Template -TemplateName 'spec-template' -RepoRoot $repoRoot
    if ($template -and (Test-Path $template)) {
        $content = [System.IO.File]::ReadAllText($template)
        $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
        [System.IO.File]::WriteAllText($specFile, $content, $utf8NoBom)
    } else {
        New-Item -ItemType File -Path $specFile -Force | Out-Null
    }
}

Save-FeatureJson -RepoRoot $repoRoot -FeatureDirectory $featureDir
$env:SPECIFY_FEATURE = $branchName
$env:SPECIFY_FEATURE_DIRECTORY = $featureDir

if ($Json) {
    [PSCustomObject]@{ BRANCH_NAME = $branchName; SPEC_FILE = $specFile; FEATURE_NUM = $featureNum } | ConvertTo-Json -Compress
} else {
    Write-Output "BRANCH_NAME: $branchName"
    Write-Output "SPEC_FILE: $specFile"
    Write-Output "FEATURE_NUM: $featureNum"
}
