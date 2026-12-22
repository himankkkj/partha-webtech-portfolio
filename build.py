"""Wraps each content/<page>.html in the shared shell.  Run:  python build.py"""
import re
from pathlib import Path

ROOT = Path(__file__).parent
PAGES = [
    ("index.html", "Home"),
    ("project.html", "Project"),
    ("web-technology.html", "Web Technology"),
    ("software-engineering.html", "Software Engineering"),
    ("skills.html", "Skills"),
    ("learning.html", "Learning"),
    ("assignment.html", "Assignment"),
    ("contact.html", "Contact"),
]

SHELL = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title} | Partha N Avatade</title>
<meta name="description" content="Partha N Avatade, Web Technologies portfolio, KLE Technological University.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@112,600;112,800;125,800&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="site.css?v=3">
</head>
<body>
<header class="bar" id="bar">
  <div class="shell bar-in">
    <a class="who" href="index.html">Partha N Avatade</a>
    <button class="menu" id="menu" aria-label="Open menu" aria-expanded="false">Menu</button>
    <nav class="links" aria-label="Pages">
{nav}
    </nav>
  </div>
</header>
{body}
<footer class="end">
  <div class="shell">Partha N Avatade, 01FE25BCS334, Computer Science and Engineering, KLE Technological University, Hubballi</div>
</footer>
<script src="site.js?v=3"></script>
</body>
</html>
"""


def build():
    cur = ' class="on" aria-current="page"'
    for fname, label in PAGES:
        body = (ROOT / "content" / fname).read_text(encoding="utf-8").strip()
        nav = "\n".join(f'      <a href="{f}"{cur if f == fname else ""}>{l}</a>' for f, l in PAGES)
        (ROOT / fname).write_text(SHELL.format(title=label, nav=nav, body=body), encoding="utf-8")
    bad = [f"{f}: {r}" for f, _ in PAGES
           for r in re.findall(r'(?:href|src)="([^"#?]+)', (ROOT / f).read_text(encoding="utf-8"))
           if not r.startswith(("http", "mailto:")) and not (ROOT / r).exists()]
    assert not bad, "broken links:\n" + "\n".join(bad)
    print(f"built {len(PAGES)} pages, all local links OK")


if __name__ == "__main__":
    build()
