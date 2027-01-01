import re
import unittest
from pathlib import Path
from urllib.parse import urlparse

R = Path(__file__).resolve().parent.parent
HOST = (R / "CNAME").read_text().strip()


class SitemapTest(unittest.TestCase):
    def setUp(self):
        xml = (R / "sitemap.xml").read_text(encoding="utf-8")
        self.locs = re.findall(r"<loc>([^<]+)</loc>", xml)
        self.lastmods = re.findall(r"<lastmod>([^<]+)</lastmod>", xml)

    def test_locs_unique_https_on_own_host(self):
        self.assertTrue(self.locs)
        self.assertEqual(len(self.locs), len(set(self.locs)))
        for loc in self.locs:
            u = urlparse(loc)
            self.assertEqual(u.scheme, "https", loc)
            self.assertEqual(u.netloc, HOST, loc)

    def test_lastmod_is_iso_date_for_every_url(self):
        self.assertEqual(len(self.locs), len(self.lastmods))
        for d in self.lastmods:
            self.assertRegex(d, r"^\d{4}-\d{2}-\d{2}$")

    def test_local_pages_exist(self):
        own = [urlparse(l).path for l in self.locs if urlparse(l).netloc == HOST]
        for path in own:
            rel = path.lstrip("/")
            if not rel or rel.endswith("/"):
                target = R / rel / "index.html"
                # sub-sites live in their own repos; only root and local dirs must exist here
                if rel and not (R / rel).exists():
                    continue
                self.assertTrue(target.exists(), path)

    def test_robots_points_to_sitemap(self):
        robots = (R / "robots.txt").read_text()
        self.assertIn(f"Sitemap: https://{HOST}/sitemap.xml", robots)


if __name__ == "__main__":
    unittest.main()
