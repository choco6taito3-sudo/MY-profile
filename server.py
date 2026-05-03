import http.server
import os

os.chdir("/Volumes/5TBクソ陽キャ野郎/claudecode demo")

class Handler(http.server.SimpleHTTPRequestHandler):
    pass

with http.server.HTTPServer(("", 3000), Handler) as httpd:
    httpd.serve_forever()
