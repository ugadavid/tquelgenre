"""Origine fictive pour les tests du Labo."""
from pathlib import Path
from urllib.parse import urlsplit

folder = Path(__file__).resolve().parents[1] / 'swipe/labo'

def serve_labo(route, html, scene=None):
    path = urlsplit(route.request.url).path.lstrip('/')
    if path.startswith(('assets/', 'style-', 'js/')):
        file = (folder / path).resolve()
        if file.is_relative_to(folder) and file.is_file():
            if scene and path=='js/25-accueil.js':
                code=file.read_text()
                assert 'playlist[position++]()' in code and '},delay)' in code
                code=code.replace('playlist[position++]()',scene+'()').replace('},delay)','},800)',1)
                return route.fulfill(content_type='application/javascript',body=code)
            return route.fulfill(path=file)
        return route.abort()
    return route.fulfill(content_type='text/html', body=html)
