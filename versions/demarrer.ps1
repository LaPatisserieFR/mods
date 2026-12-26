# Windows PowerShell 5.1 / PowerShell 7. No automatic enrollment.
[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$Serveur,
    [Parameter(Mandatory)][string]$Distribution,
    [Parameter(Mandatory)][string]$Politique,
    [string]$Java,
    [ValidatePattern('^[1-9]\d*[MG]$')][string]$Memoire,
    [switch]$Lancer
)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest
$pin = 'C9975388EF85439C0D39F2AC3C736C66E282DECDB53A11D78922B14AB176E565'
$root = (Get-Item -LiteralPath $Serveur).FullName.TrimEnd('\')
$dist = (Get-Item -LiteralPath $Distribution).FullName
$locks = [Collections.Generic.List[IO.FileStream]]::new()
$sha = [Security.Cryptography.SHA256]::Create()
function Get-DigestHex($Data) {
    return [BitConverter]::ToString($sha.ComputeHash($Data)).Replace('-', '')
}
function Test-ServerFile([IO.FileSystemInfo]$Item) {
    if ($Item.Attributes -band [IO.FileAttributes]::ReparsePoint) {
        throw "Lien non autorise : $($Item.FullName)"
    }
    if ($Item.PSIsContainer) {
        foreach ($child in Get-ChildItem -LiteralPath $Item.FullName -Force) {
            Test-ServerFile $child
        }
        return
    }
    $name = $Item.FullName.Substring($root.Length + 1).Replace('\','/')
    if ($Item.Extension -ne '.jar' -and $name -ne 'fabric-server-launcher.properties') { return }
    if (!$expected.ContainsKey($name)) { throw "Fichier non approuve : $name" }
    $file = [IO.File]::Open($Item.FullName, 'Open', 'Read', 'Read')
    $locks.Add($file)
    if ((Get-DigestHex $file) -ne $expected[$name]) { throw "SHA-256 incorrect : $name" }
    $expected.Remove($name)
}
try {
    foreach ($option in 'JAVA_TOOL_OPTIONS','JDK_JAVA_OPTIONS','_JAVA_OPTIONS','CLASSPATH') {
        if ([Environment]::GetEnvironmentVariable($option)) { throw "Variable Java non autorisee : $option" }
    }
    $der = [IO.File]::ReadAllBytes((Join-Path $dist 'alpha.cer'))
    if ((Get-DigestHex $der) -ne $pin) { throw 'Certificat inconnu' }
    $cert = [Security.Cryptography.X509Certificates.X509Certificate2]::new($der)
    $rsa = [Security.Cryptography.X509Certificates.RSACertificateExtensions]::GetRSAPublicKey($cert)
    $path = Join-Path $dist 'SHA256SUMS.txt'
    $bytes = [IO.File]::ReadAllBytes($path)
    if (!$rsa.VerifyData($bytes, [IO.File]::ReadAllBytes("$path.sig"),
        [Security.Cryptography.HashAlgorithmName]::SHA256, [Security.Cryptography.RSASignaturePadding]::Pkcs1)) {
        throw 'Liste SHA-256 non authentique'
    }
    $official = @{}
    foreach ($line in [Text.Encoding]::ASCII.GetString($bytes).Split([char]10)) {
        if ($line.TrimEnd([char]13) -match '^([0-9a-f]{64})  ([a-z0-9._+-]+\.jar)$') {
            $official.Add($Matches[2], $Matches[1])
        }
    }
    $expected = @{}
    $selected = 0
    foreach ($line in Get-Content -LiteralPath $Politique -Encoding UTF8) {
        if ($line -match '^\s*(#|$)') { continue }
        if ($line -notmatch '^(officiel|[0-9a-f]{64})  (.+)$') { throw "Regle invalide : $line" }
        $digest, $name = $Matches[1], $Matches[2]
        if ($digest -eq 'officiel') {
            if ($name -notmatch '^mods/([^/]+-fabric-[^/]+\.jar)$' -or !$official.ContainsKey($Matches[1])) {
                throw "Mod absent de la distribution : $name"
            }
            $digest = $official[$Matches[1]]
            $selected++
        } elseif ($name -match '^mods/(bavoir|biscuit|brioche|cannelle|caramel|gaufre|madeleine|miettes|mille-feuille|sorbet|sucette|tisane)-fabric-') {
            throw "Utiliser officiel pour $name"
        }
        $expected.Add($name,$digest)
    }
    if (!$selected -or !$expected.ContainsKey('fabric-server-launch.jar')) {
        throw 'Politique incomplete : lanceur et au moins un mod officiel requis'
    }
    foreach ($item in Get-ChildItem -LiteralPath $root -Force) {
        if (!$item.PSIsContainer -or $item.Name -in 'mods','libraries','.fabric','versions') {
            Test-ServerFile $item
        }
    }
    if ($expected.Count) { throw "Fichiers absents : $($expected.Keys -join ', ')" }
    Write-Output "Controle valide : $($locks.Count) fichiers, $selected mods officiels."
    if ($Lancer) {
        if (!$Java -or ![IO.Path]::IsPathRooted($Java) -or (Split-Path $Java -Leaf) -ne 'java.exe') {
            throw 'Indiquer le chemin absolu de java.exe avec -Java'
        }
        $exe = (Get-Item -LiteralPath $Java).FullName
        Push-Location -LiteralPath $root
        try {
            $options = @('-XX:+DisableAttachMechanism')
            if ($Memoire) { $options += "-Xmx$Memoire" }
            & $exe @options '-jar' 'fabric-server-launch.jar' 'nogui'
            if ($LASTEXITCODE -ne 0) { throw "Arret Java : $LASTEXITCODE" }
        } finally { Pop-Location }
    }
} finally {
    foreach ($handle in $locks) { $handle.Dispose() }
    $sha.Dispose()
    if (Get-Variable rsa -ErrorAction SilentlyContinue) { $rsa.Dispose() }
    if (Get-Variable cert -ErrorAction SilentlyContinue) { $cert.Dispose() }
}
