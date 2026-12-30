param([int]$Port = 8766)
$ErrorActionPreference = "Stop"
$Root = $PSScriptRoot
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://127.0.0.1:${Port}/")
$listener.Start()
Write-Host "Ma What's Dinner: http://127.0.0.1:${Port}/"
Write-Host "Serving: $Root"
Write-Host "Close this window to stop the server."

$mime = @{
  ".html" = "text/html; charset=utf-8"
  ".js"   = "text/javascript; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".json" = "application/json"
  ".ico"  = "image/x-icon"
  ".png"  = "image/png"
  ".svg"  = "image/svg+xml"
  ".webmanifest" = "application/manifest+json"
}

function Send-File($ctx, $path) {
  if (-not (Test-Path $path)) {
    $buf = [Text.Encoding]::UTF8.GetBytes("404 Not Found")
    $ctx.Response.StatusCode = 404
    $ctx.Response.OutputStream.Write($buf, 0, $buf.Length)
    $ctx.Response.Close()
    return
  }
  $ext = [IO.Path]::GetExtension($path).ToLowerInvariant()
  $ctx.Response.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { "application/octet-stream" }
  $bytes = [IO.File]::ReadAllBytes($path)
  $ctx.Response.ContentLength64 = $bytes.Length
  $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
  $ctx.Response.Close()
}

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $path = $ctx.Request.Url.LocalPath
    if ($path -eq "/" -or $path -eq "") { $path = "/index.html" }
    $path = $path -replace "/", [IO.Path]::DirectorySeparatorChar
    $full = Join-Path $Root ($path.TrimStart([IO.Path]::DirectorySeparatorChar))
    $rootFull = [IO.Path]::GetFullPath($Root)
    $candidate = [IO.Path]::GetFullPath($full)
    if (-not $candidate.StartsWith($rootFull, [StringComparison]::OrdinalIgnoreCase)) {
      $ctx.Response.StatusCode = 403
      $ctx.Response.Close()
      continue
    }
    Send-File $ctx $candidate
  }
} finally {
  $listener.Stop()
}