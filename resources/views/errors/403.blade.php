<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>403 - Akses Ditolak | AgriSense</title>
    <style>
        body { margin:0; min-height:100vh; display:flex; align-items:center; justify-content:center;
               font-family: system-ui, sans-serif; background:#f9fafb; color:#111827; }
        main { text-align:center; padding:2rem; }
        h1 { font-size:5rem; margin:0; color:#047857; }
        a { display:inline-block; margin-top:1rem; padding:.6rem 1.2rem; background:#059669; color:#fff;
            border-radius:.5rem; text-decoration:none; }
        @media (prefers-color-scheme: dark) { body { background:#030712; color:#f3f4f6; } }
    </style>
</head>
<body>
    <main>
        <h1>403</h1>
        <h2>Akses Ditolak</h2>
        <p>{{ $exception->getMessage() ?: 'Anda tidak memiliki hak akses ke halaman ini.' }}</p>
        <a href="{{ url('/dashboard') }}">Kembali ke Dashboard</a>
    </main>
</body>
</html>