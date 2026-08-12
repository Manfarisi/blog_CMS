<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>404 — Halaman Tidak Ditemukan</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body {
            margin: 0;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #ffffff;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .container { text-align: center; padding: 24px; }
        .code {
            font-family: Georgia, serif;
            font-size: 96px;
            font-weight: 600;
            color: #111827;
            margin: 0;
            line-height: 1;
        }
        .title { font-size: 18px; color: #374151; margin: 12px 0 6px; }
        .desc { font-size: 14px; color: #9CA3AF; margin: 0 0 24px; }
        .btn {
            display: inline-block;
            background: #4338CA;
            color: #fff;
            text-decoration: none;
            padding: 10px 20px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 500;
        }
        .btn:hover { background: #3730A3; }
    </style>
</head>
<body>
    <div class="container">
        <p class="code">404</p>
        <p class="title">Halaman tidak ditemukan</p>
        <p class="desc">Artikel atau halaman yang kamu cari mungkin sudah dihapus atau belum pernah ada.</p>
        <a href="{{ url('/') }}" class="btn">← Kembali ke Beranda</a>
    </div>
</body>
</html>