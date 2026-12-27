<#
.SYNOPSIS
  Generates data\catalog.json and data\catalog.js (and icons/images under assets\) for the site.

.DESCRIPTION
  Library manifests are read from
    (a) <site>\catalog\*.json   (files starting with "_" and groups.json are ignored)
    (b) <CatalogRepository>\*\cws-site.json   (auto-discovered)
  Same id in both: the site manifest wins.
  Components come from the Register unit of each library, so new components appear by themselves.
  A library whose folder is missing or whose manifest is bad is reported as a warning and its
  previous entry from data\catalog.json is kept.

.PARAMETER CatalogRepository
  Default: env BDSCatalogRepository, else <Documents>\Embarcadero\Studio\<newest version>\CatalogRepository.
#>
[CmdletBinding()]
param(
    [string]$CatalogRepository
)

$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 2.0
Add-Type -AssemblyName System.Drawing

$SiteRoot   = Split-Path -Parent $PSScriptRoot
$CatalogDir = Join-Path $SiteRoot 'catalog'
$DataDir    = Join-Path $SiteRoot 'data'
$AssetsDir  = Join-Path $SiteRoot 'assets'
$Utf8NoBom  = New-Object System.Text.UTF8Encoding($false)

$script:WarnCount = 0
function Warn([string]$msg) { $script:WarnCount++; Write-Warning $msg }

# ---------------------------------------------------------------- helpers
function Resolve-CatalogRepository([string]$explicit) {
    if ($explicit) { return $explicit }
    if ($env:BDSCatalogRepository) { return $env:BDSCatalogRepository }
    $studio = Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'Embarcadero\Studio'
    if (Test-Path -LiteralPath $studio) {
        $vers = @(Get-ChildItem -LiteralPath $studio -Directory |
            Where-Object { $_.Name -match '^\d+(\.\d+)*$' } |
            Sort-Object { [version]$_.Name } -Descending)
        foreach ($v in $vers) {
            $c = Join-Path $v.FullName 'CatalogRepository'
            if (Test-Path -LiteralPath $c) { return $c }
        }
    }
    return (Join-Path $studio 'CatalogRepository')
}

function Read-Text([string]$path) { [IO.File]::ReadAllText($path, [Text.Encoding]::UTF8) }

function Write-Utf8([string]$path, [string]$text) {
    $dir = Split-Path -Parent $path
    if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
    [IO.File]::WriteAllText($path, $text, $Utf8NoBom)
}

# value of a property of a PSCustomObject (JSON), or $null
function Get-Prop($obj, [string]$name) {
    if ($null -eq $obj) { return $null }
    $p = $obj.PSObject.Properties[$name]
    if ($null -eq $p) { return $null }
    return $p.Value
}

# pl/en pair {pl,en} -> hashtable; missing side taken from the other when $fill
function Get-Pair($obj, [bool]$fill) {
    $pl = [string](Get-Prop $obj 'pl'); $en = [string](Get-Prop $obj 'en')
    if ($fill) { if (-not $pl) { $pl = $en }; if (-not $en) { $en = $pl } }
    return [ordered]@{ pl = $pl; en = $en }
}

function Get-StringArray($v) {
    $l = New-Object System.Collections.Generic.List[string]
    if ($null -ne $v) { foreach ($x in @($v)) { $l.Add([string]$x) } }
    return ,$l.ToArray()
}

function ConvertTo-Slash([string]$p) { $p.Replace('\', '/') }

# Removes {..}, (*..*) and // comments but keeps 'string' literals intact.
function Remove-PascalComments([string]$text) {
    $pat = "'(?:[^']|'')*'|\{[^}]*\}|\(\*.*?\*\)|//[^\r\n]*"
    $rx = New-Object System.Text.RegularExpressions.Regex($pat, [System.Text.RegularExpressions.RegexOptions]::Singleline)
    return $rx.Replace($text, { param($m) if ($m.Value[0] -eq "'") { $m.Value } else { ' ' } })
}

function Get-Anchor([string]$heading) {
    $s = $heading.Trim().ToLowerInvariant()
    $s = [regex]::Replace($s, '[^\p{L}\p{N}_\- ]', '')
    return $s.Replace(' ', '-')
}

function Clear-Markdown([string]$s) {
    $s = [regex]::Replace($s, '!\[[^\]]*\]\([^)]*\)', '')
    $s = [regex]::Replace($s, '\[([^\]]*)\]\([^)]*\)', '$1')
    $s = [regex]::Replace($s, '<[^>]+>', '')
    $s = $s.Replace('`', '')
    $s = [regex]::Replace($s, '\*\*|__|\*', '')
    $s = [regex]::Replace($s, '\s+', ' ')
    return $s.Trim()
}

function Get-FirstSentence([string]$md) {
    $s = Clear-Markdown $md
    if (-not $s) { return '' }
    $first = [regex]::Split($s, '(?<=[.!?])\s+(?=[A-Z\u0141\u015A\u017B\u0179\u0106\u0143\u00D3\u0104\u0118"\u201E])')[0]
    if ($first.Length -gt 200) {
        $cut = $first.Substring(0, 200)
        $sp = $cut.LastIndexOf(' ')
        if ($sp -gt 100) { $cut = $cut.Substring(0, $sp) }
        $first = $cut.TrimEnd(' ', ',', ';', ':') + [string][char]0x2026
    }
    return $first
}

# ---------------------------------------------------------------- Pascal / README parsing
function Get-RegisteredClasses([string]$regText) {
    $t = Remove-PascalComments $regText
    $consts = @{}
    foreach ($m in [regex]::Matches($t, "(?m)\b([A-Za-z_]\w*)\s*=\s*'([^']*)'\s*;")) { $consts[$m.Groups[1].Value] = $m.Groups[2].Value }
    $list = New-Object System.Collections.Generic.List[object]
    $rx = "(?is)\bRegister(?:Vcl)?Components\s*\(\s*(?:'((?:[^']|'')*)'|([A-Za-z_]\w*))\s*,\s*\[(.*?)\]\s*\)"
    foreach ($m in [regex]::Matches($t, $rx)) {
        if ($m.Groups[1].Success) { $page = $m.Groups[1].Value.Replace("''", "'") }
        elseif ($consts.ContainsKey($m.Groups[2].Value)) { $page = $consts[$m.Groups[2].Value] }
        else { Warn "Register unit: unknown page constant '$($m.Groups[2].Value)' - skipped."; continue }
        foreach ($c in $m.Groups[3].Value.Split(',')) {
            $c = $c.Trim()
            if ($c -match '^T\w+$') { $list.Add([pscustomobject]@{ Page = $page; Class = $c }) }
        }
    }
    return ,$list.ToArray()
}

function Get-UnitIndex([string]$folder) {
    $idx = @{}
    $files = Get-ChildItem -LiteralPath $folder -Recurse -Filter *.pas -File |
        Where-Object { $_.FullName -notmatch '\\(__history|__recovery|Demo|Lib|Win32|Win64)\\' } | Sort-Object FullName
    foreach ($f in $files) {
        $t = Remove-PascalComments (Read-Text $f.FullName)
        foreach ($m in [regex]::Matches($t, '(?m)^\s*(T\w+)\s*=\s*class\b(?!\s+of\b)(?!\s*;)')) {
            $n = $m.Groups[1].Value
            if (-not $idx.ContainsKey($n)) { $idx[$n] = [IO.Path]::GetFileNameWithoutExtension($f.Name) }
        }
    }
    return $idx
}

# returns @{ Tables = @{pl=@{cls=text};en=@{}}; Sections = @{cls=@{Text=..;Anchor=..}} }
function Read-Readme([string]$path) {
    $res = @{ Tables = @{ pl = @{}; en = @{} }; Sections = @{} }
    if (-not (Test-Path -LiteralPath $path)) { Warn "README not found: $path"; return $res }
    $lines = (Read-Text $path) -split "\r?\n"
    $lang = 'pl'
    $hasMarker = @($lines | Where-Object { $_ -match '^##\s.*English version' }).Count -gt 0
    if (-not $hasMarker) { $lang = 'en' }
    $fence = $false
    for ($i = 0; $i -lt $lines.Count; $i++) {
        $ln = $lines[$i]
        if ($ln -match '^\s*```') { $fence = -not $fence; continue }
        if ($fence) { continue }
        if ($ln -match '^##\s.*English version') { $lang = 'en'; continue }
        $tm = [regex]::Match($ln, '^\|\s*\*\*`(\w+)`\*\*\s*\|\s*(.+?)\s*\|\s*$')
        if ($tm.Success) { $res.Tables[$lang][$tm.Groups[1].Value] = $tm.Groups[2].Value; continue }
        $hm = [regex]::Match($ln, '^#{2,3}\s+(.+?)\s*$')
        if ($hm.Success) {
            $head = $hm.Groups[1].Value
            if ($head -match '^T\w+(\s*,\s*T\w+)*$') {
                $j = $i + 1
                while ($j -lt $lines.Count -and $lines[$j].Trim() -eq '') { $j++ }
                $para = New-Object System.Collections.Generic.List[string]
                while ($j -lt $lines.Count -and $lines[$j].Trim() -ne '' -and $lines[$j] -notmatch '^\s*(```|#|\||- |\* )') { $para.Add($lines[$j]); $j++ }
                $info = @{ Text = ($para -join ' '); Anchor = (Get-Anchor $head) }
                foreach ($c in ($head -split '\s*,\s*')) { if (-not $res.Sections.ContainsKey($c)) { $res.Sections[$c] = $info } }
            }
        }
    }
    return $res
}

# ---------------------------------------------------------------- graphics
function Get-ImageSize([string]$path) {
    $bytes = [IO.File]::ReadAllBytes($path)
    $ms = New-Object IO.MemoryStream(, $bytes)
    try {
        $img = [System.Drawing.Image]::FromStream($ms)
        try { return @($img.Width, $img.Height) } finally { $img.Dispose() }
    } finally { $ms.Dispose() }
}

function Convert-Icon([string]$src, [string]$dst) {
    $dir = Split-Path -Parent $dst
    if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
    $bytes = [IO.File]::ReadAllBytes($src)
    $ms = New-Object IO.MemoryStream(, $bytes)
    $orig = $null; $bmp = $null
    try {
        $orig = New-Object System.Drawing.Bitmap($ms)
        $rect = New-Object System.Drawing.Rectangle(0, 0, $orig.Width, $orig.Height)
        $bmp = $orig.Clone($rect, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        $key = $bmp.GetPixel(0, $bmp.Height - 1)      # Delphi palette convention: bottom-left pixel = transparent
        $bmp.MakeTransparent($key)
        $bmp.Save($dst, [System.Drawing.Imaging.ImageFormat]::Png)
    } finally {
        if ($bmp)  { $bmp.Dispose() }
        if ($orig) { $orig.Dispose() }
        $ms.Dispose()
    }
}

# ---------------------------------------------------------------- build one library
function Build-Library($m, [string]$folder, [hashtable]$groupLabels) {
    $id = [string](Get-Prop $m 'id')
    $repoSlug = [string](Get-Prop $m 'repo')
    $branch = [string](Get-Prop $m 'branch'); if (-not $branch) { $branch = 'master' }
    $readmeRel = [string](Get-Prop $m 'readme'); if (-not $readmeRel) { $readmeRel = 'README.md' }
    $regUnit = [string](Get-Prop $m 'registerUnit')
    if (-not $regUnit) { throw "manifest '$id' has no registerUnit" }
    $regPath = Join-Path $folder $regUnit
    if (-not (Test-Path -LiteralPath $regPath)) { throw "register unit not found: $regPath" }

    # version
    $version = ''
    $vf = [string](Get-Prop $m 'versionFile')
    if ($vf) {
        $vp = Join-Path $folder $vf
        if (Test-Path -LiteralPath $vp) {
            $vrx = [string](Get-Prop $m 'versionRegex'); if (-not $vrx) { $vrx = "Version\w*\s*=\s*'(\d+\.\d+\.\d+)'" }
            $vm = [regex]::Match((Remove-PascalComments (Read-Text $vp)), $vrx)
            if ($vm.Success) { $version = $vm.Groups[1].Value } else { Warn "[$id] version not found in $vf" }
        } else { Warn "[$id] version file not found: $vp" }
    }

    $registered = Get-RegisteredClasses (Read-Text $regPath)
    if ($registered.Count -eq 0) { throw "no RegisterComponents calls found in $regUnit" }
    $unitIdx = Get-UnitIndex $folder
    $readme = Read-Readme (Join-Path $folder $readmeRel)

    $descMap = Get-Prop $m 'descriptions'
    $iconMap = Get-Prop $m 'iconMap'
    $anchors = Get-Prop $m 'docsAnchors'
    $defAnchor = [string](Get-Prop $m 'docsDefaultAnchor')
    $prefix = [string](Get-Prop $m 'classPrefix'); if (-not $prefix) { $prefix = 'T' }
    $iconDir = [string](Get-Prop $m 'iconDir')
    $groupOverride = Get-Prop $m 'groups'
    $docsBase = "https://github.com/$repoSlug/blob/$branch/" + (ConvertTo-Slash $readmeRel)

    # component entries: palette first, then extras
    $entries = New-Object System.Collections.Generic.List[object]
    $seen = @{}
    foreach ($r in $registered) {
        if ($seen.ContainsKey($r.Class)) { continue }
        $seen[$r.Class] = $true
        $entries.Add([pscustomobject]@{ Class = $r.Class; Page = $r.Page; Unit = $null; Anchor = $null; Palette = $true })
    }
    foreach ($x in @(Get-Prop $m 'extraComponents')) {
        if ($null -eq $x) { continue }
        $n = [string](Get-Prop $x 'name')
        if (-not $n -or $seen.ContainsKey($n)) { continue }
        $seen[$n] = $true
        $entries.Add([pscustomobject]@{ Class = $n; Page = [string](Get-Prop $x 'group'); Unit = [string](Get-Prop $x 'unit'); Anchor = [string](Get-Prop $x 'anchor'); Palette = $false })
    }

    # assets (cleaned per library, rebuilt)
    $iconOut = Join-Path $AssetsDir "icons\$id"
    if (Test-Path -LiteralPath $iconOut) { Remove-Item -LiteralPath $iconOut -Recurse -Force }
    New-Item -ItemType Directory -Path $iconOut -Force | Out-Null

    $comps = New-Object System.Collections.Generic.List[object]
    $groupOrder = New-Object System.Collections.Generic.List[string]
    foreach ($e in $entries) {
        $cls = $e.Class
        if ($e.Page -and -not $groupOrder.Contains($e.Page)) { $groupOrder.Add($e.Page) }

        $unit = $e.Unit
        if (-not $unit) { $unit = [string](Get-Prop (Get-Prop $m 'units') $cls) }
        if (-not $unit) {
            if ($unitIdx.ContainsKey($cls)) { $unit = $unitIdx[$cls] } else { Warn "[$id] unit declaring $cls not found."; $unit = $null }
        }

        # description
        $ov = Get-Prop $descMap $cls
        $pl = [string](Get-Prop $ov 'pl'); $en = [string](Get-Prop $ov 'en')
        if (-not $en) {
            if ($readme.Tables.en.ContainsKey($cls)) { $en = Get-FirstSentence $readme.Tables.en[$cls] }
            elseif ($readme.Sections.ContainsKey($cls)) { $en = Get-FirstSentence $readme.Sections[$cls].Text }
        }
        if (-not $pl) {
            if ($readme.Tables.pl.ContainsKey($cls)) { $pl = Get-FirstSentence $readme.Tables.pl[$cls] }
            else { $pl = $en }
        }
        if (-not $en) { $en = $pl }
        if (-not $pl -and -not $en) {
            Warn "[$id] no description for $cls (add one to 'descriptions')."
            $pl = $cls; $en = $cls
        }

        # icon
        $icon = $null
        $iconFile = [string](Get-Prop $iconMap $cls)
        if (-not $iconFile -and $iconDir) {
            $base = $cls; if ($prefix -and $base.StartsWith($prefix)) { $base = $base.Substring($prefix.Length) } elseif ($base.StartsWith('T')) { $base = $base.Substring(1) }
            $iconFile = $base + 'Icon.bmp'
        }
        if ($iconFile) {
            $src = Join-Path (Join-Path $folder $iconDir) $iconFile
            if (Test-Path -LiteralPath $src) {
                Convert-Icon $src (Join-Path $iconOut "$cls.png")
                $icon = "assets/icons/$id/$cls.png"
            } elseif ($e.Palette) {
                Warn "[$id] icon not found for ${cls}: $src"
            }
        }

        # docs
        $anchor = $e.Anchor
        if (-not $anchor -and $readme.Sections.ContainsKey($cls)) { $anchor = $readme.Sections[$cls].Anchor }
        if (-not $anchor) { $anchor = [string](Get-Prop $anchors $cls) }
        if (-not $anchor) { $anchor = $defAnchor }
        $docs = $docsBase; if ($anchor) { $docs += '#' + $anchor }

        $comps.Add([ordered]@{
            name = $cls; group = $e.Page; unit = $unit
            desc = [ordered]@{ pl = $pl; en = $en }
            icon = $icon; docs = $docs
        })
    }

    # groups
    $groups = New-Object System.Collections.Generic.List[object]
    foreach ($g in $groupOrder) {
        $lab = Get-Prop $groupOverride $g
        if ($lab) { $label = Get-Pair $lab $true }
        elseif ($groupLabels.ContainsKey($g)) { $label = $groupLabels[$g] }
        else { $fb = $g -replace '^CWStudio_', ''; $label = [ordered]@{ pl = $fb; en = $fb } }
        $groups.Add([ordered]@{ id = $g; label = $label })
    }

    # images
    $imgOut = Join-Path $AssetsDir "img\$id"
    if (Test-Path -LiteralPath $imgOut) { Remove-Item -LiteralPath $imgOut -Recurse -Force }
    New-Item -ItemType Directory -Path $imgOut -Force | Out-Null
    $images = New-Object System.Collections.Generic.List[object]
    foreach ($im in @(Get-Prop $m 'images')) {
        if ($null -eq $im) { continue }
        $rel = [string](Get-Prop $im 'src')
        $sp = Join-Path $folder $rel
        if (-not (Test-Path -LiteralPath $sp)) { Warn "[$id] image not found: $sp"; continue }
        $name = [IO.Path]::GetFileName($sp)
        Copy-Item -LiteralPath $sp -Destination (Join-Path $imgOut $name) -Force
        $wh = Get-ImageSize (Join-Path $imgOut $name)
        $theme = [string](Get-Prop $im 'theme'); if (-not $theme) { $theme = 'any' }
        $images.Add([ordered]@{
            src = "assets/img/$id/$name"
            alt = (Get-Pair (Get-Prop $im 'alt') $true)
            theme = $theme; width = $wh[0]; height = $wh[1]
        })
    }

    # color palette page (optional, one self-contained html)
    $palOut = Join-Path $AssetsDir "palette\$id.html"
    if (Test-Path -LiteralPath $palOut) { Remove-Item -LiteralPath $palOut -Force }
    $palette = $null
    $palRel = [string](Get-Prop $m 'palette')
    if ($palRel) {
        $pp = Join-Path $folder $palRel
        if (Test-Path -LiteralPath $pp) {
            New-Item -ItemType Directory -Path (Split-Path $palOut) -Force | Out-Null
            Copy-Item -LiteralPath $pp -Destination $palOut -Force
            $palette = "assets/palette/$id.html"
        } else { Warn "[$id] palette not found: $pp" }
    }

    # logo
    $logoPath = $null
    $logo = [string](Get-Prop $m 'logo')
    if ($logo) {
        $lp = Join-Path $folder $logo
        if (Test-Path -LiteralPath $lp) { $logoPath = $lp } else { Warn "[$id] logo not found: $lp" }
    }

    $video = Get-Prop $m 'video'; if (-not $video) { $video = $null }
    $dl = Get-Prop $m 'download'; if (-not $dl) { $dl = $null }
    $code = Get-Prop $m 'code'; if (-not $code) { $code = $null }
    $req = Get-Prop $m 'requirements'; $ins = Get-Prop $m 'install'

    $lib = [ordered]@{
        id = $id
        name = [string](Get-Prop $m 'name')
        framework = [string](Get-Prop $m 'framework')
        version = $version
        repo = "https://github.com/$repoSlug"
        branch = $branch
        video = $video
        palette = $palette
        download = $dl
        code = $code
        facts = @(Get-Prop $m 'facts' | Where-Object { $_ })
        license = (Get-Pair (Get-Prop $m 'license') $true)
        tagline = (Get-Pair (Get-Prop $m 'tagline') $true)
        summary = (Get-Pair (Get-Prop $m 'summary') $true)
        requirements = [ordered]@{ pl = (Get-StringArray (Get-Prop $req 'pl')); en = (Get-StringArray (Get-Prop $req 'en')) }
        install = [ordered]@{ pl = (Get-StringArray (Get-Prop $ins 'pl')); en = (Get-StringArray (Get-Prop $ins 'en')) }
        images = [object[]]$images.ToArray()
        groups = [object[]]$groups.ToArray()
        components = [object[]]$comps.ToArray()
    }
    return [pscustomobject]@{ Lib = $lib; Logo = $logoPath }
}

# ================================================================= main
$CatalogRepository = Resolve-CatalogRepository $CatalogRepository
Write-Host "Site root         : $SiteRoot"
Write-Host "CatalogRepository : $CatalogRepository"
if (-not (Test-Path -LiteralPath $CatalogRepository)) { Warn "CatalogRepository folder does not exist: $CatalogRepository" }

# group labels
$groupLabels = @{}
$gp = Join-Path $CatalogDir 'groups.json'
if (Test-Path -LiteralPath $gp) {
    try {
        $gj = Read-Text $gp | ConvertFrom-Json
        foreach ($p in $gj.PSObject.Properties) { $groupLabels[$p.Name] = Get-Pair $p.Value $true }
    } catch { Warn "catalog\groups.json is invalid: $($_.Exception.Message)" }
}

# previous output (for keep-on-failure)
$prev = @{}
$prevPath = Join-Path $DataDir 'catalog.json'
if (Test-Path -LiteralPath $prevPath) {
    try {
        $pj = Read-Text $prevPath | ConvertFrom-Json
        foreach ($l in @($pj.libraries)) { $prev[[string]$l.id] = $l }
    } catch { Warn "Previous data\catalog.json unreadable: $($_.Exception.Message)" }
}

# collect manifests: site first (wins), then discovered
$manifests = New-Object System.Collections.Generic.List[object]   # @{Id;Json;File;Dir;Site;Error}
$ids = @{}
function Add-Manifest([string]$file, [bool]$isSite) {
    $fallbackId = if ($isSite) { [IO.Path]::GetFileNameWithoutExtension($file) } else { Split-Path -Leaf (Split-Path -Parent $file) }
    try {
        $j = Read-Text $file | ConvertFrom-Json
        $mid = [string](Get-Prop $j 'id')
        if (-not $mid) { throw "missing 'id'" }
        foreach ($req in 'name', 'registerUnit', 'repo') { if (-not (Get-Prop $j $req)) { throw "missing '$req'" } }
    } catch {
        Warn "Bad manifest $file : $($_.Exception.Message)"
        if (-not $ids.ContainsKey($fallbackId)) {
            $ids[$fallbackId] = $true
            $manifests.Add([pscustomobject]@{ Id = $fallbackId; Json = $null; File = $file; Dir = (Split-Path -Parent $file); Site = $isSite; Order = 1000 })
        }
        return
    }
    if ($ids.ContainsKey($mid)) {
        if (-not $isSite) { Write-Host "  (manifest $file ignored: id '$mid' already defined by a site manifest)" }
        return
    }
    $ids[$mid] = $true
    $ord = Get-Prop $j 'order'; if ($null -eq $ord) { $ord = 100 }
    $manifests.Add([pscustomobject]@{ Id = $mid; Json = $j; File = $file; Dir = (Split-Path -Parent $file); Site = $isSite; Order = [int]$ord })
}
foreach ($f in @(Get-ChildItem -LiteralPath $CatalogDir -Filter *.json -File | Where-Object { $_.Name -notlike '_*' -and $_.Name -ne 'groups.json' } | Sort-Object Name)) { Add-Manifest $f.FullName $true }
if (Test-Path -LiteralPath $CatalogRepository) {
    foreach ($d in @(Get-ChildItem -LiteralPath $CatalogRepository -Directory | Sort-Object Name)) {
        $f = Join-Path $d.FullName 'cws-site.json'
        if (Test-Path -LiteralPath $f) { Write-Host "  discovered $f"; Add-Manifest $f $false }
    }
}

$libs = New-Object System.Collections.Generic.List[object]
$logoSrc = $null
foreach ($mf in ($manifests | Sort-Object Order, Id)) {
    $built = $false
    if ($mf.Json) {
        try {
            $rel = [string](Get-Prop $mf.Json 'folder')
            if ($rel -and [IO.Path]::IsPathRooted($rel)) { $folder = $rel }
            elseif ($mf.Site) { if (-not $rel) { throw "manifest has no 'folder'" }; $folder = Join-Path $CatalogRepository $rel }
            else { $folder = if ($rel) { Join-Path $mf.Dir $rel } else { $mf.Dir } }
            if (-not (Test-Path -LiteralPath $folder)) { throw "library folder not found: $folder" }
            $r = Build-Library $mf.Json $folder $groupLabels
            $libs.Add($r.Lib); $built = $true
            if ($r.Logo -and -not $logoSrc) { $logoSrc = $r.Logo }
            Write-Host ("  [{0}] {1} v{2}: {3} components" -f $mf.Id, $r.Lib.name, $r.Lib.version, $r.Lib.components.Count)
        } catch {
            Warn "Library '$($mf.Id)' skipped: $($_.Exception.Message)"
        }
    }
    if (-not $built) {
        if ($prev.ContainsKey($mf.Id)) { Warn "Library '$($mf.Id)': keeping the previous entry from data\catalog.json."; $libs.Add($prev[$mf.Id]) }
        else { Warn "Library '$($mf.Id)': no previous entry available, it is absent from the output." }
    }
}

if ($libs.Count -eq 0) { Write-Error 'No libraries produced - output not written.'; exit 1 }

if ($logoSrc) {
    $lo = Join-Path $AssetsDir 'img\logo.png'
    $ld = Split-Path -Parent $lo
    if (-not (Test-Path -LiteralPath $ld)) { New-Item -ItemType Directory -Path $ld -Force | Out-Null }
    Copy-Item -LiteralPath $logoSrc -Destination $lo -Force
}

$catalog = [ordered]@{ generated = (Get-Date -Format 'yyyy-MM-dd'); libraries = [object[]]$libs.ToArray() }
$json = $catalog | ConvertTo-Json -Depth 20
# ConvertTo-Json (5.1) escapes these needlessly
$json = $json.Replace('\u0027', "'").Replace('\u003c', '<').Replace('\u003e', '>').Replace('\u0026', '&')
Write-Utf8 (Join-Path $DataDir 'catalog.json') $json
Write-Utf8 (Join-Path $DataDir 'catalog.js') ("window.CWS_CATALOG = " + $json + ";`n")
Write-Host ("Done: {0} librar{1}, {2} warning(s). Written data\catalog.json and data\catalog.js" -f $libs.Count, $(if ($libs.Count -eq 1) { 'y' } else { 'ies' }), $script:WarnCount)
