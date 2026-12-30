"""Origine fictive pour les tests du Labo."""
from pathlib import Path
from urllib.parse import urlsplit

folder = Path(__file__).resolve().parents[1] / 'swipe/labo'

def serve_labo(route, html):
    path = urlsplit(route.request.url).path.lstrip('/')
    if path.startswith(('assets/', 'style-')):
        file = (folder / path).resolve()
        if file.is_relative_to(folder) and file.is_file():
            return route.fulfill(path=file)
        return route.abort()
    return route.fulfill(content_type='text/html', body=html)
