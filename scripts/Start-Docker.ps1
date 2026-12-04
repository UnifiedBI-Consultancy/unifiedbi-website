$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$envFile = Join-Path $root '.env'

if (!(Test-Path -LiteralPath $envFile)) {
    $bytes = New-Object byte[] 32
    $generator = [System.Security.Cryptography.RandomNumberGenerator]::Create()
    try {
        $generator.GetBytes($bytes)
    } finally {
        $generator.Dispose()
    }
    $key = -join ($bytes | ForEach-Object { $_.ToString('x2') })
    "ADMIN_KEY=$key" | Set-Content -LiteralPath $envFile -Encoding ascii
    Write-Host 'Created a local admin key in the ignored root .env file.'
}

Push-Location $root
try {
    docker compose up --build --detach --wait --wait-timeout 180
    if ($LASTEXITCODE -ne 0) {
        throw 'Docker startup failed. Inspect the services with docker compose logs.'
    }
    docker compose ps
} finally {
    Pop-Location
}
