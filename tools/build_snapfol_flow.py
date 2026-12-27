#!/usr/bin/env python3
"""스냅폴 앱 화면 흐름 시안을 정적 HTML 로 만들어 index.html 의 FLOW 표시 사이에 넣는다.

화면은 SnapFolio 저장소의 스토어 템플릿(design/store/templates/play-screenshot.html)을 그대로 쓴다.
앱 화면이 바뀌어 템플릿을 고쳤으면 이 스크립트를 다시 실행한다.

사용법: python3 tools/build_snapfol_flow.py [SnapFolio 저장소 경로]
필요한 것: Google Chrome, 인터넷 연결(React·Babel 을 CDN 에서 받는다)
"""
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
START, END = "<!-- FLOW:START -->", "<!-- FLOW:END -->"


def main() -> None:
    repo = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / "SnapFolio"
    template = (repo / "design/store/templates/play-screenshot.html").read_text(encoding="utf-8")
    flow = (ROOT / "tools/snapfol-flow.jsx").read_text(encoding="utf-8")

    head, rest = template.split("function App(){", 1)
    render = rest.index("ReactDOM.createRoot")
    script_end = rest.index("</script>", render)
    page = head + flow + "\nReactDOM.createRoot(document.getElementById('root')).render(<App/>);\n" + rest[script_end:]
    page = re.sub(r"<script>\s*\(function\(\)\{.*?</script>", "", page, flags=re.S)  # PNG 내려받기 버튼

    with tempfile.TemporaryDirectory() as tmp:
        src = Path(tmp) / "flow.html"
        src.write_text(page, encoding="utf-8")
        dom = subprocess.run(
            [CHROME, "--headless=new", "--disable-gpu", f"--user-data-dir={tmp}/profile",
             "--virtual-time-budget=20000", "--dump-dom", src.as_uri()],
            capture_output=True, text=True, timeout=120, check=True,
        ).stdout

    found = re.search(r'<div id="flow">(.*)</div></div>\s*<script', dom, re.S)
    if not found or found.group(1).count('class="fx-step"') != 9:
        sys.exit("화면 9개를 만들지 못했습니다. 템플릿과 tools/snapfol-flow.jsx 를 확인하세요.")
    # 화면 안 버튼은 그림이라 키보드 초점을 받지 않게 한다.
    html = found.group(1).replace('<button style="', '<div style="text-align: center; ').replace("</button>", "</div>")

    index = ROOT / "index.html"
    text = index.read_text(encoding="utf-8")
    if text.count(START) != 1 or text.count(END) != 1:
        sys.exit("index.html 에 FLOW 표시가 한 쌍 있어야 합니다.")
    before, after = text.split(START)[0], text.split(END)[1]
    index.write_text(f"{before}{START}\n{html}\n          {END}{after}", encoding="utf-8")
    print(f"화면 9개를 index.html 에 넣었습니다({len(html) // 1024}KB).")


if __name__ == "__main__":
    main()
