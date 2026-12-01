import unittest
from build_rankings import parse_rankings

PAGE = """<h1>Best PoE2 Builds &amp; Tier List (1.0 Test League)</h1>
<h2>Main Skills</h2><ol><li><a><span>1</span><b>Ice Shot</b><span>12</span></a></li></ol>
<h2>Unique Items</h2><ol><li><span>1</span><b>Rite of Passage</b><span>1.2K</span></li></ol>
<h2>Ascendancies (Best Class)</h2><li><span>1</span><b>Deadeye</b><span>30</span></li>"""


class RankingsTest(unittest.TestCase):
    def test_public_counts(self):
        data = parse_rankings(PAGE, "Test League")
        self.assertEqual(data["status"], "ready")
        self.assertEqual(data["skills"], [{"name": "Ice Shot", "count": "12"}])
        self.assertEqual(data["uniques"][0]["count"], "1.2K")
        self.assertEqual(data["ascendancies"][0]["name"], "Deadeye")

    def test_season_must_match(self):
        self.assertEqual(parse_rankings(PAGE, "Other"), {"status": "different-league", "sourceLeague": "Test League"})

    def test_missing_rankings_fail_closed(self):
        with self.assertRaises(ValueError):
            parse_rankings(PAGE.replace("Main Skills", "Other"), "Test League")
