#!/usr/bin/env python3
"""Run the deterministic Riding Dirty release-quality gate.

The default gate covers the highest-risk production contracts. ``--full`` runs
every focused ``*_probe.tscn`` in addition to the representative activity
smokes. Commands stream their own evidence and the first failing command stops
the release with a non-zero exit code.
"""

from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
GODOT_CANDIDATES = (
    ROOT / "tools" / "godot-4.7" / "Godot_v4.7-stable_win64_console.exe",
    ROOT / "tools" / "godot-4.7" / "Godot_v4.7-stable_win64.exe",
)
QUICK_PROBES = (
    "persistence_hardening_probe.tscn",
    "save_lifecycle_feedback_probe.tscn",
    "production_settings_probe.tscn",
    "control_response_settings_probe.tscn",
    "input_prompt_integrity_probe.tscn",
    "reduced_motion_accessibility_probe.tscn",
    "freestyle_trick_depth_probe.tscn",
    "landing_readability_probe.tscn",
    "ground_balance_probe.tscn",
    "race_difficulty_quality_probe.tscn",
    "web_runtime_budget_probe.tscn",
    "long_session_stability_probe.tscn",
    "web_game_text_state_probe.tscn",
    "audio_settings_routing_probe.tscn",
    "audio_caption_accessibility_probe.tscn",
    "event_audio_identity_probe.tscn",
    "transition_catalog_probe.tscn",
    "garage_interface_feedback_probe.tscn",
    "bike_test_ride_probe.tscn",
    "bike_track_balance_matrix_probe.tscn",
    "surface_feedback_fidelity_probe.tscn",
    "bike_condition_feedback_probe.tscn",
    "crash_support_accessibility_probe.tscn",
    "saved_bike_builds_probe.tscn",
    "rider_outfit_slots_probe.tscn",
    "rider_equipment_wear_probe.tscn",
    "rider_identity_options_probe.tscn",
    "rider_graphics_customization_probe.tscn",
    "presentation_contract_probe.tscn",
    "hud_race_readability_probe.tscn",
    "hud_polish_probe.tscn",
    "hud_accessibility_matrix_probe.tscn",
    "runtime_optimization_probe.tscn",
    "individual_assists_probe.tscn",
    "camera_modes_probe.tscn",
    "bike_animation_timestep_probe.tscn",
    "simulation_clock_pause_probe.tscn",
    "opponent_challenge_probe.tscn",
    "gameplay_fairness_probe.tscn",
    "rival_flow_feedback_probe.tscn",
    "settings_navigation_probe.tscn",
    "touch_riding_controls_probe.tscn",
    "transmission_system_probe.tscn",
    "manual_transmission_academy_probe.tscn",
    "academy_surface_reading_probe.tscn",
    "results_navigation_probe.tscn",
    "podium_ceremony_probe.tscn",
    "player_race_metrics_isolation_probe.tscn",
    "activity_settlement_integrity_probe.tscn",
	"setup_result_history_probe.tscn",
	"run_plan_analysis_probe.tscn",
    "sponsor_relationship_probe.tscn",
    "sponsor_trackside_presentation_probe.tscn",
    "track_evolution_probe.tscn",
    "variable_weather_progression_probe.tscn",
    "academy_retry_identity_probe.tscn",
    "progression_pacing_probe.tscn",
    "progression_payoff_probe.tscn",
    "race_reputation_pacing_probe.tscn",
    "rider_debrief_probe.tscn",
    "academy_progression_presentation_probe.tscn",
    "career_systems_probe.tscn",
    "competitive_services_probe.tscn",
    "local_duel_flow_probe.tscn",
    "custom_tour_flow_probe.tscn",
    "challenge_rotation_identity_probe.tscn",
    "replay_lifecycle_probe.tscn",
    "ghost_eligibility_probe.tscn",
    "race_feature_contract_probe.tscn",
    "race_gate_launch_probe.tscn",
    "race_pack_launch_probe.tscn",
    "elimination_race_probe.tscn",
    "race_integrity_tracker_probe.tscn",
    "race_integrity_branch_probe.tscn",
    "closed_loop_seam_probe.tscn",
    "lap_crossing_continuity_probe.tscn",
    "racecraft_rules_probe.tscn",
    "racecraft_integration_probe.tscn",
    "full_game_meta_integration_probe.tscn",
    "route_authority_probe.tscn",
    "geometry_clipping_probe.tscn",
    "terrain_ribbon_clearance_probe.tscn",
    "terrain_profile_spatial_index_probe.tscn",
    "quarry_terrain_profile_cache_probe.tscn",
    "pine_dressing_asset_probe.tscn",
    "physical_route_traversability_probe.tscn",
    "full_race_lifecycle_probe.tscn",
    "bike_dynamics_probe.tscn",
)
ACTIVITY_SMOKES = (
    "ACADEMY",
    "CIRCUIT",
    "PINE_ENDURO",
    "MESA_MX",
    "FREESTYLE",
    "DISCOVERY",
)
RENDERED_PROBES = {
    "quarry_base_ribbon_visual_probe.tscn",
    "quarry_gate8_chase_visual_probe.tscn",
    "quarry_route_visual_probe.tscn",
}
EXTERNAL_PROBES = {
    "competitive_services_probe.tscn": ROOT / "features" / "competitive" / "competitive_services_probe.tscn",
}


def _godot_path(explicit: str | None) -> Path:
    if explicit:
        candidate = Path(explicit).expanduser().resolve()
        if candidate.is_file():
            return candidate
        raise FileNotFoundError(f"Godot executable does not exist: {candidate}")
    for candidate in GODOT_CANDIDATES:
        if candidate.is_file():
            return candidate
    raise FileNotFoundError("Godot 4.7 executable was not found under tools/godot-4.7")


def _run(label: str, command: list[str], timeout_seconds: int) -> None:
    print(f"\n=== {label} ===", flush=True)
    try:
        result = subprocess.run(command, cwd=ROOT, timeout=timeout_seconds, check=False)
    except subprocess.TimeoutExpired as error:
        raise RuntimeError(f"{label} timed out after {timeout_seconds}s") from error
    if result.returncode != 0:
        raise RuntimeError(f"{label} failed with exit code {result.returncode}")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--full", action="store_true", help="run every focused Godot probe")
    parser.add_argument("--skip-activities", action="store_true", help="skip representative playable smokes")
    parser.add_argument("--godot", help="explicit Godot 4.7 console executable")
    parser.add_argument("--timeout", type=int, default=360, help="per-command timeout in seconds")
    args = parser.parse_args()

    try:
        godot = _godot_path(args.godot)
        headless = [str(godot), "--headless", "--path", str(ROOT)]
        rendered = [
            str(godot), "--path", str(ROOT), "--windowed",
            "--resolution", "2560x1600", "--position", "0,0",
        ]
        _run("Godot parser/editor scan", headless + ["--editor", "--quit"], args.timeout)
        _run("Architecture boundaries", [sys.executable, "-m", "unittest", "tests.test_architecture_boundaries", "-v"], args.timeout)

        probe_dir = ROOT / "features" / "testing"
        probe_names = (
            sorted(
                [path.name for path in probe_dir.glob("*_probe.tscn")]
                + list(EXTERNAL_PROBES)
            )
            if args.full
            else list(QUICK_PROBES)
        )
        for probe_name in probe_names:
            probe_path = EXTERNAL_PROBES.get(probe_name, probe_dir / probe_name)
            if not probe_path.is_file():
                raise FileNotFoundError(f"Required probe is missing: {probe_path}")
            resource = "res://" + probe_path.relative_to(ROOT).as_posix()
            # Focused probes must exercise the complete production path.  The
            # runtime smoke flag intentionally suppresses costly live systems
            # such as race-integrity updates and would make those assertions
            # either impossible or falsely green.
            command = rendered + [resource] if probe_name in RENDERED_PROBES else headless + [resource]
            if args.full and probe_name == "physical_route_traversability_probe.tscn":
                command += ["--", "--three-lines"]
            # Full-course traffic now runs at production 60Hz across all five
            # modes. Keep a bounded allowance without reverting to coarse ticks.
            timeout = max(args.timeout, 1800) if probe_name == "opponent_challenge_probe.tscn" else args.timeout
            _run(probe_name, command, timeout)

        if not args.skip_activities:
            for activity in ACTIVITY_SMOKES:
                _run(
                    f"activity smoke {activity}",
                    headless + ["--", "--smoke-test", f"--activity={activity}"],
                    args.timeout,
                )
    except (FileNotFoundError, RuntimeError) as error:
        print(f"\nQUALITY GATE FAILED: {error}", file=sys.stderr, flush=True)
        return 1

    print(
        f"\nQUALITY GATE PASS: probes={len(probe_names)} "
        f"activities={0 if args.skip_activities else len(ACTIVITY_SMOKES)} full={args.full}",
        flush=True,
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
