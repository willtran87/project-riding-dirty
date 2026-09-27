extends Node
## Regression coverage for compact layout, canonical standings and cue priority.
var _failures: Array[String] = []

func _ready() -> void:
	_run.call_deferred()

func _run() -> void:
	var hud := preload("res://features/hud/race_hud.tscn").instantiate() as RaceHud
	add_child(hud)
	await get_tree().process_frame
	hud.set_process(false)
	hud.apply_accessibility({&"text_scale": 1.0, &"hud_detail": &"FULL"})
	var desktop := hud.get_readability_snapshot()
	hud.apply_hud_viewport_size(Vector2(844, 390))
	var compact := hud.get_readability_snapshot()
	_check(compact.compact and compact.flow_font_size > desktop.flow_font_size, "Compact Flow type was not enlarged")
	_check((compact.instrument_rect as Rect2).size.x > (desktop.instrument_rect as Rect2).size.x, "Compact instruments were not enlarged")
	hud.update_session_snapshot({&"current_lap": 2, &"total_laps": 3, &"gap_ahead_m": 7.5,
		&"classification": [{&"rider_id": &"ROOK", &"position": 1}, {&"rider_id": &"PLAYER", &"position": 2, &"is_player": true}]})
	hud.update_field(9, 12, 7.5, 2.0)
	var standing := hud.get_readability_snapshot()
	_check(standing.classification_position == 2 and standing.field.begins_with("P2/2"), "Position ignored authoritative classification")
	_check(standing.field.contains("LAP 2 / 3"), "Compact HUD lost lap progress")
	_check(standing.field.contains("7.5m"), "Compact HUD lost canonical gap")
	hud.show_race_moment("RIVAL FLOW // SURGE", 0, false)
	hud.show_race_moment("NEED 35 FLOW", 0, false)
	hud.show_camera_view("FIRST PERSON")
	hud.show_preload_toggle_state(true)
	_check(hud.get_readability_snapshot().message.contains("RIVAL"), "Routine feedback overwrote a live rival warning")
	hud.call(&"_process", 2.0)
	hud.show_race_moment("NEED 35 FLOW", 0, false)
	hud.show_race_moment("CLEAN LINE", 1, true)
	_check(hud.get_readability_snapshot().message == "NEED 35 FLOW", "Receipt erased Flow warning")
	hud.show_race_moment("WRONG WAY", 0, false)
	_check(hud.get_readability_snapshot().message == "WRONG WAY", "Safety warning failed to supersede Flow")
	for cycle: int in 3:
		hud.apply_hud_viewport_size(Vector2(2560, 1600))
		var restored := hud.get_readability_snapshot()
		_check(restored.instrument_rect == desktop.instrument_rect and restored.flow_font_size == desktop.flow_font_size, "Layout failed exact restoration on cycle %d" % cycle)
		hud.apply_hud_viewport_size(Vector2(844, 390))
	hud.apply_accessibility({&"text_scale": 1.5})
	_check(hud.get_readability_snapshot().flow_font_size == 45, "Compact type did not respect accessibility scaling")
	EventBus.activity_prepared.emit(&"FREESTYLE")
	_check((hud.get("_best_label") as Label).visible, "Compact Freestyle lost its score")
	hud.apply_accessibility({&"text_scale": 1.0})
	_check(not (hud.get("_lap_label") as Label).visible, "Freestyle acquired a race-only lap display")
	var lighting := preload("res://features/environment/district_lighting.gd")
	var atmosphere := AtmosphereDirector.new()
	add_child(atmosphere)
	for district: StringName in [CourseCatalog.QUARRY_ID, CourseCatalog.PINE_ID, CourseCatalog.MESA_MX_ID]:
		atmosphere.configure_session(&"NIGHT", district)
		var night := atmosphere.get_snapshot()
		_check(float(night.target_ambient_energy) >= 0.42 and float(night.target_sun_energy) >= 0.38, "Night profile lost its route-readability floor")
	atmosphere.queue_free()
	var coach := preload("res://features/career/academy_flow_coach.gd")
	_check(coach.instruction({&"flow": 10.0}, {}, "R2").contains("EARN 14 MORE"), "Flow lesson skipped the earning stage")
	_check(coach.instruction({&"flow": 24.0, &"recommended_flow_mode": &"SURGE"}, {}, "R2").contains("SAVE IT FOR THE AIR"), "Flow lesson recommended the wrong grounded technique")
	_check(coach.instruction({&"flow": 24.0, &"recommended_flow_mode": &"COMPOSE"}, {}, "R2").contains("TAP R2 NOW"), "Flow lesson ignored the exact threshold or configured input")
	_check(coach.instruction({&"active_flow_mode": &"COMPOSE"}, {}, "FLOW").contains("LAND ON BOTH WHEELS"), "Flow lesson claimed completion before landing")
	_check(coach.instruction({}, {&"compose_saves": 1}, "FLOW").contains("LANDING BANKED"), "Flow lesson failed to recognize observed success")
	_check(lighting.values(CourseCatalog.PINE_ID).y < lighting.values(CourseCatalog.MESA_MX_ID).y, "District exposure identity collapsed")
	var environment := Environment.new()
	var sun := DirectionalLight3D.new()
	var fill := DirectionalLight3D.new()
	lighting.apply(environment, sun, fill, CourseCatalog.QUARRY_ID)
	_check(sun.light_specular <= 0.5 and not fill.shadow_enabled and fill.light_specular == 0.0, "Balanced lighting introduced extra shadow/specular cost")
	sun.free()
	fill.free()
	hud.queue_free()
	await get_tree().process_frame
	for failure: String in _failures:
		push_error(failure)
	print("HUD POLISH PROBE: compact=true standings=true priority=true district_lighting=true passed=%s" % str(_failures.is_empty()))
	get_tree().quit(0 if _failures.is_empty() else 1)

func _check(condition: bool, message: String) -> void:
	if not condition:
		_failures.append(message)
