#!/usr/bin/env python3
"""
Local Server for IAOSB Nedim Uysal MTAL Cloned Website
Supports clean URLs, proper MIME types, and CORS.
"""

import http.server
import socketserver
import os
import urllib.parse
import sys

PORT = 8000
if len(sys.argv) > 1:
    try:
        PORT = int(sys.argv[1])
    except ValueError:
        pass

DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def do_GET(self):
        parsed = urllib.parse.urlsplit(self.path)
        path = parsed.path
        clean_path = urllib.parse.unquote(path)

        if clean_path.startswith("/"):
            clean_path = clean_path[1:]

        # If empty, serve index.html
        if not clean_path:
            clean_path = "index.html"

        # Check if direct file exists
        full_path = os.path.join(DIRECTORY, clean_path)

        if not os.path.exists(full_path):
            # Try adding .html
            if os.path.exists(full_path + ".html"):
                self.path = path + ".html"
                if parsed.query:
                    self.path += "?" + parsed.query
            # Try folder/index.html
            elif os.path.exists(os.path.join(full_path, "index.html")):
                self.path = path.rstrip("/") + "/index.html"
                if parsed.query:
                    self.path += "?" + parsed.query

        return super().do_GET()

    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-cache, must-revalidate')
        super().end_headers()

def run():
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), CustomHTTPRequestHandler) as httpd:
        print(f"================================================================")
        print(f" Özel İAOSB Nedim Uysal MTAL Web Sitesi Klonu Yayında!")
        print(f" Adres: http://localhost:{PORT}")
        print(f" Kapatmak için: Ctrl+C")
        print(f"================================================================")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nSunucu durduruldu.")

if __name__ == "__main__":
    run()
