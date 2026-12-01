"""Read the rankings visible on the public PoE2 community-build page."""
import json
import re
import sys
from html.parser import HTMLParser
from urllib.error import HTTPError
from urllib.request import Request, urlopen
from urllib.robotparser import RobotFileParser

ORIGIN = "https://pobarchives.com"
URL = ORIGIN + "/meta?game=poe2"
AGENT = "PoE2CraftAdvisor/1.0 (+https://github.com/GabrielC0ut/poe2-craft-advisor)"
SECTIONS = {"Main Skills": "skills", "Unique Items": "uniques", "Ascendancies (Best Class)": "ascendancies"}


class Rankings(HTMLParser):
    def __init__(self):
        super().__init__()
        self.capture = {}
        self.section = None
        self.heading = ""
        self.rows = {key: {} for key in SECTIONS.values()}

    def handle_starttag(self, tag, attrs):
        if tag in ("h1", "h2", "h3", "li", "a"):
            self.capture[tag] = []

    def handle_data(self, data):
        for parts in self.capture.values():
            parts.append(data)

    def handle_endtag(self, tag):
        parts = self.capture.pop(tag, None)
        if parts is None:
            return
        value = " ".join(" ".join(parts).split())
        if tag == "h1":
            self.heading = value
        elif tag in ("h2", "h3"):
            self.section = SECTIONS.get(value)
        elif self.section and tag in ("a", "li"):
            row = re.fullmatch(r"\d{1,2}\s+(.+?)\s+(\d[\d,]*(?:\.\d+)?[KkMm]?)", value)
            if row:
                # Preserve the provider's rounded count (e.g. 1.2K).
                self.rows[self.section][row[1]] = row[2]


def read_page(url, limit):
    request = Request(url, headers={"User-Agent": AGENT, "Accept-Language": "en"})
    with urlopen(request, timeout=12) as response:
        body = response.read(limit + 1)
        if len(body) > limit:
            raise ValueError("Unexpected page size")
        return body.decode("utf-8")


def parse_rankings(html, league):
    parser = Rankings()
    parser.feed(html)
    heading = re.fullmatch(r"Best PoE2 Builds & Tier List \(\d+(?:\.\d+)*\s+(.+?)\)", parser.heading, re.I)
    if not heading:
        raise ValueError("Unrecognized PoE2 league heading")
    source_league = heading[1]
    if source_league.casefold() != league.casefold():
        return {"status": "different-league", "sourceLeague": source_league}
    rows = {key: [{"name": name, "count": count} for name, count in group.items()]
            for key, group in parser.rows.items()}
    if not rows["skills"] or not rows["uniques"]:
        raise ValueError("PoE2 rankings unavailable")
    return {"status": "ready", "sourceLeague": source_league, **rows}


def fetch_rankings(league):
    robots = RobotFileParser()
    try:
        robots.parse(read_page(ORIGIN + "/robots.txt", 512_000).splitlines())
        if not robots.can_fetch("PoE2CraftAdvisor", URL):
            raise ValueError("Source disallows automated access")
    except HTTPError as error:
        if error.code not in (404, 410):
            raise
    return parse_rankings(read_page(URL, 4_000_000), league)


if __name__ == "__main__":
    print(json.dumps(fetch_rankings(sys.argv[1])))
