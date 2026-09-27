"""Guard the extracted responsibility boundaries against accidental recoupling."""
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]


class ArchitectureBoundaries(unittest.TestCase):
    def test_presenters_are_pure(self):
        for path in ("features/garage/garage_setup_presenter.gd",
                     "features/hud/race_results_presenter.gd",
                     "features/career/academy_flow_coach.gd",
                     "features/race/race_standing_projection.gd"):
            with self.subTest(path=path):
                source = (ROOT / path).read_text(encoding="utf-8")
                self.assertTrue(source.startswith("extends RefCounted"))
                self.assertNotRegex(source, r"\b(?:Profile|EventBus|InputRouter|SaveLifecycle)\.")
                self.assertNotRegex(source, r"\b(?:get_tree|get_node|add_child|queue_free)\(")
                self.assertNotRegex(source, r"(?m)^func ")

    def test_race_logic_does_not_import_hud(self):
        for path in (ROOT / "features/race").glob("*.gd"):
            with self.subTest(path=path.name):
                self.assertNotRegex(path.read_text(encoding="utf-8"),
                                    r'(?:preload|load)\("res://features/hud/')

    def test_profile_delegates_io_without_moving_schema_authority(self):
        profile = (ROOT / "common/player_profile.gd").read_text(encoding="utf-8")
        store = (ROOT / "common/career_profile_store.gd").read_text(encoding="utf-8")
        self.assertIn("PROFILE_STORE.save_profile", profile)
        self.assertIn("PROFILE_STORE.load_profile", profile)
        self.assertNotIn("ATOMIC_CONFIG_STORE", profile)
        self.assertNotRegex(store, r"\bProfile\.")
        self.assertIn("func _apply_profile_dictionary", profile)
        self.assertIn("SaveLifecycle.report_recovered", store)

    def test_monolith_sizes_are_ratcheted(self):
        for path, maximum in {"features/hud/race_hud.gd": 4184,
                              "features/garage/garage_ui.gd": 3782,
                              "common/player_profile.gd": 3307}.items():
            with self.subTest(path=path):
                self.assertLessEqual(len((ROOT / path).read_text(encoding="utf-8").splitlines()), maximum,
                                     "Add a focused collaborator instead of growing this owner")


if __name__ == "__main__":
    unittest.main()
