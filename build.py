"""build.py — gabungkan semuanya jadi SATU file: dist/anniversary.html
Cara pakai:  python build.py
Foto & musik di folder assets/ ikut tertanam, jadi file hasilnya bisa dibuka/dipublikasikan sendiri."""
import base64, mimetypes, pathlib, re, sys

root = pathlib.Path(__file__).parent
read = lambda p: (root / p).read_text(encoding="utf-8")

def data_uri(rel):
    f = root / rel
    if not f.exists():
        sys.exit(f"File tidak ditemukan: {rel} (cek nama di js/config.js)")
    mime = mimetypes.guess_type(f.name)[0] or "application/octet-stream"
    return f"data:{mime};base64," + base64.b64encode(f.read_bytes()).decode()

# tanam semua "assets/..." yang ditulis di config.js
config = re.sub(r'"(assets/[^"]+)"', lambda m: '"' + data_uri(m.group(1)) + '"', read("js/config.js"))

html = read("index.html")
html = html.replace('<link rel="stylesheet" href="css/style.css">', "<style>\n" + read("css/style.css") + "</style>")
html = html.replace('<script src="js/config.js"></script>', "<script>\n" + config + "</script>")
html = html.replace('<script src="js/app.js"></script>', "<script>\n" + read("js/app.js") + "</script>")

out = root / "dist" / "anniversary.html"
out.parent.mkdir(exist_ok=True)
out.write_text(html, encoding="utf-8")
print(f"Selesai: {out} ({out.stat().st_size/1e6:.1f} MB)")
