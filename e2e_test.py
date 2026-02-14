import io
import uuid
import urllib.request
import sys
from PIL import Image

def run_test():
    try:
        # create a small sample PNG
        img = Image.new('RGB', (100, 100), (200, 220, 255))
        buf = io.BytesIO()
        img.save(buf, format='PNG')
        img_bytes = buf.getvalue()

        boundary = '----WebKitFormBoundary' + uuid.uuid4().hex
        crlf = b'\r\n'
        parts = []
        parts.append(b'--' + boundary.encode())
        parts.append(b'Content-Disposition: form-data; name="file"; filename="sample.png"')
        parts.append(b'Content-Type: image/png')
        parts.append(b'')
        parts.append(img_bytes)
        parts.append(b'--' + boundary.encode() + b'--')
        body = crlf.join(parts)

        url = 'http://127.0.0.1:8000/api/analyze'
        req = urllib.request.Request(url, data=body, headers={
            'Content-Type': 'multipart/form-data; boundary=' + boundary
        })

        print('Posting sample image to', url)
        with urllib.request.urlopen(req, timeout=20) as resp:
            res = resp.read().decode()
            print('Response:\n', res)
    except Exception as e:
        print('Error during test:', e)
        sys.exit(2)

if __name__ == '__main__':
    run_test()
