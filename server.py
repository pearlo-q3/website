import http.server
import socketserver
from urllib.parse import urlsplit

PORT = 5000

ROUTE_ALIASES = {
    "/lab": "/lab.html",
    "/events": "/events.html",
    "/why-is-no-one-using-your-app": "/lab/why-is-no-one-using-your-app.html",
    "/why-is-no-one-using-your-app.html": "/lab/why-is-no-one-using-your-app.html",
    "/why-is-no-one-using-your-app/ready-to-share.html": "/lab/why-is-no-one-using-your-app/ready-to-share.html",
    "/why-is-no-one-using-your-app/reach.html": "/lab/why-is-no-one-using-your-app/reach.html",
    "/why-is-no-one-using-your-app/interest.html": "/lab/why-is-no-one-using-your-app/interest.html",
    "/fix-churn": "/lab/fix-churn.html",
    "/kill-the-founder": "/lab/kill-the-founder.html",
    "/listening-to-users": "/lab/listening-to-users.html",
    "/vibe-coding-reality-check": "/lab/vibe-coding-reality-check.html",
    "/why-progress-slows-after-hiring-engineers": "/lab/why-progress-slows-after-hiring-engineers.html",
    "/privacy": "/privacy.html",
    "/ready-to-share": "/lab/why-is-no-one-using-your-app/ready-to-share.html",
    "/reach": "/lab/why-is-no-one-using-your-app/reach.html",
    "/interest": "/lab/why-is-no-one-using-your-app/interest.html",
    "/index": "/lab/game/index.html",
}

class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        route = urlsplit(path).path
        path = ROUTE_ALIASES.get(route, path)
        return super().translate_path(path)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

class ReusableServer(socketserver.TCPServer):
    allow_reuse_address = True

with ReusableServer(("0.0.0.0", PORT), NoCacheHandler) as httpd:
    print(f"Serving on port {PORT}")
    httpd.serve_forever()
