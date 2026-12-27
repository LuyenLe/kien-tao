#!/usr/bin/env python3
"""Gộp ứng dụng thành một tệp HTML tự chứa, mở được bằng cách bấm đúp.
python3 app/build.py RA.html [--demo]   --demo: chỉ có dữ liệu giả của Lam, không lưu gì, có phần trò chuyện với AI (demo/ai.js). Bản thường không bao giờ có phần này."""
import base64, re, sys, pathlib
R = pathlib.Path(__file__).parent; demo = '--demo' in sys.argv; out = [a for a in sys.argv[1:] if a[0] != '-'][0]
h = (R / 'index.html').read_text()
css = re.sub(r'url\((fonts/[^)]+)\)', lambda m: 'url(data:font/woff2;base64,' + base64.b64encode((R / m[1]).read_bytes()).decode() + ')', (R / 'style.css').read_text())
h = h.replace('<link rel="stylesheet" href="style.css">', '<style>' + css + '</style>')
h = re.sub(r'<link rel="manifest"[^>]*>|<link rel="apple-touch-icon"[^>]*>', '', h)
h = h.replace('href="icon.svg"', 'href="data:image/svg+xml;base64,' + base64.b64encode((R / 'icon.svg').read_bytes()).decode() + '"')
h = re.sub(r'<script src="([^"]+)"></script>', lambda m: '<script>' + (R / m[1]).read_text().replace('</script', '<\\/script') + '</script>', h)
if demo:
    h = h.replace('</style>', (R / 'demo/ai.css').read_text() + '</style>', 1).replace('</body>', '<script>' + (R / 'demo/ai.js').read_text().replace('</script', '<\\/script') + '</script></body>')
    h = re.sub(r'<meta http-equiv[^>]*>\n', '', h).replace('<title>Kiến Tạo</title>', '<title>Kiến Tạo, xem thử</title>\n<meta name="claude:search" content="Bản xem thử của ứng dụng Kiến Tạo với sáu tháng đời sống giả của nhân vật Lam: mỗi ngày vài việc nhỏ, thói quen xấu lặp ba lần thì được chặn ngay, trang tiến bộ; bốn lĩnh vực sức khỏe, tài chính, tâm lý, phát triển bản thân; mỗi lĩnh vực có khám, kết luận kèm căn cứ, chương trình nhiều tuần và tái khám hằng tuần; hội chẩn chọn việc nên làm trước. Không lưu. Có phần trò chuyện với AI, chỉ dùng dữ liệu giả.">').replace('<body class="off">', '<body class="off"><script>window.KT_DEMO=1</script>')
pathlib.Path(out).write_text(h); print(out, len(h) // 1024, 'KB')
