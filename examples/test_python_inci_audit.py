import unittest
from python_inci_audit import estimate_one_percent_line, positional_weight, tokenize_inci


class TestPythonInciAudit(unittest.TestCase):
    def test_tokenize_and_weights(self) -> None:
        raw = "Aqua (Water), Glycerin, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Niacinamide, Panthenol, Phenoxyethanol, Parfum"
        toks = tokenize_inci(raw)
        self.assertEqual(len(toks), 7)
        line = estimate_one_percent_line(toks)
        self.assertEqual(line, 5)
        self.assertAlmostEqual(positional_weight(0, line, False), 1.25)
        self.assertAlmostEqual(positional_weight(6, line, False), 0.22)
        self.assertAlmostEqual(positional_weight(0, line, True), 1.25 * 0.45)


if __name__ == "__main__":
    unittest.main()
