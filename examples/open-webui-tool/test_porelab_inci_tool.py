import json
import unittest
from porelab_inci_tool import Tools


class TestPoreLabInciTool(unittest.TestCase):
    def setUp(self):
        self.tools = Tools()

    def test_synergy_and_one_percent_line(self):
        raw = "Aqua/Water/Eau, Glycerin, Niacinamide, Cetearyl Alcohol, Ceteareth-20, Phenoxyethanol, Isopropyl Myristate"
        res = json.loads(self.tools.check_inci_list(raw, product_type="leave-on"))
        self.assertEqual(res["total_tokens"], 7)
        self.assertTrue(res["emulsifier_synergy_cetearyl_ceteareth20"])
        self.assertEqual(res["one_percent_line"]["marker"], "phenoxyethanol")
        self.assertEqual(res["one_percent_line"]["position"], 6)
        self.assertLess(res["scores"]["pore_safety"], 100)
        self.assertLess(res["scores"]["fungal_acne_safety"], 100)

    def test_rinse_off_scaling_reduces_penalty(self):
        raw = "Aqua, Glycerin, Isopropyl Myristate, Cetearyl Alcohol, Ceteareth-20, Phenoxyethanol"
        leave_on = json.loads(self.tools.check_inci_list(raw, "leave-on"))
        rinse_off = json.loads(self.tools.check_inci_list(raw, "rinse-off"))
        self.assertGreater(rinse_off["scores"]["pore_safety"], leave_on["scores"]["pore_safety"])

    def test_pregnancy_bypasses_trace_discount(self):
        raw = "Aqua, Glycerin, Butylene Glycol, Phenoxyethanol, Retinol"
        res = json.loads(self.tools.check_inci_list(raw, "leave-on"))
        self.assertEqual(res["scores"]["pregnancy_safety"], 60)
        self.assertEqual(len(res["flagged"]["pregnancy"]), 1)
        self.assertEqual(res["flagged"]["pregnancy"][0]["status"], "avoid")

    def test_lookup_alias_and_missing(self):
        hit = json.loads(self.tools.lookup_ingredient("Niacinamide"))
        self.assertTrue(hit["found"])
        self.assertEqual(hit["comedogenic_rating"], 0)
        miss = json.loads(self.tools.lookup_ingredient("TotallyFakeCompoundXYZ"))
        self.assertFalse(miss["found"])

    def test_high_risk_lists(self):
        com = json.loads(self.tools.list_high_risk_triggers("comedogenic", 10))
        self.assertEqual(com["returned"], 10)
        self.assertGreater(com["total_matched"], 10)
        preg = json.loads(self.tools.list_high_risk_triggers("pregnancy", 10))
        self.assertEqual(preg["returned"], 10)
        self.assertGreater(preg["total_matched"], 10)


if __name__ == "__main__":
    unittest.main()
