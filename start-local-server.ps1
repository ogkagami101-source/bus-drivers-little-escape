$ErrorActionPreference = "Stop"

$root = [System.IO.Path]::GetFullPath($PSScriptRoot)
$rootPrefix = $root.TrimEnd("\") + "\"
$mimeTypes = @{
  ".css" = "text/css; charset=utf-8"
  ".gif" = "image/gif"
  ".html" = "text/html; charset=utf-8"
  ".jpeg" = "image/jpeg"
  ".jpg" = "image/jpeg"
  ".js" = "text/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".mjs" = "text/javascript; charset=utf-8"
  ".mp3" = "audio/mpeg"
  ".png" = "image/png"
  ".svg" = "image/svg+xml"
  ".task" = "application/octet-stream"
  ".ttf" = "font/ttf"
  ".wav" = "audio/wav"
  ".wasm" = "application/wasm"
  ".webp" = "image/webp"
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:8000/")

try {
  $listener.Start()
} catch {
  Write-Error "Could not start the local server on port 8000. Close any other server using that port and try again. $($_.Exception.Message)"
  exit 1
}

Write-Host "The games are available at http://localhost:8000/"
Write-Host "Leave this window open while playing. Press Ctrl+C to stop the server."

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $response = $context.Response

    try {
      $relativePath = [Uri]::UnescapeDataString(
        $context.Request.Url.AbsolutePath.TrimStart("/").Replace(
          "/",
          [System.IO.Path]::DirectorySeparatorChar
        )
      )
      if ([string]::IsNullOrWhiteSpace($relativePath)) {
        $relativePath = "index.html"
      }

      $filePath = [System.IO.Path]::GetFullPath(
        [System.IO.Path]::Combine($root, $relativePath)
      )
      if (-not $filePath.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
        $response.StatusCode = 403
        $body = [System.Text.Encoding]::UTF8.GetBytes("Forbidden")
        $response.ContentLength64 = $body.Length
        if ($context.Request.HttpMethod -ne "HEAD") {
          $response.OutputStream.Write($body, 0, $body.Length)
        }
      } elseif (-not [System.IO.File]::Exists($filePath)) {
        $response.StatusCode = 404
        $body = [System.Text.Encoding]::UTF8.GetBytes("Not found")
        $response.ContentLength64 = $body.Length
        if ($context.Request.HttpMethod -ne "HEAD") {
          $response.OutputStream.Write($body, 0, $body.Length)
        }
      } else {
        $extension = [System.IO.Path]::GetExtension($filePath).ToLowerInvariant()
        if ($mimeTypes.ContainsKey($extension)) {
          $response.ContentType = $mimeTypes[$extension]
        } else {
          $response.ContentType = "application/octet-stream"
        }

        $file = [System.IO.File]::OpenRead($filePath)
        try {
          $response.ContentLength64 = $file.Length
          if ($context.Request.HttpMethod -ne "HEAD") {
            $file.CopyTo($response.OutputStream)
          }
        } finally {
          $file.Dispose()
        }
      }
    } catch {
      Write-Error "Could not serve $($context.Request.Url.AbsolutePath): $($_.Exception.Message)"
      if (-not $response.OutputStream.CanWrite) {
        continue
      }
      $response.StatusCode = 500
      $body = [System.Text.Encoding]::UTF8.GetBytes("Server error")
      $response.ContentLength64 = $body.Length
      if ($context.Request.HttpMethod -ne "HEAD") {
        $response.OutputStream.Write($body, 0, $body.Length)
      }
    } finally {
      $response.Close()
    }
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
