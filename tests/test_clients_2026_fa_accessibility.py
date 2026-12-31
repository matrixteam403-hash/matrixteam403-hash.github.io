#!/usr/bin/env python3
"""Regression test for image-only links on the Persian annual-review page."""

from html.parser import HTMLParser
from pathlib import Path
import unittest


PAGE = Path(__file__).resolve().parents[1] / "clients-2026" / "fa" / "index.html"


class ImageLinkParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links = []
        self.current = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "a":
            self.current = {
                "href": attrs.get("href", ""),
                "aria_label": attrs.get("aria-label", ""),
                "title": attrs.get("title", ""),
                "text": [],
                "image_alts": [],
                "has_image": False,
            }
        elif tag == "img" and self.current is not None:
            self.current["has_image"] = True
            self.current["image_alts"].append(attrs.get("alt"))

    def handle_data(self, data):
        if self.current is not None:
            self.current["text"].append(data)

    def handle_endtag(self, tag):
        if tag == "a" and self.current is not None:
            self.links.append(self.current)
            self.current = None


class PersianAnnualPageAccessibilityTests(unittest.TestCase):
    def test_image_only_links_have_an_accessible_name(self):
        parser = ImageLinkParser()
        parser.feed(PAGE.read_text(encoding="utf-8"))

        unlabeled = []
        for link in parser.links:
            if not link["has_image"] or " ".join(link["text"]).strip():
                continue
            name = link["aria_label"].strip() or link["title"].strip()
            if not name:
                name = " ".join(alt.strip() for alt in link["image_alts"] if alt and alt.strip())
            if not name:
                unlabeled.append(link["href"] or "(link without href)")

        self.assertEqual(
            unlabeled,
            [],
            "Image-only links need an aria-label, title, or non-empty image alt text.",
        )


if __name__ == "__main__":
    unittest.main()
