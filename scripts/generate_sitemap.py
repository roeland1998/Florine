import json
import os
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parents[1]
SITEMAP_NAMESPACE = "http://www.sitemaps.org/schemas/sitemap/0.9"
DEFAULT_SITE_URL = "https://roeland1998.github.io/Florine"
SLUG_PATTERN = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


def get_site_url():
    configured_url = (
        os.environ.get("SITE_URL")
        or os.environ.get("VERCEL_PROJECT_PRODUCTION_URL")
    )
    if os.environ.get("VERCEL_ENV") and not configured_url:
        raise ValueError(
            "Stel SITE_URL in of schakel Vercels system environment variables in."
        )
    site_url = (
        configured_url
        or DEFAULT_SITE_URL
    ).strip().rstrip("/")
    if "://" not in site_url:
        site_url = f"https://{site_url}"

    parsed_url = urlsplit(site_url)
    if parsed_url.scheme != "https" or not parsed_url.netloc or parsed_url.query or parsed_url.fragment:
        raise ValueError("SITE_URL moet een HTTPS-URL zonder query of fragment zijn.")
    return site_url


def get_project_slugs():
    with (ROOT / "content" / "projects.json").open(encoding="utf-8") as content_file:
        projects = json.load(content_file)

    if isinstance(projects, dict):
        projects = projects.get("projects")
    if not isinstance(projects, list):
        raise ValueError("content/projects.json moet een lijst projecten bevatten.")

    slugs = []
    seen = set()
    for project in projects:
        slug = project.get("slug") if isinstance(project, dict) else None
        if not isinstance(slug, str) or not SLUG_PATTERN.fullmatch(slug):
            raise ValueError(f"Ongeldige project-slug in content/projects.json: {slug!r}")
        if slug in seen:
            raise ValueError(f"Dubbele project-slug in content/projects.json: {slug}")
        seen.add(slug)
        slugs.append(slug)
    return slugs


def write_sitemap(site_url, project_slugs, clean_urls):
    ET.register_namespace("", SITEMAP_NAMESPACE)
    url_set = ET.Element(f"{{{SITEMAP_NAMESPACE}}}urlset")
    if clean_urls:
        paths = ["/", "/contact", "/projecten"]
        paths.extend(f"/projecten/{slug}" for slug in project_slugs)
    else:
        paths = ["/", "/contact.html", "/projecten.html"]
        paths.extend(f"/project-format.html?project={slug}" for slug in project_slugs)

    for path in paths:
        url = ET.SubElement(url_set, f"{{{SITEMAP_NAMESPACE}}}url")
        ET.SubElement(url, f"{{{SITEMAP_NAMESPACE}}}loc").text = f"{site_url}{path}"

    tree = ET.ElementTree(url_set)
    ET.indent(tree, space="  ")
    tree.write(ROOT / "sitemap.xml", encoding="utf-8", xml_declaration=True)


def write_robots(site_url):
    if os.environ.get("VERCEL_ENV") == "preview":
        content = "User-agent: *\nDisallow: /\n"
    else:
        disallowed_paths = ["/admin/"]
        if site_url.endswith("/Florine"):
            disallowed_paths.append("/Florine/admin/")
        rules = ["User-agent: *", "Allow: /"]
        rules.extend(f"Disallow: {path}" for path in disallowed_paths)
        rules.extend(["", f"Sitemap: {site_url}/sitemap.xml", ""])
        content = "\n".join(rules)
    (ROOT / "robots.txt").write_text(content, encoding="utf-8")


def main():
    try:
        site_url = get_site_url()
        project_slugs = get_project_slugs()
        clean_urls = bool(
            os.environ.get("SITE_URL")
            or os.environ.get("VERCEL_PROJECT_PRODUCTION_URL")
        )
        write_sitemap(site_url, project_slugs, clean_urls)
        write_robots(site_url)
    except (OSError, ValueError, json.JSONDecodeError) as error:
        print(f"Sitemap/robots-generatie mislukt: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
