"""Vercel Cron keep-alive — pings health so cold starts stay rare."""
from http.server import BaseHTTPRequestHandler
import json


class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        # Lightweight wake ping — no DB work, just keep the function warm.
        body = json.dumps({"ok": True, "service": "MoodSync X AI", "cron": "keepalive"}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, format, *args):
        return
