#!/usr/bin/env python3
"""
Local Web + Wi-Fi Mobile Sync Server for LeetCode Practice Suite.
Serves Desktop Dashboard (/index.html) & Mobile PWA App (/mobile.html)
and persists shared progress in progress_state.json.
"""
import http.server
import json
import os
import socket
import socketserver

PORT = 8765
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
STATE_FILE = os.path.join(BASE_DIR, "progress_state.json")


def get_lan_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("8.8.8.8", 80))
        return s.getsockname()[0]
    except Exception:
        return "127.0.0.1"
    finally:
        s.close()


class AlgoHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def do_GET(self):
        if self.path.startswith("/api/info"):
            lan_ip = get_lan_ip()
            payload = {
                "desktopUrl": f"http://localhost:{PORT}/index.html",
                "mobileUrl": f"http://{lan_ip}:{PORT}/mobile.html",
                "lanIp": lan_ip,
                "port": PORT,
            }
            self._send_json(payload)
            return

        if self.path.startswith("/api/state"):
            if os.path.exists(STATE_FILE):
                try:
                    with open(STATE_FILE, "r", encoding="utf-8") as f:
                        data = json.load(f)
                    self._send_json(data)
                    return
                except Exception:
                    pass
            self._send_json({})
            return

        super().do_GET()

    def do_POST(self):
        if self.path.startswith("/api/state"):
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length).decode("utf-8")
            try:
                parsed = json.loads(raw)
                with open(STATE_FILE, "w", encoding="utf-8") as f:
                    json.dump(parsed, f, ensure_ascii=False, indent=2)
                self._send_json({"ok": True})
            except Exception as exc:
                self._send_json({"ok": False, "error": str(exc)}, status=400)
            return
        self.send_error(404)

    def _send_json(self, obj, status=200):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    lan_ip = get_lan_ip()
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.ThreadingTCPServer(("0.0.0.0", PORT), AlgoHandler) as httpd:
        print("=" * 64)
        print("  LeetCode 戰情追蹤儀表板 & AlgoQuest 手機闖關伺服器已啟動！")
        print(f"  [電腦版進度網頁]  http://localhost:{PORT}/index.html")
        print(f"  [手機版遊戲 App]  http://{lan_ip}:{PORT}/mobile.html")
        print("  (手機與電腦連上同一個 Wi-Fi 後，於手機開啟上方網址並『加入主畫面』)")
        print("=" * 64)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n伺服器已關閉。")
