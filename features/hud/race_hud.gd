extends CanvasLayer
class_name RaceHud

const RESULTS_PRESENTER := preload("res://features/hud/race_results_presenter.gd")
const FLOW_COACH := preload("res://features/career/academy_flow_coach.gd")
## Responsive race presentation projected from bike and race signals.

signal results_presented(result: Dictionary)
signal results_dismissed
signal hud_action_requested(action: StringName)

const CourseMapControl = preload("res://features/hud/course_minimap.gd")
const ACADEMY_TRANSMISSION_TRACKER_SCRIPT := preload("res://features/career/academy_transmission_tracker.gd")
const ACADEMY_SURFACE_TRACKER_SCRIPT := preload("res://features/career/academy_surface_tracker.gd")
const PODIUM_CEREMONY_SCRIPT := preload("res://features/hud/podium_ceremony.gd")
const SPONSOR_CONTRACT_CATALOG := preload("res://features/career/sponsor_contract_catalog.gd")
const MESSAGE_POLICY := preload("res://features/hud/race_message_policy.gd")
const STANDING_PRESENTER := preload("res://features/race/race_standing_projection.gd")
const LAYOUT_PRESENTER := preload("res://features/hud/race_hud_layout.gd")

const CREAM := Color("f7e5b2")
const AMBER := Color("ffb52d")
const CYAN := Color("56d6ff")
const DARK := Color(0.035, 0.045, 0.055, 0.88)
const WARNING := Color("ff806b")
const MUTED := Color("8b989f")
const LIVE_STANDING_ROWS := 6
const ACADEMY_OBJECTIVE_LIMIT := 2
const CONTROL_HINT_STAGE_SECONDS := 8.0
const CONTROL_HINT_RACE_SECONDS := 4.5
const CONTROL_HINT_CONTEXT_SECONDS := 3.5
const CONTROL_HINT_FADE_SECONDS := 0.9
const FLOW_DENIED_FEEDBACK_SECONDS := 1.45

var _timer_label: Label
var _best_label: Label
var _checkpoint_label: Label
var _speed_label: Label
var _speed_units_label: Label
var _gear_label: Label
var _assist_label: Label
var _condition_panel: ColorRect
var _condition_label: Label
var _speed_bar: ProgressBar
var _flow_label: Label
var _flow_bar: ProgressBar
var _flow_hint_label: Label
var _flow_cost_marker: ColorRect
var _racecraft_label: Label
var _landing_projection_label: Label
var _landing_projection_bar: ProgressBar
var _countdown_label: Label
var _message_label: Label
var _gate_launch_label: Label
var _controls_panel: ColorRect
var _controls_label: Label
var _paused_label: Label
var _title_label: Label
var _compass_label: Label
var _reward_label: Label
var _line_label: Label
var _line_score_label: Label
var _contract_label: Label
var _modifier_label: Label
var _breakdown_label: Label
var _highlight_overlay: ColorRect
var _highlight_tween: Tween
var _course_map: Control
var _field_label: Label
var _phase_label: Label
var _lap_label: Label
var _flag_label: Label
var _integrity_label: Label
var _standings_panel: Control
var _standings_title: Label
var _standings_rows: Array[Label] = []
var _academy_panel: PanelContainer
var _academy_stack: VBoxContainer
var _academy_title_label: Label
var _academy_description_label: Label
var _academy_coach_label: Label
var _academy_objective_labels: Array[Label] = []
var _results_panel: PanelContainer
var _results_margin: MarginContainer
var _results_stack: VBoxContainer
var _results_title: Label
var _results_summary: Label
var _results_podium: Control
var _results_recap: Label
var _results_debrief: Label
var _results_payoff_panel: PanelContainer
var _results_payoff_flow: HFlowContainer
var _results_payout_label: Label
var _results_unlock_label: Label
var _results_goal_label: Label
var _results_competition: Label
var _results_heading_label: Label
var _results_scroll: ScrollContainer
var _results_rows: VBoxContainer
var _results_row_panels: Array[PanelContainer] = []
var _results_selected_index: int = -1
var _results_player_index: int = -1
var _results_visibility_request: int = 0
var _results_stats: Label
var _results_footer: Label
var _message_time: float = 0.0
var _go_time: float = 0.0
var _flow_text_key: Array = []
var _gate_text_key: Array = []
var _reward_time: float = 0.0
var _reward_queue: Array[Dictionary] = []
var _activity: StringName = &"CIRCUIT"
var _track_id: StringName = CourseCatalog.QUARRY_ID
var _authoritative_route := PackedVector3Array()
var _rival_target_usec: int = 190_000_000
var _last_rival_delta_usec: int = 0
var _has_rival_split: bool = false
var _session_snapshot: Dictionary = {}
var _integrity_snapshot: Dictionary = {}
var _classification: Array[Dictionary] = []
var _holeshot_rider_id: StringName = &""
var _last_integrity_warning: String = ""
var _session_format: StringName = &"SPRINT"
var _session_weather: StringName = &"CLEAR"
var _session_next_weather: StringName = &""
var _session_variable_weather: bool = false
var _race_source: Object
var _hud_root: Control
var _live_hud_root: Control
var _focused_hud_layer: Control
var _full_hud_layer: Control
var _unit_mode: StringName = &"IMPERIAL"
var _high_contrast: bool = false
var _color_safe_mode: StringName = &"OFF"
var _text_scale: float = 1.0
var _hud_detail: StringName = &"FULL"
var _hud_scale: float = 1.0
var _hud_safe_area: float = 0.0
var _reduced_flashes: bool = false
var _control_hint_hold_time: float = 0.0
var _control_hint_opacity: float = 1.0
var _control_hint_pinned: bool = false
var _academy_lesson: Dictionary = {}
var _academy_presentation: Dictionary = {}
var _academy_live_metrics: Dictionary = {}
var _academy_transmission_snapshot: Dictionary = {}
var _last_academy_evaluation: Dictionary = {}
var _last_result: Dictionary = {}
var _last_leaderboard_result: Dictionary = {}
var _last_hotseat_result: Dictionary = {}
var _last_custom_tour_result: Dictionary = {}
var _replay_summary: Dictionary = {}
var _replay_available: bool = false
var _replay_hid_results: bool = false
var _gate_launch_feedback_time: float = 0.0
var _last_gate_launch_result_attempt: int = -1
var _racecraft_snapshot: Dictionary = {}
var _transmission_snapshot: Dictionary = {
	&"mode": &"AUTOMATIC",
	&"gear": 1,
	&"shift_active": false,
}
var _assist_snapshot: Dictionary = {}
var _flow_denied_feedback_time: float = 0.0
var _last_flow_denied_feedback: Dictionary = {}
var _landing_projection_snapshot: Dictionary = {}
var _ground_balance_snapshot: Dictionary = {}
var _completion_message_prefix: String = ""
var _academy_layout_refresh_queued: bool = false
var _results_layout_refresh_queued: bool = false
var _last_career_payoff: Dictionary = {}
var _last_freestyle_trick: Dictionary = {}
var _condition_snapshot: Dictionary = {}
var _compact_hud: bool = false
var _layout_presenter := LAYOUT_PRESENTER.new()


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	_build_hud()
	for label: Label in [_message_label, _integrity_label, _racecraft_label]:
		label.add_theme_stylebox_override(&"normal", preload("res://features/hud/race_feedback_panel.tres"))
		label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
		label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	get_viewport().size_changed.connect(_on_hud_viewport_changed)
	_on_hud_viewport_changed()
	EventBus.race_countdown_changed.connect(_on_countdown_changed)
	EventBus.race_started.connect(_on_race_started)
	EventBus.checkpoint_passed.connect(_on_checkpoint_passed)
	EventBus.race_finished.connect(_on_race_finished)
	EventBus.race_reset.connect(_on_race_reset)
	EventBus.game_paused.connect(_on_game_paused)
	EventBus.activity_prepared.connect(_on_activity_prepared)
	EventBus.activity_started.connect(_on_activity_started)
	EventBus.freestyle_score_changed.connect(_on_freestyle_score_changed)
	EventBus.freestyle_trick_scored.connect(_on_freestyle_trick_scored)
	EventBus.discovery_progress_changed.connect(_on_discovery_progress_changed)
	EventBus.activity_completed.connect(_on_activity_completed)
	Profile.reward_granted.connect(_on_reward_granted)
	Profile.achievement_unlocked.connect(_on_achievement_unlocked)
	InputRouter.input_mode_changed.connect(_on_input_mode_changed)
	InputRouter.bindings_changed.connect(_on_bindings_changed)
	_on_input_mode_changed(InputRouter.input_mode)


func _exit_tree() -> void:
	_unbind_race_source()


func _unhandled_input(event: InputEvent) -> void:
	if _handle_results_navigation_input(event):
		get_viewport().set_input_as_handled()


func initialize(
	player_bike: Node3D,
	initial_track_id: StringName = CourseCatalog.QUARRY_ID,
	authoritative_route: PackedVector3Array = PackedVector3Array()
) -> void:
	_course_map.set(&"player", player_bike)
	if player_bike != null and player_bike.has_signal(&"transmission_changed"):
		var callback := Callable(self, &"update_transmission")
		if not player_bike.is_connected(&"transmission_changed", callback):
			player_bike.connect(&"transmission_changed", callback)
	if player_bike != null and player_bike.has_signal(&"landing_projection_changed"):
		var landing_callback := Callable(self, &"update_landing_projection")
		if not player_bike.is_connected(&"landing_projection_changed", landing_callback):
			player_bike.connect(&"landing_projection_changed", landing_callback)
	if player_bike != null and player_bike.has_signal(&"ground_balance_changed"):
		var balance_callback := Callable(self, &"update_ground_balance")
		if not player_bike.is_connected(&"ground_balance_changed", balance_callback):
			player_bike.connect(&"ground_balance_changed", balance_callback)
	if player_bike != null and player_bike.has_signal(&"condition_changed"):
		var condition_callback := Callable(self, &"update_bike_condition")
		if not player_bike.is_connected(&"condition_changed", condition_callback):
			player_bike.connect(&"condition_changed", condition_callback)
	if player_bike != null and player_bike.has_method(&"get_transmission_snapshot"):
		update_transmission(player_bike.call(&"get_transmission_snapshot") as Dictionary)
	if player_bike != null and player_bike.has_method(&"get_landing_projection_snapshot"):
		update_landing_projection(
			player_bike.call(&"get_landing_projection_snapshot") as Dictionary
		)
	if player_bike != null and player_bike.has_method(&"get_ground_balance_snapshot"):
		update_ground_balance(
			player_bike.call(&"get_ground_balance_snapshot") as Dictionary
		)
	if player_bike != null and player_bike.has_method(&"get_condition_snapshot"):
		update_bike_condition(player_bike.call(&"get_condition_snapshot") as Dictionary)
	configure_track(initial_track_id, authoritative_route)


func bind_race_source(source: Object) -> void:
	## Optional direct binding for a RaceController-like source. Existing callers
	## may continue pushing telemetry through the legacy update_* methods.
	_unbind_race_source()
	_race_source = source
	if _race_source == null:
		return
	_connect_source_signal(&"session_updated", _on_session_snapshot_received)
	_connect_source_signal(&"classification_updated", _on_classification_received)
	_connect_source_signal(&"integrity_updated", _on_integrity_received)
	_connect_source_signal(&"results_ready", _on_results_received)


func unbind_race_source() -> void:
	_unbind_race_source()


func update_session_snapshot(snapshot: Dictionary) -> void:
	## Consumes the canonical race projection. Unknown keys are deliberately
	## ignored so the HUD remains compatible with lean and extended controllers.
	_session_snapshot = snapshot.duplicate(true)
	if snapshot.has(&"event_id"):
		_activity = StringName(snapshot.get(&"event_id", _activity))
	_session_format = StringName(snapshot.get(&"format", _session_format))
	_session_weather = StringName(snapshot.get(&"weather", _session_weather))
	var conditions := snapshot.get(&"conditions", {}) as Dictionary
	_session_variable_weather = bool(conditions.get(&"variable", false))
	_session_next_weather = StringName(conditions.get(&"next_weather", &""))
	var display_name := str(snapshot.get(&"display_name", snapshot.get(&"event_name", "")))
	var phase := StringName(snapshot.get(&"phase", snapshot.get(&"state_name", &"RACING")))
	var current_lap := maxi(int(snapshot.get(&"current_lap", snapshot.get(&"lap", 1))), 1)
	var total_laps := maxi(int(snapshot.get(&"total_laps", snapshot.get(&"laps", 1))), 1)
	var position := maxi(int(snapshot.get(&"position", 1)), 1)
	var field_size := maxi(int(snapshot.get(&"field_size", snapshot.get(&"total_racers", 1))), 1)
	if not display_name.is_empty():
		_title_label.text = "RIDING DIRTY  //  %s" % display_name.to_upper()
	_phase_label.text = _phase_text(phase)
	_phase_label.modulate = _phase_color(phase)
	_lap_label.text = "LAP %d / %d" % [mini(current_lap, total_laps), total_laps]
	_standings_panel.visible = _activity not in [&"FREESTYLE", &"DISCOVERY", &"ACADEMY"]
	_phase_label.visible = _standings_panel.visible and not _compact_hud
	_lap_label.visible = _standings_panel.visible and not _compact_hud
	_flag_label.visible = _standings_panel.visible and not _compact_hud
	var elapsed_usec := int(snapshot.get(&"elapsed_usec", snapshot.get(&"race_time_usec", -1)))
	if elapsed_usec >= 0:
		_timer_label.text = _format_usec(elapsed_usec)
	var gap_ahead := float(snapshot.get(&"gap_ahead_m", snapshot.get(&"gap_ahead", -1.0)))
	var gap_behind := float(snapshot.get(&"gap_behind_m", snapshot.get(&"gap_behind", -1.0)))
	update_field(position, field_size, gap_ahead, gap_behind)
	if snapshot.has(&"checkpoint") or snapshot.has(&"checkpoint_index") or snapshot.has(&"current_checkpoint"):
		var checkpoint := int(snapshot.get(&"checkpoint", snapshot.get(&"checkpoint_index", snapshot.get(&"current_checkpoint", 0))))
		var checkpoint_total := int(snapshot.get(&"checkpoint_total", snapshot.get(&"total_checkpoints", snapshot.get(&"checkpoint_count", 0))))
		if checkpoint_total > 0:
			_checkpoint_label.text = "GATE  %02d / %02d" % [mini(checkpoint + 1, checkpoint_total), checkpoint_total]
	if snapshot.has(&"classification") and not (
		bool(snapshot.get(&"classification_already_emitted", false))
		and _classification == snapshot.get(&"classification", [])
	):
		update_classification(snapshot.get(&"classification", []) as Array)
	if snapshot.has(&"integrity") and snapshot.get(&"integrity") is Dictionary:
		update_integrity(snapshot.get(&"integrity") as Dictionary)
	if snapshot.has(&"flag"):
		update_race_flag(StringName(snapshot.get(&"flag", &"GREEN")))
	_update_academy_live_metrics(snapshot)
	var holeshot_value := StringName(snapshot.get(&"holeshot_rider_id", &""))
	if not holeshot_value.is_empty():
		show_holeshot(holeshot_value, str(snapshot.get(&"holeshot_name", "")))
	if snapshot.has(&"gate_launch") and snapshot.get(&"gate_launch") is Dictionary:
		_update_gate_launch_feedback(snapshot.get(&"gate_launch") as Dictionary, phase)
	if snapshot.has(&"racecraft") and snapshot.get(&"racecraft") is Dictionary:
		update_racecraft_state(snapshot.get(&"racecraft") as Dictionary)


func apply_session_snapshot(snapshot: Dictionary) -> void:
	# Alias for presentation adapters that use apply_* naming.
	update_session_snapshot(snapshot)


func update_session(snapshot: Dictionary) -> void:
	# Main-scene integration alias.
	update_session_snapshot(snapshot)


func update_classification(classification: Array) -> void:
	_classification.clear()
	for value: Variant in classification:
		if value is Dictionary:
			_classification.append((value as Dictionary).duplicate())
	_course_map.call(&"set_racers", _classification)
	_refresh_live_standings()
	update_field(STANDING_PRESENTER.player_position(_classification, 1), _classification.size(),
		float(_session_snapshot.get(&"gap_ahead_m", _session_snapshot.get(&"gap_ahead", -1.0))),
		float(_session_snapshot.get(&"gap_behind_m", _session_snapshot.get(&"gap_behind", -1.0))))


func set_classification(classification: Array) -> void:
	update_classification(classification)


func update_race_phase(phase: StringName) -> void:
	_phase_label.text = _phase_text(phase)
	_phase_label.modulate = _phase_color(phase)


func update_lap_status(current_lap: int, total_laps: int) -> void:
	var safe_total := maxi(total_laps, 1)
	_lap_label.text = "LAP %d / %d" % [clampi(current_lap, 1, safe_total), safe_total]


func update_race_flag(flag: StringName) -> void:
	_set_flag(flag)


func update_integrity(snapshot: Dictionary) -> void:
	_integrity_snapshot = snapshot.duplicate(true)
	var flag := StringName(snapshot.get(&"flag", snapshot.get(&"race_flag", &"CLEAR")))
	if flag == &"WARNING":
		_set_flag(&"YELLOW")
	elif flag == &"RESET_REQUIRED":
		_set_flag(&"RED")
	elif flag not in [&"CLEAR", &"NONE", &""]:
		_set_flag(flag)
	if _activity == &"ACADEMY":
		_update_academy_integrity_feedback(snapshot)
		return
	var warning := str(snapshot.get(&"message", ""))
	if warning.is_empty():
		warning = str(snapshot.get(&"warning", ""))
	if warning in ["NONE", "CLEAR"]:
		warning = ""
	elif warning == "WRONG_WAY":
		warning = "WRONG WAY  //  TURN AROUND"
	elif warning == "OFF_COURSE":
		warning = "OFF COURSE  //  RETURN TO THE RIBBON"
	elif warning in ["CUT", "CUT_DETECTED"]:
		warning = "COURSE CUT  //  PENALTY APPLIED"
	elif warning == "STUCK":
		warning = "BIKE STUCK  //  RESET AVAILABLE"
	elif warning == "MANUAL_RESET":
		warning = "RESET  //  PENALTY APPLIED"
	if warning.is_empty():
		if bool(snapshot.get(&"wrong_way", false)):
			warning = "WRONG WAY  //  TURN AROUND"
		elif bool(snapshot.get(&"off_course", false)):
			warning = "OFF COURSE  //  RETURN TO THE RIBBON"
		elif bool(snapshot.get(&"cut_detected", snapshot.get(&"cut", false))):
			warning = "COURSE CUT  //  PENALTY APPLIED"
	var penalty_usec := int(snapshot.get(&"penalty_usec", snapshot.get(&"total_penalty_usec", 0)))
	if warning.is_empty() and penalty_usec > 0:
		warning = "PENALTY  +%.1fs" % (float(penalty_usec) / 1_000_000.0)
	_integrity_label.text = warning
	_integrity_label.visible = not warning.is_empty()
	_integrity_label.modulate = WARNING if bool(snapshot.get(&"run_valid", snapshot.get(&"valid", true))) else Color("ff4e45")
	if not warning.is_empty() and warning != _last_integrity_warning:
		_pulse_warning()
	_last_integrity_warning = warning


func _update_academy_integrity_feedback(snapshot: Dictionary) -> void:
	var warning_code := StringName(snapshot.get(&"warning", &"NONE"))
	var warning := ""
	match warning_code:
		&"WRONG_WAY": warning = "COACH  //  TURN BACK TOWARD THE NEXT GATE"
		&"OFF_COURSE": warning = "COACH  //  RETURN TO THE LIT RIBBON"
		&"CUT", &"CUT_DETECTED": warning = "COACH  //  FOLLOW EVERY GATE  //  TRY AGAIN"
		&"STUCK": warning = "COACH  //  BIKE STUCK  //  RETURNING TO A SAFE GATE"
		&"MANUAL_RESET": warning = "COACH  //  SAFE REJOIN  //  KEEP GOING"
		&"AUTO_RECOVERY", &"AUTO_TIPPED", &"AUTO_WORLD_FALL":
			warning = "COACH  //  AUTO RECOVERY  //  KEEP GOING"
	_integrity_label.text = warning
	_integrity_label.visible = not warning.is_empty()
	var needs_correction := warning_code in [&"WRONG_WAY", &"OFF_COURSE", &"CUT", &"CUT_DETECTED", &"STUCK"]
	_integrity_label.modulate = AMBER if needs_correction else Color("7bd66f")
	if not warning.is_empty() and warning != _last_integrity_warning:
		if needs_correction:
			_pulse_warning()
		else:
			_pulse_highlight()
	_last_integrity_warning = warning


func set_integrity_snapshot(snapshot: Dictionary) -> void:
	update_integrity(snapshot)


func show_holeshot(rider_id: StringName, display_name: String = "") -> void:
	if rider_id.is_empty() or rider_id == _holeshot_rider_id:
		return
	_holeshot_rider_id = rider_id
	var rider_name := display_name
	if rider_name.is_empty():
		for racer: Dictionary in _classification:
			if StringName(racer.get(&"rider_id", &"")) == rider_id:
				rider_name = str(racer.get(&"display_name", rider_id))
				break
	if rider_name.is_empty():
		rider_name = "YOU" if rider_id == &"PLAYER" else String(rider_id).replace("_", " ")
	show_race_moment("HOLESHOT  //  %s" % rider_name.to_upper(), 0, rider_id == &"PLAYER")
	_refresh_live_standings()


func show_results(result: Dictionary) -> void:
	dismiss_control_hints()
	_completion_message_prefix = ""
	var result_identity_changed := (
		str(_last_result.get(&"signature", "")) != str(result.get(&"signature", ""))
		or StringName(_last_result.get(&"competition_id", &"")) != StringName(result.get(&"competition_id", &""))
	)
	if result_identity_changed:
		_last_leaderboard_result.clear()
		_last_hotseat_result.clear()
		_last_custom_tour_result.clear()
		_replay_summary.clear()
		_replay_available = false
	_last_result = result.duplicate(true)
	var payoff_value: Variant = result.get(&"career_payoff", {})
	_last_career_payoff = (
		(payoff_value as Dictionary).duplicate(true) if payoff_value is Dictionary else {}
	)
	var academy_value: Variant = result.get(&"academy_evaluation", {})
	_last_academy_evaluation = (academy_value as Dictionary).duplicate(true) if academy_value is Dictionary else {}
	_holeshot_rider_id = StringName(result.get(&"holeshot_rider_id", _holeshot_rider_id))
	var classification_value: Variant = result.get(&"classification", [])
	if classification_value is Array:
		update_classification(classification_value as Array)
	_results_title.text = _results_heading(result)
	_results_summary.text = _results_summary_text(result)
	var academy_results := not _last_academy_evaluation.is_empty()
	_results_podium.visible = not academy_results
	_results_recap.visible = not academy_results
	if academy_results:
		_results_podium.call(&"clear")
		_results_recap.text = ""
		_results_debrief.text = ""
		_results_debrief.visible = false
	else:
		_results_podium.call(&"present", _classification, result, Profile.get_rider_cosmetics())
		_results_recap.text = _results_event_recap_text(result)
		var debrief_value: Variant = result.get(&"rider_debrief", {})
		var debrief: Dictionary = debrief_value as Dictionary if debrief_value is Dictionary else {}
		_results_debrief.text = str(debrief.get(&"summary", ""))
		_results_debrief.visible = not _results_debrief.text.is_empty()
	_refresh_results_payoff(result)
	_results_competition.visible = (
		_last_academy_evaluation.is_empty()
		and InputRouter.input_mode != InputRouter.INPUT_MODE_TOUCH
		and _text_scale <= 1.35
	)
	_refresh_results_competition()
	if not _last_academy_evaluation.is_empty():
		_results_heading_label.text = "OBJECTIVE  //  MEASURED RESULT  //  BRONZE / SILVER / GOLD"
		_populate_academy_results(_last_academy_evaluation)
	else:
		_results_heading_label.text = "POS     RIDER                         STATUS             TIME / GAP"
		_populate_results_rows(_classification)
	_results_stats.text = _results_stats_text(result)
	var next_event_name := str(result.get(&"next_event_name", "")).strip_edges()
	if not _last_academy_evaluation.is_empty():
		var lesson_id := StringName(_last_academy_evaluation.get(&"lesson_id", &""))
		var next_lesson_id := StringName(result.get(&"academy_next_lesson_id", lesson_id))
		var next_lesson_name := str(result.get(&"academy_next_lesson_name", "ACADEMY LESSON")).to_upper()
		var passed := bool(_last_academy_evaluation.get(&"passed", false))
		_results_footer.text = _academy_results_footer_text(
			lesson_id, next_lesson_id, next_lesson_name, passed
		)
	else:
		_refresh_results_footer(next_event_name)
	_results_panel.visible = true
	_queue_results_layout_refresh()
	_queue_results_selection_visibility()
	if _academy_panel != null:
		_academy_panel.visible = false
	_phase_label.text = "OFFICIAL RESULTS"
	_phase_label.modulate = CYAN
	_set_flag(&"CHECKERED")
	_message_label.text = ""
	_message_time = 0.0
	results_presented.emit(result.duplicate(true))


func present_results(result: Dictionary) -> void:
	show_results(result)


func show_activity_progression_payoff(payoff: Dictionary) -> void:
	## Freestyle and Discovery use the compact completion card rather than the
	## classification Results panel. Append the same authoritative run delta after
	## their completion handler has installed its persistent message.
	if payoff.is_empty() or _completion_message_prefix.is_empty():
		return
	var career_line := _activity_progression_line(payoff)
	if career_line.is_empty():
		return
	_completion_message_prefix += "\n%s" % career_line
	_refresh_completion_message()


func hide_results() -> void:
	if not _results_panel.visible:
		return
	_results_panel.visible = false
	_refresh_academy_panel()
	results_dismissed.emit()


func request_results_action(action: StringName) -> void:
	## Lets controller/input adapters route explicit UI actions without the HUD
	## owning gameplay input bindings.
	hud_action_requested.emit(action)


func get_session_snapshot() -> Dictionary:
	return _session_snapshot.duplicate(true)


func get_gate_launch_feedback_snapshot() -> Dictionary:
	return {
		&"text": _gate_launch_label.text if _gate_launch_label != null else "",
		&"visible": _gate_launch_label != null and _gate_launch_label.visible,
		&"seconds_remaining": _gate_launch_feedback_time,
		&"result_attempt": _last_gate_launch_result_attempt,
	}


func get_integrity_snapshot() -> Dictionary:
	return _integrity_snapshot.duplicate(true)


func get_displayed_classification() -> Array[Dictionary]:
	return _classification.duplicate(true)


func configure_academy_lesson(lesson: Dictionary) -> void:
	_academy_lesson = lesson.duplicate(true)
	var presentation_value: Variant = _academy_lesson.get(&"presentation", {})
	_academy_presentation = (
		(presentation_value as Dictionary).duplicate(true)
		if presentation_value is Dictionary else {}
	)
	_academy_live_metrics.clear()
	_academy_transmission_snapshot.clear()
	_apply_activity_presentation_scope()
	_refresh_academy_panel()


func _apply_activity_presentation_scope() -> void:
	var academy_active := _activity == &"ACADEMY"
	var show_line := not academy_active or bool(_academy_presentation.get(&"show_line_feedback", false))
	var show_contract := not academy_active or bool(_academy_presentation.get(&"show_sponsor_contract", false))
	var show_modifier := not academy_active or bool(_academy_presentation.get(&"show_daily_modifier", false))
	var show_flow := not academy_active or bool(_academy_presentation.get(&"show_flow_meter", false))
	var racecraft_focus := StringName(_academy_presentation.get(&"racecraft_focus", &"NONE"))
	var show_racecraft := not academy_active or racecraft_focus != &"NONE"
	if _line_label != null:
		_line_label.visible = show_line
		if not show_line:
			_line_label.text = ""
	if _line_score_label != null:
		_line_score_label.visible = show_line
		if not show_line:
			_line_score_label.text = ""
	if _contract_label != null:
		_contract_label.visible = show_contract
		if not show_contract:
			_contract_label.text = ""
	if _modifier_label != null:
		_modifier_label.visible = show_modifier
		if not show_modifier:
			_modifier_label.text = ""
	if _flow_label != null:
		_flow_label.visible = show_flow
	if _flow_bar != null:
		_flow_bar.visible = show_flow
	if _racecraft_label != null:
		_racecraft_label.visible = show_racecraft
		if not show_racecraft:
			_racecraft_label.text = ""


func get_academy_presentation_snapshot() -> Dictionary:
	var objective_texts := PackedStringArray()
	for label: Label in _academy_objective_labels:
		if not label.text.is_empty():
			objective_texts.append(label.text)
	return {
		&"lesson_id": StringName(_academy_lesson.get(&"lesson_id", &"")),
		&"title": _academy_title_label.text if _academy_title_label != null else "",
		&"description": _academy_description_label.text if _academy_description_label != null else "",
		&"coach": _academy_coach_label.text if _academy_coach_label != null else "",
		&"coach_visible": _academy_coach_label != null and _academy_coach_label.visible,
		&"objectives": objective_texts,
		&"visible": _academy_panel != null and _academy_panel.visible,
		&"presentation": _academy_presentation.duplicate(true),
		&"line_visible": _line_label != null and _line_label.visible,
		&"line_text": _line_label.text if _line_label != null else "",
		&"line_score_visible": _line_score_label != null and _line_score_label.visible,
		&"line_score_text": _line_score_label.text if _line_score_label != null else "",
		&"contract_visible": _contract_label != null and _contract_label.visible,
		&"contract_text": _contract_label.text if _contract_label != null else "",
		&"modifier_visible": _modifier_label != null and _modifier_label.visible,
		&"modifier_text": _modifier_label.text if _modifier_label != null else "",
		&"racecraft_visible": _racecraft_label != null and _racecraft_label.visible,
		&"racecraft_text": _racecraft_label.text if _racecraft_label != null else "",
		&"flow_meter_visible": _flow_label != null and _flow_label.visible and _flow_bar != null and _flow_bar.visible,
		&"integrity_visible": _integrity_label != null and _integrity_label.visible,
		&"integrity_text": _integrity_label.text if _integrity_label != null else "",
		&"message_text": _message_label.text if _message_label != null else "",
		&"message_positive": _message_label != null and _message_label.modulate.is_equal_approx(CYAN),
		&"input_mode": InputRouter.input_mode,
		&"binding_revision": InputRouter.binding_revision,
		&"text_scale": _text_scale,
		&"panel_rect": _academy_panel.get_global_rect() if _academy_panel != null else Rect2(),
		&"content_rect": _academy_stack.get_global_rect() if _academy_stack != null else Rect2(),
		&"coach_rect": _academy_coach_label.get_global_rect() if _academy_coach_label != null else Rect2(),
		&"content_fits": _academy_content_fits(),
		&"line_fit": _academy_line_fit_snapshot(),
		&"live_metrics": _academy_live_metrics.duplicate(true),
		&"transmission": _academy_transmission_snapshot.duplicate(true),
		&"evaluation": _last_academy_evaluation.duplicate(true),
		&"results_title": _results_title.text if _results_title != null else "",
		&"results_summary": _results_summary.text if _results_summary != null else "",
		&"results_heading": _results_heading_label.text if _results_heading_label != null else "",
		&"results_stats": _results_stats.text if _results_stats != null else "",
		&"result_row_count": _results_rows.get_child_count() if _results_rows != null else 0,
	}


func update_leaderboard_result(result: Dictionary) -> void:
	## RaceServices emits this after the official result. Keep local-board and
	## local-duel payloads identity-bound so stale competition data cannot decorate
	## another event's official result.
	if _last_result.is_empty():
		return
	if StringName(result.get("kind", &"")) == &"HOTSEAT":
		var snapshot_value: Variant = result.get("snapshot", {})
		if not snapshot_value is Dictionary:
			return
		var snapshot := snapshot_value as Dictionary
		if str(snapshot.get(&"challenge_id", "")) != str(_last_result.get(&"challenge_id", "")):
			return
		_last_hotseat_result = result.duplicate(true)
		_refresh_results_competition()
		_refresh_results_footer(str(_last_result.get(&"next_event_name", "")).strip_edges())
		return
	if StringName(result.get("kind", &"")) == &"CUSTOM_TOUR":
		var tour_snapshot_value: Variant = result.get("snapshot", {})
		if not tour_snapshot_value is Dictionary:
			return
		var tour_snapshot := tour_snapshot_value as Dictionary
		if StringName(result.get(&"event_id", &"")) != StringName(_last_result.get(&"event_id", &"")):
			return
		if StringName(tour_snapshot.get(&"last_result_event_id", &"")) != StringName(_last_result.get(&"event_id", &"")):
			return
		_last_custom_tour_result = result.duplicate(true)
		_refresh_results_competition()
		_refresh_results_footer(str(_last_result.get(&"next_event_name", "")).strip_edges())
		return
	if result.has("kind"):
		return
	var entry_value: Variant = result.get("entry", {})
	if not entry_value is Dictionary:
		return
	var entry := entry_value as Dictionary
	if str(entry.get("run_signature", "")) != str(_last_result.get(&"signature", "")):
		return
	_last_leaderboard_result = result.duplicate(true)
	_refresh_results_competition()
	_refresh_results_footer(str(_last_result.get(&"next_event_name", "")).strip_edges())


func update_replay_available(summary: Dictionary) -> void:
	var replay_competition_id := StringName(summary.get(&"competition_id", &""))
	var result_competition_id := StringName(_last_result.get(&"competition_id", &""))
	var identity_matches := not _last_result.is_empty() and replay_competition_id == result_competition_id
	_replay_summary = summary.duplicate(true) if identity_matches else {}
	_replay_available = (
		identity_matches
		and int(summary.get(&"samples", 0)) >= 2
		and int(summary.get(&"duration_usec", 0)) > 0
	)
	_refresh_results_competition()
	if not _last_result.is_empty():
		_refresh_results_footer(str(_last_result.get(&"next_event_name", "")).strip_edges())


func update_replay_state(active: bool) -> void:
	## A replay cannot be watched through an opaque classification panel. Preserve
	## the official card and restore it when the existing replay toggle exits.
	if active:
		_replay_hid_results = _results_panel != null and _results_panel.visible
		if _replay_hid_results:
			_results_panel.visible = false
		return
	if _replay_hid_results and _results_panel != null and not _last_result.is_empty():
		_results_panel.visible = true
		_queue_results_selection_visibility()
	_replay_hid_results = false


func get_competition_presentation_snapshot() -> Dictionary:
	return {
		&"visible": _results_competition != null and _results_competition.visible,
		&"title": _results_title.text if _results_title != null else "",
		&"summary": _results_summary.text if _results_summary != null else "",
		&"podium": (
			_results_podium.call(&"get_presentation_snapshot")
			if _results_podium != null else {}
		),
		&"event_recap": _results_recap.text if _results_recap != null else "",
		&"rider_debrief": (
			(_last_result.get(&"rider_debrief", {}) as Dictionary).duplicate(true)
			if _last_result.get(&"rider_debrief", {}) is Dictionary else {}
		),
		&"rider_debrief_text": _results_debrief.text if _results_debrief != null else "",
		&"text": _results_competition.text if _results_competition != null else "",
		&"footer": _results_footer.text if _results_footer != null else "",
		&"replay_available": _replay_available,
		&"replay": _replay_summary.duplicate(true),
		&"leaderboard": _last_leaderboard_result.duplicate(true),
		&"local_duel": _last_hotseat_result.duplicate(true),
		&"custom_tour": _last_custom_tour_result.duplicate(true),
		&"result_event": StringName(_last_result.get(&"event_id", &"")),
		&"result_challenge_id": StringName(_last_result.get(&"challenge_id", &"")),
		&"result_competition_id": StringName(_last_result.get(&"competition_id", &"")),
		&"replay_competition_id": StringName(_replay_summary.get(&"competition_id", &"")),
		&"results_visible": _results_panel != null and _results_panel.visible,
	}


func get_results_navigation_snapshot() -> Dictionary:
	var selected: Control
	if _results_selected_index >= 0 and _results_selected_index < _results_row_panels.size():
		selected = _results_row_panels[_results_selected_index]
	var selected_visible := false
	if _results_scroll != null and is_instance_valid(selected):
		var scroll_rect := _results_scroll.get_global_rect()
		var selected_rect := selected.get_global_rect()
		selected_visible = (
			selected_rect.position.y >= scroll_rect.position.y - 0.5
			and selected_rect.position.y + selected_rect.size.y <= scroll_rect.position.y + scroll_rect.size.y + 0.5
		)
	var maximum_scroll := 0.0
	if _results_scroll != null:
		var scroll_bar := _results_scroll.get_v_scroll_bar()
		maximum_scroll = maxf(scroll_bar.max_value - scroll_bar.page, 0.0)
	return {
		&"row_count": _results_row_panels.size(),
		&"selected_index": _results_selected_index,
		&"player_index": _results_player_index,
		&"selected_visible": selected_visible,
		&"scroll_vertical": _results_scroll.scroll_vertical if _results_scroll != null else 0,
		&"maximum_scroll": maximum_scroll,
		&"mouse_scroll_enabled": _results_scroll != null and _results_scroll.mouse_filter != Control.MOUSE_FILTER_IGNORE,
		&"navigation_prompt": _results_navigation_prompt(),
		&"input_mode": InputRouter.input_mode,
		&"panel_rect": _results_panel.get_global_rect() if _results_panel != null else Rect2(),
		&"content_rect": _results_stack.get_global_rect() if _results_stack != null else Rect2(),
		&"payoff_rect": _results_payoff_panel.get_global_rect() if _results_payoff_panel != null and _results_payoff_panel.visible else Rect2(),
		&"classification_rect": _results_scroll.get_global_rect() if _results_scroll != null else Rect2(),
		&"footer_rect": _results_footer.get_global_rect() if _results_footer != null else Rect2(),
		&"viewport_rect": get_viewport().get_visible_rect(),
		&"content_fits": _results_content_fits(),
		&"line_fit": _results_line_fit_snapshot(),
		&"horizontal_scroll_disabled": _results_scroll != null and _results_scroll.horizontal_scroll_mode == ScrollContainer.SCROLL_MODE_DISABLED,
		&"payoff": _last_career_payoff.duplicate(true),
		&"payout_text": _results_payout_label.text if _results_payout_label != null else "",
		&"career_text": _results_unlock_label.text if _results_unlock_label != null else "",
		&"goal_text": _results_goal_label.text if _results_goal_label != null else "",
	}


func _handle_results_navigation_input(event: InputEvent) -> bool:
	if _results_panel == null or not _results_panel.visible:
		return false
	if not _last_academy_evaluation.is_empty() or _results_row_panels.is_empty():
		return false
	var command := &""
	if event.is_action_pressed(InputRouter.EVENT_PREVIOUS, true):
		command = &"PREVIOUS"
	elif event.is_action_pressed(InputRouter.EVENT_NEXT, true):
		command = &"NEXT"
	elif event.is_action_pressed(InputRouter.PAGE_PREVIOUS, true):
		command = &"PAGE_PREVIOUS"
	elif event.is_action_pressed(InputRouter.PAGE_NEXT, true):
		command = &"PAGE_NEXT"
	elif event.is_action_pressed(InputRouter.RESULTS_FIRST) and not event.is_echo():
		command = &"FIRST"
	elif event.is_action_pressed(InputRouter.RESULTS_LAST) and not event.is_echo():
		command = &"LAST"
	if command.is_empty():
		return false
	match command:
		&"PREVIOUS": _move_results_selection(-1)
		&"NEXT": _move_results_selection(1)
		&"PAGE_PREVIOUS": _move_results_selection(-5)
		&"PAGE_NEXT": _move_results_selection(5)
		&"FIRST": _set_results_selection(0)
		&"LAST": _set_results_selection(_results_row_panels.size() - 1)
	EventBus.interface_feedback_requested.emit(&"NAVIGATE", &"RESULTS_SELECTION")
	return true


func _on_results_scroll_gui_input(event: InputEvent) -> void:
	if _handle_results_mouse_scroll(event):
		_results_scroll.accept_event()


func _handle_results_mouse_scroll(event: InputEvent) -> bool:
	if _results_scroll == null or _results_panel == null or not _results_panel.visible:
		return false
	if not event is InputEventMouseButton:
		return false
	var mouse_event := event as InputEventMouseButton
	if not mouse_event.pressed or mouse_event.button_index not in [MOUSE_BUTTON_WHEEL_UP, MOUSE_BUTTON_WHEEL_DOWN]:
		return false
	var scroll_bar := _results_scroll.get_v_scroll_bar()
	var maximum_scroll := maxi(roundi(scroll_bar.max_value - scroll_bar.page), 0)
	if maximum_scroll <= 0:
		return false
	var direction := -1 if mouse_event.button_index == MOUSE_BUTTON_WHEEL_UP else 1
	var step := maxi(roundi(maxf(48.0, _results_scroll.size.y * 0.18) * maxf(mouse_event.factor, 1.0)), 1)
	_results_scroll.scroll_vertical = clampi(_results_scroll.scroll_vertical + direction * step, 0, maximum_scroll)
	EventBus.interface_feedback_requested.emit(&"NAVIGATE", &"RESULTS_SCROLL")
	return true


func _move_results_selection(direction: int) -> void:
	_set_results_selection(_results_selected_index + direction)


func _set_results_selection(index: int) -> void:
	if _results_row_panels.is_empty():
		_results_selected_index = -1
		return
	_results_selected_index = clampi(index, 0, _results_row_panels.size() - 1)
	_refresh_results_row_styles()
	_queue_results_selection_visibility()


func _queue_results_selection_visibility() -> void:
	_results_visibility_request += 1
	call_deferred(&"_scroll_results_selection_into_view", _results_visibility_request)


func _scroll_results_selection_into_view(request_id: int) -> void:
	await get_tree().process_frame
	if request_id != _results_visibility_request or _results_scroll == null:
		return
	if _results_selected_index < 0 or _results_selected_index >= _results_row_panels.size():
		return
	var selected := _results_row_panels[_results_selected_index]
	if is_instance_valid(selected):
		_results_scroll.ensure_control_visible(selected)


func is_results_visible() -> bool:
	return _results_panel.visible


func show_control_hints(duration: float = CONTROL_HINT_CONTEXT_SECONDS) -> void:
	## Presentation adapters can briefly re-stage the learned controls after a
	## device change or tutorial beat without making them a permanent HUD block.
	if _controls_panel == null or _controls_label == null:
		return
	_control_hint_hold_time = maxf(duration, 0.0)
	_set_control_hint_opacity(1.0)


func dismiss_control_hints(immediate: bool = false) -> void:
	_control_hint_hold_time = 0.0
	if immediate:
		_set_control_hint_opacity(0.0)


func get_control_hint_state() -> Dictionary:
	return {
		&"visible": _controls_panel != null and _controls_panel.visible,
		&"opacity": _control_hint_opacity,
		&"hold_seconds": _control_hint_hold_time,
		&"pinned": _control_hint_pinned,
		&"panel_size": _controls_panel.size if _controls_panel != null else Vector2.ZERO,
		&"text": _controls_label.text if _controls_label != null else "",
		&"input_mode": InputRouter.input_mode,
		&"binding_revision": InputRouter.binding_revision,
	}


func get_control_prompt_snapshot() -> Dictionary:
	return {
		&"input_mode": InputRouter.input_mode,
		&"binding_revision": InputRouter.binding_revision,
		&"controls": _controls_label.text if _controls_label != null else "",
		&"racecraft": _racecraft_label.text if _racecraft_label != null else "",
		&"paused": _paused_label.text if _paused_label != null else "",
		&"message": _message_label.text if _message_label != null else "",
		&"countdown": _countdown_label.text if _countdown_label != null else "",
		&"flow": _flow_label.text if _flow_label != null else "",
		&"flow_hint": _flow_hint_label.text if _flow_hint_label != null else "",
		&"line": (
			_line_label.text
			if _line_label != null and _line_label.visible else ""
		),
		&"line_score": (
			_line_score_label.text
			if _line_score_label != null and _line_score_label.visible else ""
		),
		&"results_footer": _results_footer.text if _results_footer != null else "",
		&"results_competition": _results_competition.text if _results_competition != null else "",
	}


func configure_track(track_id: StringName, authoritative_route: PackedVector3Array) -> void:
	_track_id = track_id
	_authoritative_route = authoritative_route.duplicate()
	_course_map.call(&"configure_route", track_id, authoritative_route)


func get_minimap_route_points() -> PackedVector3Array:
	return _course_map.call(&"get_route_points") as PackedVector3Array


func _update_gate_launch_feedback(snapshot: Dictionary, phase: StringName) -> void:
	if _gate_launch_label == null:
		return
	var active := bool(snapshot.get(&"active", false))
	var finalized := bool(snapshot.get(&"finalized", false))
	if active:
		_gate_launch_feedback_time = 0.0
		var prompt := str(snapshot.get(&"prompt", "STAGE  //  HOLD THROTTLE"))
		var throttle_percent := roundi(clampf(float(snapshot.get(&"throttle", 0.0)), 0.0, 1.0) * 100.0)
		var brake_percent := roundi(clampf(float(snapshot.get(&"brake", 0.0)), 0.0, 1.0) * 100.0)
		var text_key := [prompt, throttle_percent, brake_percent, bool(snapshot.get(&"brake_staged", false)),
			InputRouter.input_mode, InputRouter.binding_revision]
		if _gate_launch_label.visible and text_key == _gate_text_key:
			return
		_gate_text_key = text_key
		var throttle_key := InputRouter.get_action_label(&"throttle", InputRouter.input_mode, 1)
		var brake_key := InputRouter.get_action_label(&"brake", InputRouter.input_mode, 1)
		_gate_launch_label.text = "%s\n%s THROTTLE %03d%%  //  %s BRAKE %03d%%" % [prompt, throttle_key, throttle_percent, brake_key, brake_percent]
		_gate_launch_label.modulate = WARNING if prompt.begins_with("DROP BRAKE") else CYAN if bool(snapshot.get(&"brake_staged", false)) and throttle_percent >= 45 else AMBER
		_gate_launch_label.visible = true
		return
	if finalized and phase in [&"RACING", &"PRACTICE", &"QUALIFYING"]:
		var attempt_id := int(snapshot.get(&"attempt_id", -1))
		if attempt_id == _last_gate_launch_result_attempt:
			return
		_last_gate_launch_result_attempt = attempt_id
		var multiplier := clampf(float(snapshot.get(&"drive_multiplier", 1.0)), 0.94, 1.08)
		var drive_percent := roundi((multiplier - 1.0) * 100.0)
		var drive_text := "+%d%% DRIVE" % drive_percent if drive_percent > 0 else "%d%% DRIVE" % drive_percent if drive_percent < 0 else "NEUTRAL DRIVE"
		var outcome := str(snapshot.get(&"outcome", &"CLEAN_GATE")).replace("_", " ")
		_gate_launch_label.text = "%s  //  %s" % [outcome, drive_text]
		_gate_launch_label.modulate = CYAN if drive_percent > 0 else WARNING if drive_percent < 0 else CREAM
		_gate_launch_label.visible = true
		_gate_launch_feedback_time = 2.1
		return
	if phase in [&"WAITING", &"STAGING", &"COUNTDOWN"]:
		_gate_launch_feedback_time = 0.0
		_gate_launch_label.text = ""
		_gate_launch_label.visible = false


func _process(delta: float) -> void:
	_update_control_hints(delta)
	_update_flow_denied_feedback(delta)
	_message_label.visible = not _message_label.text.is_empty() and not _integrity_label.visible and not (
		_line_label.is_visible_in_tree()
		and not _line_label.text.is_empty()
		and _message_label.text == _line_label.text
	)
	_racecraft_label.visible = not _racecraft_label.text.is_empty() and not _integrity_label.visible
	if _compact_hud and _text_scale > 1.25:
		# Critical text owns the left lane at large type; scoring remains on Results.
		var critical := _message_label.visible or _integrity_label.visible or _gate_launch_label.visible
		_line_label.visible = not critical and (_activity != &"ACADEMY" or bool(_academy_presentation.get(&"show_line_feedback", false)))
		_line_score_label.visible = _line_label.visible
		_reward_label.visible = not critical
		if _message_label.visible or _integrity_label.visible:
			_gate_launch_label.visible = false
	# Start feedback owns its lifetime; technique events must never prolong GO.
	if _go_time > 0.0:
		_go_time = maxf(_go_time - delta, 0.0)
		if _go_time <= 0.0 and _countdown_label.text == "GO!":
			_countdown_label.text = ""
	if _gate_launch_feedback_time > 0.0:
		_gate_launch_feedback_time = maxf(_gate_launch_feedback_time - delta, 0.0)
		if _gate_launch_feedback_time <= 0.0 and _gate_launch_label != null:
			_gate_launch_label.text = ""
			_gate_launch_label.visible = false
	if _message_time > 0.0:
		_message_time -= delta
		if _message_time <= 0.0:
			_message_label.text = ""
	if _reward_time > 0.0:
		_reward_time -= delta
		if _reward_time <= 0.0:
			_reward_label.text = ""
			_present_next_reward()


func update_telemetry(speed_mph: float, _throttle: float, grounded: bool) -> void:
	var display_speed := speed_mph * 1.609344 if _unit_mode == &"METRIC" else speed_mph
	_speed_label.text = "%03d" % int(round(display_speed))
	_speed_bar.value = clampf(display_speed, 0.0, 132.0 if _unit_mode == &"METRIC" else 82.0)
	_speed_label.modulate = AMBER if grounded else CYAN


func update_bike_condition(snapshot: Dictionary) -> void:
	_condition_snapshot = snapshot.duplicate(true)
	if _condition_panel == null or _condition_label == null:
		return
	var visible := bool(snapshot.get(&"visible", false))
	_condition_panel.visible = visible
	_condition_label.visible = visible
	if not visible:
		_condition_label.text = ""
		return
	var condition := clampi(int(snapshot.get(&"condition_percent", 100)), 0, 100)
	var status := StringName(snapshot.get(&"status", &"READY"))
	var label := str(snapshot.get(&"label", status)).to_upper()
	_condition_label.text = "BIKE %s  //  %d%%" % [label, condition]
	_condition_label.modulate = WARNING if status in [&"DAMAGED", &"CRITICAL"] else AMBER


func show_bike_damage(damage: int, snapshot: Dictionary) -> void:
	update_bike_condition(snapshot)
	if damage <= 0:
		return
	var condition := clampi(int(snapshot.get(&"condition_percent", 100)), 0, 100)
	var label := str(snapshot.get(&"label", "WORN")).to_upper()
	_message_label.text = "BIKE DAMAGE  -%d  //  %d%%  //  %s" % [
		damage, condition, label,
	]
	_message_label.modulate = WARNING
	_message_time = 2.4
	_pulse_warning()


func get_bike_condition_presentation_snapshot() -> Dictionary:
	return {
		&"condition": _condition_snapshot.duplicate(true),
		&"text": _condition_label.text if _condition_label != null else "",
		&"visible": (
			_condition_label != null
			and _condition_label.visible
			and _live_hud_root != null
			and _live_hud_root.visible
		),
		&"message": _message_label.text if _message_label != null else "",
		&"warning_polarity": (
			_message_label != null and _message_label.modulate.is_equal_approx(WARNING)
		),
	}


func update_landing_projection(snapshot: Dictionary) -> void:
	_landing_projection_snapshot = snapshot.duplicate(true)
	if _landing_projection_label == null or _landing_projection_bar == null:
		return
	var visible := bool(snapshot.get(&"visible", false))
	_landing_projection_label.visible = visible
	_landing_projection_bar.visible = visible
	if not visible:
		_landing_projection_label.text = ""
		_landing_projection_bar.value = 0.0
		return
	var state := StringName(snapshot.get(&"state", &"SEARCH"))
	var color := (
		CYAN
		if state == &"SET"
		else WARNING
		if state == &"DANGER"
		else AMBER
		if state == &"ADJUST"
		else CREAM
	)
	_landing_projection_label.text = str(
		snapshot.get(&"text", "LANDING // SCAN RECEIVER")
	)
	_landing_projection_label.modulate = color
	_landing_projection_bar.value = clampf(
		float(snapshot.get(&"confidence_percent", 0.0)),
		0.0,
		100.0
	)
	_landing_projection_bar.modulate = color


func get_landing_projection_presentation_snapshot() -> Dictionary:
	return {
		&"projection": _landing_projection_snapshot.duplicate(true),
		&"text": (
			_landing_projection_label.text
			if _landing_projection_label != null else ""
		),
		&"visible": (
			_landing_projection_label != null
			and _landing_projection_label.visible
			and _live_hud_root != null
			and _live_hud_root.visible
		),
		&"confidence": (
			_landing_projection_bar.value
			if _landing_projection_bar != null else 0.0
		),
		&"rect": (
			_landing_projection_label.get_global_rect()
			if _landing_projection_label != null else Rect2()
		),
	}


func update_ground_balance(snapshot: Dictionary) -> void:
	_ground_balance_snapshot = snapshot.duplicate(true)
	if _landing_projection_label == null or _landing_projection_bar == null:
		return
	var visible := bool(snapshot.get(&"active", false))
	_landing_projection_label.visible = visible
	_landing_projection_bar.visible = visible
	if not visible:
		_landing_projection_label.text = ""
		_landing_projection_bar.value = 0.0
		return
	var state := StringName(snapshot.get(&"state", &"IDLE"))
	var color := AMBER if state == &"LOAD_FRONT" else CYAN
	_landing_projection_label.text = str(snapshot.get(&"text", ""))
	_landing_projection_label.modulate = color
	_landing_projection_bar.value = (
		clampf(float(snapshot.get(&"progress", 0.0)), 0.0, 1.0) * 100.0
	)
	_landing_projection_bar.modulate = color


func get_ground_balance_presentation_snapshot() -> Dictionary:
	return {
		&"projection": _ground_balance_snapshot.duplicate(true),
		&"text": (
			_landing_projection_label.text
			if _landing_projection_label != null else ""
		),
		&"visible": (
			_landing_projection_label != null
			and _landing_projection_label.visible
			and _live_hud_root != null
			and _live_hud_root.visible
		),
		&"progress": (
			float(_landing_projection_bar.value) / 100.0
			if _landing_projection_bar != null else 0.0
		),
	}


func update_transmission(snapshot: Dictionary) -> void:
	_transmission_snapshot = snapshot.duplicate(true)
	if _gear_label == null:
		return
	var mode := StringName(snapshot.get(&"mode", &"AUTOMATIC"))
	var gear := clampi(int(snapshot.get(&"gear", 1)), 1, 5)
	_gear_label.text = "%s  //  G%d" % ["MANUAL" if mode == &"MANUAL" else "AUTO", gear]
	_gear_label.modulate = CYAN if bool(snapshot.get(&"shift_active", false)) else CREAM
	if bool(snapshot.get(&"shift_active", false)):
		var shift_tween := create_tween()
		shift_tween.tween_property(_gear_label, ^"modulate", CREAM, 0.22)
	_refresh_binding_prompts(InputRouter.input_mode)


func configure_assists(
	mode: StringName,
	configuration: Dictionary,
	equalized: bool = false
) -> void:
	_assist_snapshot = configuration.duplicate(true)
	_assist_snapshot[&"mode"] = mode
	_assist_snapshot[&"equalized"] = equalized
	if _assist_label == null:
		return
	var active_count := preload("res://common/riding_assist_config.gd").active_count(configuration)
	_assist_label.text = "%sASSIST %s  //  %d / 5" % [
		"EQUALIZED  //  " if equalized else "",
		String(mode),
		active_count,
	]
	_assist_label.modulate = CYAN if equalized else Color("9dadb6")


func get_assist_presentation_snapshot() -> Dictionary:
	return {
		&"configuration": _assist_snapshot.duplicate(true),
		&"text": _assist_label.text if _assist_label != null else "",
		&"visible": _assist_label != null and _assist_label.visible,
	}


func apply_accessibility(interface: Dictionary) -> void:
	## Applies presentation-only settings without changing race simulation or
	## leaderboard eligibility. Base font sizes are cached so repeated changes do
	## not compound.
	_unit_mode = StringName(str(interface.get("units", "IMPERIAL")).to_upper())
	if _unit_mode not in [&"IMPERIAL", &"METRIC"]:
		_unit_mode = &"IMPERIAL"
	_high_contrast = bool(interface.get("high_contrast", false))
	_color_safe_mode = StringName(str(interface.get("color_safe_mode", "OFF")).to_upper())
	_text_scale = clampf(float(interface.get("text_scale", 1.0)), 0.8, 1.75)
	_hud_detail = StringName(str(interface.get("hud_detail", "FULL")).to_upper())
	if _hud_detail not in [&"FULL", &"FOCUSED", &"MINIMAL", &"OFF"]:
		_hud_detail = &"FULL"
	_hud_scale = clampf(float(interface.get("hud_scale", 1.0)), 0.75, 1.0)
	_hud_safe_area = clampf(float(interface.get("hud_safe_area", 0.0)), 0.0, 0.10)
	_reduced_flashes = bool(interface.get("reduced_flashes", false))
	if _results_podium != null:
		_results_podium.call(&"set_reduced_motion", _reduced_flashes)
	if _reduced_flashes:
		if _highlight_tween != null:
			_highlight_tween.kill()
			_highlight_tween = null
		if _highlight_overlay != null:
			_highlight_overlay.color = Color.TRANSPARENT
	_apply_text_scale(_hud_root, _text_scale)
	_apply_hud_preferences()
	_queue_academy_layout_refresh()
	_queue_results_layout_refresh()
	if _speed_units_label != null:
		_speed_units_label.text = "KPH" if _unit_mode == &"METRIC" else "MPH"
	if _speed_bar != null:
		_speed_bar.max_value = 132.0 if _unit_mode == &"METRIC" else 82.0
	if _hud_root != null:
		_hud_root.modulate = Color(1.12, 1.12, 1.12, 1.0) if _high_contrast else Color.WHITE
	_refresh_accessible_flag_color()
	if _results_panel != null and _results_panel.visible:
		_queue_results_selection_visibility()


func get_hud_customization_snapshot() -> Dictionary:
	var top_band := (
		_live_hud_root.find_child("TopBand", true, false) as Control
		if _live_hud_root != null else null
	)
	return {
		&"activity": _activity,
		&"detail": _hud_detail,
		&"compact": _compact_hud,
		&"scale": _hud_scale,
		&"safe_area": _hud_safe_area,
		&"reduced_flashes": _reduced_flashes,
		&"live_visible": _live_hud_root != null and _live_hud_root.visible,
		&"focused_visible": _focused_hud_layer != null and _focused_hud_layer.visible,
		&"full_visible": _full_hud_layer != null and _full_hud_layer.visible,
		&"timer_visible": _timer_label != null and _timer_label.is_visible_in_tree(),
		&"speed_visible": _speed_label != null and _speed_label.is_visible_in_tree(),
		&"academy_visible": _academy_panel != null and _academy_panel.is_visible_in_tree(),
		&"standings_visible": _standings_panel != null and _standings_panel.is_visible_in_tree(),
		&"course_map_visible": _course_map != null and _course_map.is_visible_in_tree(),
		&"compass_visible": _compass_label != null and _compass_label.is_visible_in_tree(),
		&"results_visible": _results_panel != null and _results_panel.is_visible_in_tree(),
		&"live_scale": _live_hud_root.scale if _live_hud_root != null else Vector2.ONE,
		&"live_position": _live_hud_root.position if _live_hud_root != null else Vector2.ZERO,
		&"live_size": _live_hud_root.size if _live_hud_root != null else Vector2.ZERO,
		&"top_band_rect": top_band.get_global_rect() if top_band != null else Rect2(),
		&"standings_rect": _standings_panel.get_global_rect() if _standings_panel != null else Rect2(),
	}


func _apply_hud_preferences() -> void:
	if _live_hud_root == null:
		return
	_live_hud_root.visible = _hud_detail != &"OFF"
	_focused_hud_layer.visible = _hud_detail in [&"FULL", &"FOCUSED"]
	_full_hud_layer.visible = _hud_detail == &"FULL" and not _compact_hud
	_assist_label.visible = _hud_detail == &"FULL" and not _compact_hud
	_best_label.visible = not _compact_hud or _activity in [&"FREESTYLE", &"DISCOVERY"]
	_title_label.visible = not _compact_hud
	var competitive := _activity not in [&"FREESTYLE", &"DISCOVERY", &"ACADEMY"]
	_phase_label.visible = competitive and not _compact_hud
	_lap_label.visible = competitive and not _compact_hud
	_flag_label.visible = competitive and not _compact_hud
	_reward_label.visible = true
	_apply_activity_presentation_scope()
	_refresh_live_hud_transform()
	_layout_presenter.apply({&"instruments": _live_hud_root.get_node("RiderInstruments"),
		&"speed": _speed_label, &"units": _speed_units_label, &"gear": _gear_label,
		&"speed_bar": _speed_bar, &"flow": _flow_label, &"flow_bar": _flow_bar,
		&"flow_hint": _flow_hint_label, &"field": _field_label, &"message": _message_label,
		&"integrity": _integrity_label, &"decision": _racecraft_label, &"line": _line_label,
		&"line_score": _line_score_label, &"map": _course_map, &"timer": _timer_label,
		&"checkpoint": _checkpoint_label, &"gate": _gate_launch_label,
		&"reward": _reward_label}, _compact_hud, _text_scale)


func _on_hud_viewport_changed() -> void:
	if DisplayServer.get_name() == "headless":
		return
	apply_hud_viewport_size(Vector2(DisplayServer.window_get_size()))


func apply_hud_viewport_size(pixels: Vector2) -> void:
	# Window pixels, not the 1600x900 logical canvas, decide the breakpoint.
	_compact_hud = pixels.x < 1000.0 or pixels.y < 560.0
	_apply_hud_preferences()
	_flow_text_key.clear()
	update_flow(_flow_bar.value, StringName(_racecraft_snapshot.get(&"active_flow_mode", &"NONE")) == &"SURGE")


func get_readability_snapshot() -> Dictionary:
	return {&"compact": _compact_hud, &"field": _field_label.text,
		&"classification_position": STANDING_PRESENTER.player_position(_classification, -1),
		&"message": _message_label.text, &"message_visible": _message_label.is_visible_in_tree(),
		&"decision": _racecraft_label.text, &"integrity_visible": _integrity_label.is_visible_in_tree(),
		&"instrument_rect": (_live_hud_root.get_node("RiderInstruments") as Control).get_rect(),
		&"instrument_global_rect": (_live_hud_root.get_node("RiderInstruments") as Control).get_global_rect(),
		&"message_rect": _message_label.get_global_rect(),
		&"field_rect": _field_label.get_global_rect(),
		&"decision_rect": _racecraft_label.get_global_rect(),
		&"gate_rect": _gate_launch_label.get_global_rect(),
		&"line_rect": _line_label.get_global_rect(),
		&"line_visible": _line_label.is_visible_in_tree(),
		&"flow_font_size": _flow_label.get_theme_font_size(&"font_size"),
		&"message_font_size": _message_label.get_theme_font_size(&"font_size")}


func _refresh_live_hud_transform() -> void:
	if _live_hud_root == null or _hud_root == null:
		return
	var inset := _hud_root.size * _hud_safe_area
	_live_hud_root.offset_left = inset.x
	_live_hud_root.offset_top = inset.y
	_live_hud_root.offset_right = -inset.x
	_live_hud_root.offset_bottom = -inset.y
	_live_hud_root.pivot_offset = _live_hud_root.size * 0.5
	_live_hud_root.scale = Vector2.ONE * _hud_scale


func _apply_text_scale(node: Node, text_scale: float) -> void:
	if node == null:
		return
	if node is Label:
		var label := node as Label
		if not label.has_meta(&"accessibility_base_font_size"):
			label.set_meta(&"accessibility_base_font_size", label.get_theme_font_size(&"font_size"))
		var base_size := int(label.get_meta(&"accessibility_base_font_size", 16))
		label.add_theme_font_size_override(&"font_size", maxi(roundi(float(base_size) * text_scale), 10))
	for child: Node in node.get_children():
		_apply_text_scale(child, text_scale)


func _refresh_accessible_flag_color() -> void:
	if _flag_label == null:
		return
	if _color_safe_mode == &"OFF":
		return
	# Blue/orange/purple remain separable across the supported color-safe modes;
	# flag text always carries the semantic meaning as well.
	if _flag_label.text.begins_with("GREEN"):
		_flag_label.modulate = Color("4db7ff")
	elif _flag_label.text.begins_with("YELLOW"):
		_flag_label.modulate = Color("ff9f2f")
	elif _flag_label.text.begins_with("RUN INVALID"):
		_flag_label.modulate = Color("d277ff")


func update_flow(value: float, boosting: bool) -> void:
	_flow_bar.value = clampf(value, 0.0, 100.0)
	var active_mode := StringName(_racecraft_snapshot.get(&"active_flow_mode", &"NONE"))
	var cost := clampf(float(_racecraft_snapshot.get(&"recommended_flow_cost", 0.0)), 0.0, 100.0)
	var ready := cost > 0.0 and value >= cost
	var mode := String(_racecraft_snapshot.get(&"recommended_flow_mode", &"SURGE"))
	var text_key := [roundi(value), active_mode, cost, ready, mode, ceili(maxf(cost - value, 0.0)),
		boosting, InputRouter.input_mode, InputRouter.binding_revision, _flow_denied_feedback_time > 0.0]
	if text_key == _flow_text_key:
		return
	_flow_text_key = text_key
	_flow_label.text = (
		"FLOW %03d  //  %s" % [int(round(value)), String(active_mode)]
		if active_mode != &"NONE"
		else "FLOW %03d  //  %s" % [int(round(value)), "READY" if ready else "BUILDING"]
	)
	var binding := "FLOW" if InputRouter.input_mode == InputRouter.INPUT_MODE_TOUCH else InputRouter.get_action_label(InputRouter.FLOW_BOOST, InputRouter.input_mode, 1)
	_flow_hint_label.text = (
		"%s ACTIVE" % String(active_mode) if active_mode != &"NONE" else
		"%s: %s  /  %d FLOW" % [binding, mode, roundi(cost)] if ready else
		"%d MORE FOR %s" % [ceili(maxf(cost - value, 0.0)), mode] if cost > 0.0 else
		"CLEAN LINES BUILD FLOW"
	)
	_flow_hint_label.modulate = CYAN if ready or active_mode != &"NONE" else CREAM
	if _compact_hud:
		_flow_label.text = "FLOW %03d%s" % [roundi(value), " READY" if ready else ""]
		if ready and active_mode == &"NONE":
			_flow_hint_label.text = "%s: %s" % [binding, mode]
		if active_mode == &"NONE" and not ready and cost > 0.0:
			_flow_hint_label.text = "%d MORE: %s" % [ceili(maxf(cost - value, 0.0)), mode]
	_flow_cost_marker.visible = cost > 0.0 and active_mode == &"NONE"
	_flow_cost_marker.anchor_left = cost / 100.0
	_flow_cost_marker.anchor_right = cost / 100.0
	if _flow_denied_feedback_time <= 0.0:
		_flow_label.modulate = CYAN if boosting or ready else CREAM
		_flow_bar.modulate = Color.WHITE


static func format_flow_denied_feedback(payload: Dictionary) -> String:
	var technique := StringName(payload.get(&"technique", &"SURGE"))
	var required := maxi(roundi(float(payload.get(&"required", 0.0))), 0)
	var available := maxi(roundi(float(payload.get(&"available", 0.0))), 0)
	return "NEED %d FLOW FOR %s  //  %d AVAILABLE" % [
		required,
		String(technique).replace("_", " "),
		available,
	]


static func format_fast_line_cue(snapshot: Dictionary) -> String:
	var phase := StringName(snapshot.get(&"skill_zone_phase", &"NONE"))
	if phase not in [&"PREVIEW", &"ACTIVE"] or StringName(snapshot.get(&"skill_zone", &"")).is_empty():
		return ""
	var direction := StringName(snapshot.get(&"skill_line_direction", &"CENTER"))
	var arrow := "CENTER"
	if direction == &"LEFT":
		arrow = "LEFT"
	elif direction == &"RIGHT":
		arrow = "RIGHT"
	var kind := String(snapshot.get(&"skill_zone_kind", &"LINE")).replace("_", " ")
	if phase == &"PREVIEW":
		return "FAST LINE %s %s  ·  %dm" % [
			arrow,
			kind,
			maxi(roundi(float(snapshot.get(&"skill_line_distance_m", 0.0))), 0),
		]
	var alignment := roundi(clampf(float(snapshot.get(&"skill_line_alignment", 0.0)), 0.0, 1.0) * 100.0)
	var intent := "SET" if bool(snapshot.get(&"skill_line_committed", false)) else "MOVE"
	return "FAST LINE %s %s  ·  %02d%% %s" % [arrow, kind, alignment, intent]


func update_racecraft_state(snapshot: Dictionary) -> void:
	_racecraft_snapshot = snapshot.duplicate(true)
	update_flow(float(snapshot.get(&"flow", _flow_bar.value)), StringName(snapshot.get(&"active_flow_mode", &"NONE")) == &"SURGE")
	if _racecraft_label == null:
		return
	if _activity == &"ACADEMY":
		_update_academy_racecraft_state(snapshot)
		return
	var tokens: PackedStringArray = []
	var fast_line_cue := format_fast_line_cue(snapshot)
	if not fast_line_cue.is_empty():
		tokens.append(fast_line_cue)
	var technique := StringName(snapshot.get(&"technique", &"NONE"))
	var draft := clampf(float(snapshot.get(&"draft_strength", 0.0)), 0.0, 1.0)
	var roost := clampf(float(snapshot.get(&"roost_pressure", 0.0)), 0.0, 1.0)
	var evolution_value: Variant = snapshot.get(&"track_evolution", {})
	var evolution := evolution_value as Dictionary if evolution_value is Dictionary else {}
	var evolution_state := StringName(evolution.get(&"state", &"FRESH"))
	var evolution_wear := clampf(float(evolution.get(&"wear", 0.0)), 0.0, 1.0)
	var evolution_wet := bool(evolution.get(&"wet_policy", false))
	if fast_line_cue.is_empty():
		if technique != &"NONE":
			tokens.append(String(technique).replace("_", " "))
		if bool(snapshot.get(&"slide_active", false)):
			tokens.append("SLIDE")
		var rut_value: Variant = snapshot.get(&"rut", {})
		if rut_value is Dictionary and not (rut_value as Dictionary).is_empty():
			var rut_outcome := StringName((rut_value as Dictionary).get(&"outcome", &""))
			if not rut_outcome.is_empty():
				tokens.append(String(rut_outcome).replace("_", " "))
		if evolution_state == &"FORMING":
			tokens.append("LINE FORMING %02d%%" % roundi(evolution_wear * 100.0))
		elif evolution_state == &"COMPACTED":
			tokens.append("COMPACTED LINE +GRIP")
		elif evolution_state == &"SLICK_GROOVE":
			tokens.append("SLICK GROOVE")
		elif evolution_state == &"DEEP_RUT":
			tokens.append("DEEP WET RUT" if evolution_wet else "DEEP RUT")
		if draft >= 0.08:
			tokens.append("DRAFT %02d%%" % roundi(draft * 100.0))
		if roost >= 0.08:
			tokens.append("ROOST %02d%%" % roundi(roost * 100.0))
	elif roost >= 0.45:
		# Preserve the handling warning without drowning out the line decision.
		tokens.append("ROOST %02d%%" % roundi(roost * 100.0))
	if tokens.is_empty():
		var recommended := StringName(snapshot.get(&"recommended_flow_mode", &"SURGE"))
		var cost := roundi(float(snapshot.get(&"recommended_flow_cost", 0.0)))
		var flow_binding := "FLOW" if InputRouter.input_mode == InputRouter.INPUT_MODE_TOUCH else InputRouter.get_action_label(InputRouter.FLOW_BOOST, InputRouter.input_mode, 2)
		tokens.append("%s: %s  %d FLOW" % [flow_binding, String(recommended), cost])
	# Keep the decision lane bounded, even when several surface effects coexist.
	# Handling hazards must survive that bound ahead of routine technique receipts.
	var hazard := ""
	if roost >= 0.45:
		hazard = "ROOST %02d%%" % roundi(roost * 100.0)
	elif evolution_state == &"SLICK_GROOVE":
		hazard = "SLICK GROOVE"
	elif evolution_state == &"DEEP_RUT" and evolution_wet:
		hazard = "DEEP WET RUT"
	if not hazard.is_empty():
		tokens.erase(hazard)
		tokens.insert(0, hazard)
	_racecraft_label.text = "  //  ".join(tokens.slice(0, 2)) if not tokens.is_empty() else ""
	var skill_phase := StringName(snapshot.get(&"skill_zone_phase", &"NONE"))
	var skill_needs_commitment := skill_phase == &"ACTIVE" and not bool(snapshot.get(&"skill_line_committed", false))
	_racecraft_label.modulate = (
		WARNING if (
			roost >= 0.45
			or evolution_state == &"SLICK_GROOVE"
			or (evolution_state == &"DEEP_RUT" and evolution_wet)
		)
		else AMBER if skill_needs_commitment
		else CYAN if (
			not fast_line_cue.is_empty()
			or draft >= 0.35
			or technique != &"NONE"
			or evolution_state in [&"COMPACTED", &"DEEP_RUT"]
		)
		else CREAM
	)


func _update_academy_racecraft_state(snapshot: Dictionary) -> void:
	var focus := StringName(_academy_presentation.get(&"racecraft_focus", &"NONE"))
	var tokens: PackedStringArray = []
	var technique := StringName(snapshot.get(&"technique", &"NONE"))
	var draft := clampf(float(snapshot.get(&"draft_strength", 0.0)), 0.0, 1.0)
	var roost := clampf(float(snapshot.get(&"roost_pressure", 0.0)), 0.0, 1.0)
	if focus == &"FAST_LINE":
		var fast_line_cue := format_fast_line_cue(snapshot)
		if not fast_line_cue.is_empty():
			tokens.append(fast_line_cue)
		elif technique != &"NONE":
			tokens.append(String(technique).replace("_", " "))
	elif focus == &"CORNERING":
		if technique != &"NONE":
			tokens.append(String(technique).replace("_", " "))
		if bool(snapshot.get(&"slide_active", false)):
			tokens.append("SLIDE")
		var rut_value: Variant = snapshot.get(&"rut", {})
		if rut_value is Dictionary:
			var rut_outcome := StringName((rut_value as Dictionary).get(&"outcome", &""))
			if not rut_outcome.is_empty():
				tokens.append(String(rut_outcome).replace("_", " "))
	elif focus in [&"JUMPING", &"AIR_FLOW", &"RECOVERY"]:
		if technique != &"NONE":
			tokens.append(String(technique).replace("_", " "))
	elif focus == &"PASSING":
		if draft >= 0.08:
			tokens.append("DRAFT %02d%%" % roundi(draft * 100.0))
		if roost >= 0.08:
			tokens.append("ROOST %02d%%" % roundi(roost * 100.0))
		if technique != &"NONE":
			tokens.append(String(technique).replace("_", " "))
	_racecraft_label.text = "" if tokens.is_empty() else "RACECRAFT  //  " + "  //  ".join(tokens)
	_racecraft_label.modulate = WARNING if roost >= 0.45 else CYAN if not tokens.is_empty() else CREAM


func show_racecraft_event(kind: StringName, payload: Dictionary) -> void:
	if _activity == &"ACADEMY":
		var focus := StringName(_academy_presentation.get(&"racecraft_focus", &"NONE"))
		if focus == &"NONE" or (kind == &"FLOW_DENIED" and focus != &"AIR_FLOW") or (kind == &"SKILL_LINE" and focus != &"FAST_LINE"):
			return
	if kind == &"FLOW_DENIED":
		var text := format_flow_denied_feedback(payload)
		_last_flow_denied_feedback = payload.duplicate(true)
		_last_flow_denied_feedback[&"text"] = text
		_flow_denied_feedback_time = FLOW_DENIED_FEEDBACK_SECONDS
		_update_flow_denied_feedback(0.0)
		show_race_moment(text, 0, false)
		return
	if kind in [&"LANDING", &"SLIDE_EXIT"]:
		return
	if kind == &"SKILL_LINE" and StringName(payload.get(&"outcome", &"")) == &"BYPASSED":
		return
	var label := String(kind).replace("_", " ")
	if kind == &"SKILL_LINE":
		label = "%s SKILL LINE" % String(payload.get(&"outcome", &"MISSED")).replace("_", " ")
	show_race_moment(label, 0, kind not in [&"FLOW_DENIED"])


func get_flow_denied_feedback_snapshot() -> Dictionary:
	return {
		&"active": _flow_denied_feedback_time > 0.0,
		&"seconds_remaining": _flow_denied_feedback_time,
		&"text": str(_last_flow_denied_feedback.get(&"text", "")),
		&"message_text": _message_label.text if _message_label != null else "",
		&"racecraft_text": _racecraft_label.text if _racecraft_label != null else "",
		&"technique": StringName(_last_flow_denied_feedback.get(&"technique", &"")),
		&"required": float(_last_flow_denied_feedback.get(&"required", 0.0)),
		&"available": float(_last_flow_denied_feedback.get(&"available", 0.0)),
		&"warning_polarity": _message_label != null and _message_label.modulate.is_equal_approx(WARNING),
		&"flow_meter_warning": _flow_bar != null and not _flow_bar.modulate.is_equal_approx(Color.WHITE),
	}


func _update_flow_denied_feedback(delta: float) -> void:
	if _flow_denied_feedback_time <= 0.0:
		return
	_flow_denied_feedback_time = maxf(_flow_denied_feedback_time - delta, 0.0)
	if _flow_denied_feedback_time <= 0.0:
		_flow_bar.modulate = Color.WHITE
		var active_mode := StringName(_racecraft_snapshot.get(&"active_flow_mode", &"NONE"))
		_flow_label.modulate = CYAN if active_mode == &"SURGE" else CREAM
		if not _racecraft_snapshot.is_empty():
			update_racecraft_state(_racecraft_snapshot)
		elif _racecraft_label != null:
			_racecraft_label.text = ""
			_racecraft_label.modulate = CREAM
		return
	var elapsed := FLOW_DENIED_FEEDBACK_SECONDS - _flow_denied_feedback_time
	if _reduced_flashes:
		_flow_label.modulate = WARNING.lerp(CREAM, 0.16)
		_flow_bar.modulate = WARNING.lerp(Color.WHITE, 0.22)
		return
	var pulse := 0.5 + sin(elapsed * TAU * 4.2) * 0.5
	_flow_label.modulate = WARNING.lerp(CREAM, 0.10 + pulse * 0.12)
	_flow_bar.modulate = WARNING.lerp(Color.WHITE, 0.16 + pulse * 0.14)


func _clear_flow_denied_feedback() -> void:
	_flow_text_key.clear()
	_flow_denied_feedback_time = 0.0
	_last_flow_denied_feedback.clear()
	if _flow_bar != null:
		_flow_bar.modulate = Color.WHITE
	if _flow_label != null:
		_flow_label.modulate = CREAM
	if _racecraft_label != null:
		_racecraft_label.text = ""
		_racecraft_label.modulate = CREAM


func update_line(label: String, chain: int, multiplier: float, score: int, time_left: float) -> void:
	if _activity == &"ACADEMY" and not bool(_academy_presentation.get(&"show_line_feedback", false)):
		_line_label.text = ""
		_line_score_label.text = ""
		return
	_line_label.text = label
	_line_label.modulate = CYAN if chain >= 4 else AMBER
	var has_active_line := not label.strip_edges().is_empty() or chain > 1 or score > 0
	_line_score_label.text = (
		("LINE %06d" % score if chain <= 1 else "LINE %06d   x%.2f   CHAIN %02d   %.1fs" % [score, multiplier, chain, time_left])
		if has_active_line
		else ""
	)
	if chain == 4 or label.begins_with("ROUTE:"):
		_pulse_highlight()


func update_contract(
	title: String,
	current: int,
	target: int,
	completed: bool,
	cash_reward: int = 350,
	reputation_reward: int = 35
) -> void:
	if _activity == &"ACADEMY" and not bool(_academy_presentation.get(&"show_sponsor_contract", false)):
		_contract_label.visible = false
		_contract_label.text = ""
		return
	if title.strip_edges().is_empty() or target <= 0:
		_contract_label.visible = false
		_contract_label.text = ""
		return
	_contract_label.visible = true
	var outcome := "COMPLETE +$%d +%dREP +1 TOKEN" % [cash_reward, reputation_reward]
	if not completed:
		outcome = "%d/%d  //  $%d +%dREP +1 TOKEN" % [current, target, cash_reward, reputation_reward]
	_contract_label.text = "%s  //  %s" % [title, outcome]
	_contract_label.modulate = CYAN if completed else CREAM


func update_modifier(title: String, description: String) -> void:
	if _activity == &"ACADEMY" and not bool(_academy_presentation.get(&"show_daily_modifier", false)):
		_modifier_label.visible = false
		_modifier_label.text = ""
		return
	if title.strip_edges().is_empty():
		_modifier_label.visible = false
		_modifier_label.text = ""
		return
	_modifier_label.visible = true
	_modifier_label.text = "DAILY: %s   //   %s" % [title, description]


func show_breakdown(summary: String) -> void:
	_breakdown_label.text = summary


func show_camera_view(label: String) -> void:
	## Camera changes are available in every riding activity, including solo modes
	## that intentionally suppress competitive race-moment presentation.
	var text := "CAMERA  //  %s" % label.to_upper()
	if not MESSAGE_POLICY.accepts(_message_label.text, not _message_label.modulate.is_equal_approx(WARNING), _message_time, text, true):
		return
	_message_label.text = text
	_message_label.modulate = CYAN
	_message_time = 1.75
	_pulse_highlight()


func show_preload_toggle_state(active: bool) -> void:
	## Toggle mode needs persistent semantic confirmation because the physical key
	## or touch contact is no longer held while the virtual preload remains armed.
	var binding := (
		"PRELOAD"
		if InputRouter.input_mode == InputRouter.INPUT_MODE_TOUCH
		else InputRouter.get_action_label(InputRouter.PRELOAD, InputRouter.input_mode, 2)
	)
	var text := (
		"PRELOAD ARMED  //  TAP %s TO RELEASE" % binding
		if active
		else "PRELOAD RELEASED"
	)
	if not MESSAGE_POLICY.accepts(_message_label.text, not _message_label.modulate.is_equal_approx(WARNING), _message_time, text, false):
		return
	_message_label.text = text
	_message_label.modulate = AMBER if active else CYAN
	_message_time = 1.75
	if active:
		_pulse_highlight()


func refresh_control_behavior() -> void:
	_refresh_binding_prompts(InputRouter.input_mode)
	if _activity == &"ACADEMY" and not _academy_lesson.is_empty():
		_refresh_academy_panel()


func show_feat(title: String) -> void:
	_queue_reward("FEAT UNLOCKED  //  %s  //  +1 STYLE TOKEN" % title, 4.0, CYAN)


func get_reward_notification_state() -> Dictionary:
	return {
		&"text": _reward_label.text if _reward_label != null else "",
		&"remaining_seconds": _reward_time,
		&"queued": _reward_queue.size(),
	}


func update_race_time(elapsed_usec: int, best_usec: int, checkpoint: int, total: int) -> void:
	_timer_label.text = _format_usec(elapsed_usec)
	var best_text := "--:--.---" if best_usec < 0 else _format_usec(best_usec)
	_best_label.text = "PB %s  //  ROOK %s" % [best_text, _format_usec(_rival_target_usec)] if _rival_target_usec > 0 else "BEST  %s" % best_text
	_checkpoint_label.text = "GATE  %02d / %02d" % [mini(checkpoint + 1, total), total]


func update_field(position: int, total: int, gap_ahead: float, gap_behind: float) -> void:
	if _activity in [&"FREESTYLE", &"DISCOVERY"]:
		return
	position = STANDING_PRESENTER.player_position(_classification, position)
	if not _classification.is_empty():
		total = _classification.size()
	var gap_text := "PACK TIGHT"
	if position <= 1 and gap_behind >= 0.0:
		gap_text = "LEAD +%.1fm" % gap_behind
	elif gap_ahead >= 0.0:
		gap_text = "NEXT %.1fm" % gap_ahead
	_field_label.text = "POSITION  P%d / %d  //  %s" % [position, total, gap_text]
	if _compact_hud:
		_field_label.text = "P%d/%d  %s  %s" % [position, total, _lap_label.text, gap_text]
		if _text_scale > 1.25:
			_field_label.text = "P%d/%d  L%d/%d  %s" % [position, total,
				int(_session_snapshot.get(&"current_lap", 1)), int(_session_snapshot.get(&"total_laps", 1)), gap_text]
	_field_label.modulate = CYAN if position <= 1 else CREAM


func show_race_moment(label: String, _points: int, positive: bool) -> void:
	if _activity in [&"FREESTYLE", &"DISCOVERY"]:
		return
	# Routine technique receipts must not erase a rival/damage/Flow warning
	# before the rider has had time to read it. Line scoring remains independent.
	if not MESSAGE_POLICY.accepts(_message_label.text, not _message_label.modulate.is_equal_approx(WARNING),
		_message_time, label, positive):
		return
	_message_label.text = label
	_message_label.modulate = CYAN if positive else Color("ff806b")
	_message_time = 1.45
	if positive:
		_pulse_highlight()
	else:
		_pulse_warning()


func update_freestyle(time_left_usec: int, score: int, combo: int, last_airtime: float) -> void:
	_timer_label.text = _format_usec(time_left_usec)
	_best_label.text = "SCORE  %06d   BEST  %06d" % [score, Profile.best_freestyle_score]
	_checkpoint_label.text = "COMBO  x%d   AIR %.1fs" % [combo, last_airtime]
	_compass_label.visible = false


func get_freestyle_presentation_snapshot() -> Dictionary:
	return {
		&"activity": _activity,
		&"message": _message_label.text if _message_label != null else "",
		&"message_color": _message_label.modulate if _message_label != null else Color.WHITE,
		&"score_text": _best_label.text if _best_label != null else "",
		&"combo_text": _checkpoint_label.text if _checkpoint_label != null else "",
		&"last_trick": _last_freestyle_trick.duplicate(true),
	}


func update_discovery(elapsed_usec: int, current: int, total: int, compass_angle: float, distance: float) -> void:
	_timer_label.text = _format_usec(elapsed_usec)
	_best_label.text = "NEAREST  %03dm" % int(round(distance))
	_checkpoint_label.text = "SALVAGE  %02d / %02d" % [current, total]
	_compass_label.visible = current < total
	_compass_label.rotation = compass_angle


func _build_hud() -> void:
	var master := Control.new()
	_hud_root = master
	master.name = "HudRoot"
	master.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	master.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(master)
	master.resized.connect(_queue_academy_layout_refresh)
	master.resized.connect(_queue_results_layout_refresh)
	master.resized.connect(_refresh_live_hud_transform)

	var root := Control.new()
	_live_hud_root = root
	root.name = "LiveHud"
	root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	master.add_child(root)
	root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_focused_hud_layer = _make_hud_detail_layer(root, "FocusedHud")
	_full_hud_layer = _make_hud_detail_layer(root, "FullHud")

	var top_band := ColorRect.new()
	top_band.name = "TopBand"
	top_band.color = Color(0.02, 0.025, 0.03, 0.7)
	top_band.set_anchors_preset(Control.PRESET_TOP_WIDE)
	top_band.offset_bottom = 86.0
	top_band.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_focused_hud_layer.add_child(top_band)

	var accent := ColorRect.new()
	accent.name = "TopAccent"
	accent.color = AMBER
	accent.set_anchors_preset(Control.PRESET_TOP_WIDE)
	accent.offset_top = 82.0
	accent.offset_bottom = 86.0
	accent.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_focused_hud_layer.add_child(accent)

	_title_label = _make_label(_full_hud_layer, "RIDING DIRTY  //  %s" % _build_id().to_upper(), 22, CREAM)
	_anchor_rect(_title_label, Vector2.ZERO, Rect2(28.0, 23.0, 560.0, 44.0))

	_timer_label = _make_label(root, "00:00.000", 46, CREAM)
	_timer_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_anchor_rect(_timer_label, Vector2(0.5, 0.0), Rect2(-180.0, 10.0, 360.0, 64.0))

	_best_label = _make_label(_focused_hud_layer, "BEST  --:--.---", 18, Color("a8b4bd"))
	_best_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	_anchor_rect(_best_label, Vector2(1.0, 0.0), Rect2(-350.0, 18.0, 320.0, 28.0))

	_checkpoint_label = _make_label(root, "GATE  01 / 18", 19, AMBER)
	_checkpoint_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	_anchor_rect(_checkpoint_label, Vector2(1.0, 0.0), Rect2(-350.0, 46.0, 320.0, 28.0))

	var speed_panel := Panel.new()
	speed_panel.name = "RiderInstruments"
	speed_panel.add_theme_stylebox_override(&"panel", _make_panel_style(DARK, Color("53636b"), 1))
	_anchor_rect(speed_panel, Vector2.ONE, Rect2(-315.0, -260.0, 285.0, 226.0))
	speed_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(speed_panel)

	_speed_label = _make_label(root, "000", 64, Color.WHITE)
	_speed_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	_anchor_rect(_speed_label, Vector2.ONE, Rect2(-300.0, -252.0, 180.0, 78.0))
	_speed_units_label = _make_label(root, "MPH", 18, CREAM)
	_anchor_rect(_speed_units_label, Vector2.ONE, Rect2(-104.0, -215.0, 60.0, 32.0))
	_gear_label = _make_label(root, "AUTO  //  G1", 16, CREAM)
	_gear_label.name = "TransmissionLabel"
	_gear_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	_anchor_rect(_gear_label, Vector2.ONE, Rect2(-295.0, -177.0, 250.0, 24.0))
	_assist_label = _make_label(root, "ASSIST SPORT  //  5 / 5", 13, Color.WHITE)
	_assist_label.name = "AssistStatusLabel"
	_assist_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	_anchor_rect(_assist_label, Vector2.ONE, Rect2(-295.0, -60.0, 250.0, 22.0))

	_speed_bar = ProgressBar.new()
	_speed_bar.min_value = 0.0
	_speed_bar.max_value = 82.0
	_speed_bar.value = 0.0
	_speed_bar.show_percentage = false
	_anchor_rect(_speed_bar, Vector2.ONE, Rect2(-295.0, -148.0, 250.0, 6.0))
	var bar_background := StyleBoxFlat.new()
	bar_background.bg_color = Color("263039")
	bar_background.corner_radius_top_left = 5
	bar_background.corner_radius_top_right = 5
	bar_background.corner_radius_bottom_left = 5
	bar_background.corner_radius_bottom_right = 5
	var bar_fill := StyleBoxFlat.new()
	bar_fill.bg_color = AMBER
	bar_fill.corner_radius_top_left = 5
	bar_fill.corner_radius_top_right = 5
	bar_fill.corner_radius_bottom_left = 5
	bar_fill.corner_radius_bottom_right = 5
	_speed_bar.add_theme_stylebox_override(&"background", bar_background)
	_speed_bar.add_theme_stylebox_override(&"fill", bar_fill)
	root.add_child(_speed_bar)

	_flow_label = _make_label(root, "FLOW 000  //  BUILDING", 16, Color.WHITE)
	_anchor_rect(_flow_label, Vector2.ONE, Rect2(-295.0, -134.0, 250.0, 25.0))
	_flow_bar = ProgressBar.new()
	_flow_bar.min_value = 0.0
	_flow_bar.max_value = 100.0
	_flow_bar.value = 0.0
	_flow_bar.show_percentage = false
	_anchor_rect(_flow_bar, Vector2.ONE, Rect2(-295.0, -106.0, 250.0, 10.0))
	_flow_bar.add_theme_stylebox_override(&"background", bar_background.duplicate())
	var flow_fill := bar_fill.duplicate() as StyleBoxFlat
	flow_fill.bg_color = CYAN
	_flow_bar.add_theme_stylebox_override(&"fill", flow_fill)
	root.add_child(_flow_bar)
	_flow_cost_marker = ColorRect.new()
	_flow_cost_marker.name = "FlowCostMarker"
	_flow_cost_marker.color = CREAM
	_flow_cost_marker.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_flow_cost_marker.offset_left = -1.0
	_flow_cost_marker.offset_right = 1.0
	_flow_cost_marker.offset_top = -3.0
	_flow_cost_marker.offset_bottom = 13.0
	_flow_cost_marker.visible = false
	_flow_bar.add_child(_flow_cost_marker)
	_flow_hint_label = _make_label(root, "CLEAN LINES BUILD FLOW", 13, Color.WHITE)
	_flow_hint_label.name = "FlowActionHint"
	_anchor_rect(_flow_hint_label, Vector2.ONE, Rect2(-295.0, -91.0, 250.0, 24.0))

	_condition_panel = ColorRect.new()
	_condition_panel.name = "BikeConditionPanel"
	_condition_panel.color = Color(0.12, 0.045, 0.035, 0.92)
	_condition_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_anchor_rect(_condition_panel, Vector2.ONE, Rect2(-315.0, -33.0, 285.0, 26.0))
	_condition_panel.visible = false
	root.add_child(_condition_panel)
	_condition_label = _make_label(root, "", 14, AMBER)
	_condition_label.name = "BikeConditionLabel"
	_condition_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	_condition_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_anchor_rect(_condition_label, Vector2.ONE, Rect2(-305.0, -33.0, 265.0, 26.0))
	_condition_label.visible = false

	_racecraft_label = _make_label(_focused_hud_layer, "", 17, Color.WHITE)
	_racecraft_label.name = "RacecraftStatusLabel"
	_racecraft_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	_racecraft_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_racecraft_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_anchor_rect(_racecraft_label, Vector2.ONE, Rect2(-930.0, -104.0, 595.0, 70.0))

	_landing_projection_label = _make_label(root, "", 17, CREAM)
	_landing_projection_label.name = "LandingProjectionLabel"
	_landing_projection_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_landing_projection_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_landing_projection_label.add_theme_constant_override(&"outline_size", 4)
	_anchor_rect(
		_landing_projection_label,
		Vector2(0.5, 0.0),
		Rect2(-350.0, 192.0, 700.0, 32.0)
	)
	_landing_projection_label.visible = false
	_landing_projection_bar = ProgressBar.new()
	_landing_projection_bar.name = "LandingProjectionConfidence"
	_landing_projection_bar.min_value = 0.0
	_landing_projection_bar.max_value = 100.0
	_landing_projection_bar.value = 0.0
	_landing_projection_bar.show_percentage = false
	_landing_projection_bar.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_anchor_rect(
		_landing_projection_bar,
		Vector2(0.5, 0.0),
		Rect2(-150.0, 226.0, 300.0, 7.0)
	)
	_landing_projection_bar.add_theme_stylebox_override(
		&"background",
		bar_background.duplicate()
	)
	var landing_fill := bar_fill.duplicate() as StyleBoxFlat
	landing_fill.bg_color = Color.WHITE
	_landing_projection_bar.add_theme_stylebox_override(&"fill", landing_fill)
	_landing_projection_bar.visible = false
	root.add_child(_landing_projection_bar)

	_controls_panel = ColorRect.new()
	_controls_panel.name = "ControlHintsPanel"
	_controls_panel.color = Color(0.035, 0.045, 0.055, 0.72)
	_anchor_rect(_controls_panel, Vector2(0.0, 1.0), Rect2(28.0, -104.0, 620.0, 70.0))
	_controls_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_full_hud_layer.add_child(_controls_panel)
	_controls_label = _make_label(_full_hud_layer, "", 14, Color("c7d0d5"))
	_controls_label.name = "ControlHintsLabel"
	_anchor_rect(_controls_label, Vector2(0.0, 1.0), Rect2(42.0, -98.0, 592.0, 56.0))
	_controls_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_controls_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER

	_countdown_label = _make_label(root, "", 132, AMBER)
	_countdown_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_countdown_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_anchor_rect(_countdown_label, Vector2(0.5, 0.5), Rect2(-260.0, -150.0, 520.0, 220.0))

	_gate_launch_label = _make_label(root, "", 22, Color.WHITE)
	_gate_launch_label.name = "GateLaunchFeedback"
	_gate_launch_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_gate_launch_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_gate_launch_label.visible = false
	_anchor_rect(_gate_launch_label, Vector2(0.5, 0.5), Rect2(-500.0, -225.0, 1000.0, 64.0))

	_message_label = _make_label(root, "", 23, Color.WHITE)
	_message_label.name = "CenterMessage"
	_message_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_message_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_anchor_rect(_message_label, Vector2(0.5, 0.5), Rect2(-450.0, 60.0, 900.0, 88.0))
	_compass_label = _make_label(root, "▲", 54, CYAN)
	_compass_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_compass_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_anchor_rect(_compass_label, Vector2(0.5, 0.0), Rect2(-60.0, 100.0, 120.0, 84.0))
	_compass_label.pivot_offset = Vector2(60.0, 42.0)
	_compass_label.visible = false
	_reward_label = _make_label(root, "", 22, CYAN)
	_reward_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	_anchor_rect(_reward_label, Vector2(1.0, 0.0), Rect2(-410.0, 105.0, 380.0, 42.0))

	_contract_label = _make_label(_full_hud_layer, "", 17, CREAM)
	_anchor_rect(_contract_label, Vector2.ZERO, Rect2(28.0, 100.0, 720.0, 32.0))
	_modifier_label = _make_label(_full_hud_layer, "", 15, Color("a8b4bd"))
	_modifier_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	_anchor_rect(_modifier_label, Vector2(1.0, 0.0), Rect2(-680.0, 148.0, 650.0, 30.0))
	_line_label = _make_label(_focused_hud_layer, "", 25, Color.WHITE)
	_line_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_anchor_rect(_line_label, Vector2(0.5, 1.0), Rect2(-360.0, -310.0, 720.0, 36.0))
	_line_score_label = _make_label(_focused_hud_layer, "", 17, CREAM)
	_line_score_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_anchor_rect(_line_score_label, Vector2(0.5, 1.0), Rect2(-360.0, -272.0, 720.0, 30.0))
	_breakdown_label = _make_label(_focused_hud_layer, "", 19, CYAN)
	_breakdown_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_anchor_rect(_breakdown_label, Vector2(0.5, 0.5), Rect2(-520.0, 154.0, 1040.0, 38.0))

	_course_map = CourseMapControl.new()
	_course_map.name = "CourseMiniMap"
	_anchor_rect(_course_map, Vector2(1.0, 0.0), Rect2(-252.0, 192.0, 222.0, 174.0))
	_focused_hud_layer.add_child(_course_map)
	_field_label = _make_label(root, "FIELD 12  //  CLUB RACE", 16, CREAM)
	_field_label.name = "FieldStatus"
	_field_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	_anchor_rect(_field_label, Vector2(1.0, 0.0), Rect2(-330.0, 370.0, 300.0, 28.0))

	_phase_label = _make_label(root, "STAGING", 15, Color.WHITE)
	_phase_label.name = "RacePhase"
	_phase_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_anchor_rect(_phase_label, Vector2(0.5, 0.0), Rect2(-110.0, 91.0, 220.0, 24.0))
	_lap_label = _make_label(root, "LAP 1 / 1", 22, CREAM)
	_lap_label.name = "LapStatus"
	_lap_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_anchor_rect(_lap_label, Vector2(0.5, 0.0), Rect2(-110.0, 114.0, 220.0, 30.0))
	_flag_label = _make_label(root, "GREEN FLAG", 14, CYAN)
	_flag_label.name = "RaceFlag"
	_anchor_rect(_flag_label, Vector2.ZERO, Rect2(28.0, 144.0, 260.0, 25.0))
	_integrity_label = _make_label(root, "", 23, WARNING)
	_integrity_label.name = "IntegrityWarning"
	_integrity_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_anchor_rect(_integrity_label, Vector2(0.5, 0.0), Rect2(-330.0, 154.0, 660.0, 36.0))
	_integrity_label.visible = false

	_build_live_standings(_full_hud_layer)
	_build_academy_panel(root)
	_build_results_panel(master)

	_paused_label = _make_label(master, "", 48, CREAM)
	_paused_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_paused_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_paused_label.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_paused_label.visible = false

	_highlight_overlay = ColorRect.new()
	_highlight_overlay.color = Color.TRANSPARENT
	_highlight_overlay.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_highlight_overlay.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	root.add_child(_highlight_overlay)

	_apply_hud_preferences()


func _make_hud_detail_layer(parent: Control, layer_name: String) -> Control:
	var layer := Control.new()
	layer.name = layer_name
	layer.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(layer)
	layer.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	return layer


func _build_live_standings(root: Control) -> void:
	var panel := PanelContainer.new()
	panel.name = "LiveStandings"
	panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	panel.add_theme_stylebox_override(&"panel", _make_panel_style(Color(0.025, 0.034, 0.041, 0.82), AMBER, 2))
	_anchor_rect(panel, Vector2.ZERO, Rect2(28.0, 190.0, 286.0, 224.0))
	root.add_child(panel)
	_standings_panel = panel

	var margin := MarginContainer.new()
	margin.mouse_filter = Control.MOUSE_FILTER_IGNORE
	margin.add_theme_constant_override(&"margin_left", 12)
	margin.add_theme_constant_override(&"margin_right", 12)
	margin.add_theme_constant_override(&"margin_top", 9)
	margin.add_theme_constant_override(&"margin_bottom", 9)
	panel.add_child(margin)
	var stack := VBoxContainer.new()
	stack.mouse_filter = Control.MOUSE_FILTER_IGNORE
	stack.add_theme_constant_override(&"separation", 2)
	margin.add_child(stack)
	_standings_title = _make_label(stack, "LIVE  //  FIELD", 13, AMBER)
	_standings_title.clip_text = true
	_standings_title.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
	for index: int in LIVE_STANDING_ROWS:
		var row := _make_label(stack, "P%02d  --" % (index + 1), 15, CREAM)
		row.name = "Standing%02d" % (index + 1)
		row.custom_minimum_size = Vector2(0.0, 26.0)
		_standings_rows.append(row)


func _build_academy_panel(root: Control) -> void:
	_academy_panel = PanelContainer.new()
	_academy_panel.name = "AcademyObjectives"
	_academy_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_academy_panel.add_theme_stylebox_override(&"panel", _make_panel_style(Color(0.025, 0.05, 0.035, 0.9), Color("7bd66f"), 2))
	_anchor_rect(_academy_panel, Vector2.ZERO, Rect2(28.0, 190.0, 390.0, 180.0))
	root.add_child(_academy_panel)
	var margin := MarginContainer.new()
	margin.mouse_filter = Control.MOUSE_FILTER_IGNORE
	margin.add_theme_constant_override(&"margin_left", 14)
	margin.add_theme_constant_override(&"margin_right", 14)
	margin.add_theme_constant_override(&"margin_top", 10)
	margin.add_theme_constant_override(&"margin_bottom", 10)
	_academy_panel.add_child(margin)
	var stack := VBoxContainer.new()
	stack.mouse_filter = Control.MOUSE_FILTER_IGNORE
	stack.add_theme_constant_override(&"separation", 5)
	stack.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	stack.size_flags_vertical = Control.SIZE_EXPAND_FILL
	margin.add_child(stack)
	_academy_stack = stack
	_academy_title_label = _make_label(stack, "ACADEMY", 17, Color("7bd66f"))
	_academy_title_label.clip_text = false
	_academy_title_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_academy_description_label = _make_label(stack, "", 12, CREAM)
	_academy_description_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_academy_description_label.custom_minimum_size.y = 38.0
	_academy_coach_label = _make_label(stack, "", 13, CYAN)
	_academy_coach_label.name = "AcademyCoach"
	_academy_coach_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_academy_coach_label.custom_minimum_size.y = 48.0
	for index: int in ACADEMY_OBJECTIVE_LIMIT:
		var objective_label := _make_label(stack, "", 14, CREAM)
		objective_label.name = "AcademyObjective%d" % (index + 1)
		objective_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		objective_label.custom_minimum_size.y = 30.0
		_academy_objective_labels.append(objective_label)
	_academy_panel.visible = false
	_queue_academy_layout_refresh()


func _build_results_panel(root: Control) -> void:
	_results_panel = PanelContainer.new()
	_results_panel.name = "FullRaceResults"
	_results_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_results_panel.add_theme_stylebox_override(&"panel", _make_panel_style(Color(0.018, 0.026, 0.032, 0.97), AMBER, 3))
	_anchor_rect(_results_panel, Vector2(0.5, 0.5), Rect2(-520.0, -350.0, 1040.0, 700.0))
	root.add_child(_results_panel)

	_results_margin = MarginContainer.new()
	_results_margin.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_results_margin.add_theme_constant_override(&"margin_left", 28)
	_results_margin.add_theme_constant_override(&"margin_right", 28)
	_results_margin.add_theme_constant_override(&"margin_top", 20)
	_results_margin.add_theme_constant_override(&"margin_bottom", 18)
	_results_panel.add_child(_results_margin)
	_results_stack = VBoxContainer.new()
	_results_stack.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_results_stack.add_theme_constant_override(&"separation", 6)
	_results_margin.add_child(_results_stack)

	_results_title = _make_label(_results_stack, "RACE COMPLETE", 34, AMBER)
	_results_title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_results_title.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_results_title.clip_text = false
	_results_summary = _make_label(_results_stack, "", 18, CREAM)
	_results_summary.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_results_summary.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_results_summary.clip_text = false

	_results_podium = PODIUM_CEREMONY_SCRIPT.new()
	_results_podium.name = "OfficialPodiumCeremony"
	_results_podium.visible = false
	_results_stack.add_child(_results_podium)
	_results_recap = _make_label(_results_stack, "", 12, CREAM)
	_results_recap.name = "EventRecap"
	_results_recap.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_results_recap.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_results_recap.custom_minimum_size = Vector2(0.0, 34.0)
	_results_recap.visible = false
	_results_debrief = _make_label(_results_stack, "", 13, CYAN)
	_results_debrief.name = "RiderDebrief"
	_results_debrief.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_results_debrief.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_results_debrief.custom_minimum_size = Vector2(0.0, 58.0)
	_results_debrief.visible = false

	_results_payoff_panel = PanelContainer.new()
	_results_payoff_panel.name = "CareerPayoff"
	_results_payoff_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_results_payoff_panel.add_theme_stylebox_override(
		&"panel", _make_panel_style(Color(0.035, 0.055, 0.065, 0.96), Color("397f8f"), 1)
	)
	_results_stack.add_child(_results_payoff_panel)
	var payoff_margin := MarginContainer.new()
	payoff_margin.mouse_filter = Control.MOUSE_FILTER_IGNORE
	payoff_margin.add_theme_constant_override(&"margin_left", 12)
	payoff_margin.add_theme_constant_override(&"margin_right", 12)
	payoff_margin.add_theme_constant_override(&"margin_top", 8)
	payoff_margin.add_theme_constant_override(&"margin_bottom", 8)
	_results_payoff_panel.add_child(payoff_margin)
	_results_payoff_flow = HFlowContainer.new()
	_results_payoff_flow.name = "PayoffFlow"
	_results_payoff_flow.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_results_payoff_flow.add_theme_constant_override(&"h_separation", 12)
	_results_payoff_flow.add_theme_constant_override(&"v_separation", 8)
	payoff_margin.add_child(_results_payoff_flow)
	_results_payout_label = _make_results_payoff_block(_results_payoff_flow, "PAYOUT", CYAN)
	_results_unlock_label = _make_results_payoff_block(_results_payoff_flow, "CAREER", AMBER)
	_results_goal_label = _make_results_payoff_block(_results_payoff_flow, "NEXT GOAL", CREAM)

	_results_competition = _make_label(_results_stack, "", 13, CYAN)
	_results_competition.name = "CompetitionSummary"
	_results_competition.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_results_competition.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_results_competition.custom_minimum_size = Vector2(0.0, 56.0)
	_results_heading_label = _make_label(_results_stack, "POS  //  RIDER  //  STATUS  //  TIME / GAP", 14, MUTED)
	_results_heading_label.add_theme_constant_override(&"outline_size", 1)
	_results_heading_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_results_heading_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART

	_results_scroll = ScrollContainer.new()
	_results_scroll.name = "ClassificationScroll"
	_results_scroll.custom_minimum_size = Vector2(0.0, 210.0)
	_results_scroll.size_flags_vertical = Control.SIZE_EXPAND_FILL
	_results_scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	_results_scroll.mouse_filter = Control.MOUSE_FILTER_STOP
	_results_scroll.gui_input.connect(_on_results_scroll_gui_input)
	_results_stack.add_child(_results_scroll)
	_results_rows = VBoxContainer.new()
	_results_rows.name = "ClassificationRows"
	_results_rows.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_results_rows.add_theme_constant_override(&"separation", 2)
	_results_rows.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_results_scroll.add_child(_results_rows)

	_results_stats = _make_label(_results_stack, "", 14, Color("b8c4ca"))
	_results_stats.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_results_stats.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_results_stats.custom_minimum_size = Vector2(0.0, 40.0)
	_results_footer = _make_label(_results_stack, "", 15, CYAN)
	_results_footer.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_results_footer.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_results_footer.custom_minimum_size = Vector2(0.0, 56.0)
	_results_panel.visible = false
	_queue_results_layout_refresh()


func _make_panel_style(background: Color, border: Color, border_width: int) -> StyleBoxFlat:
	var style := StyleBoxFlat.new()
	style.bg_color = background
	style.border_color = border
	style.border_width_left = border_width
	style.border_width_top = border_width
	style.border_width_right = border_width
	style.border_width_bottom = border_width
	style.corner_radius_top_left = 8
	style.corner_radius_top_right = 8
	style.corner_radius_bottom_left = 8
	style.corner_radius_bottom_right = 8
	return style


func _make_label(parent: Control, text: String, font_size: int, color: Color) -> Label:
	var label := Label.new()
	label.text = text
	label.set_meta(&"accessibility_base_font_size", font_size)
	label.add_theme_font_size_override(&"font_size", maxi(roundi(float(font_size) * _text_scale), 10))
	label.add_theme_color_override(&"font_color", Color.WHITE)
	label.modulate = color
	label.add_theme_color_override(&"font_outline_color", Color(0.01, 0.01, 0.015, 0.9))
	label.add_theme_constant_override(&"outline_size", maxi(2, int(font_size * 0.08)))
	label.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(label)
	return label


func _make_results_payoff_block(parent: HFlowContainer, heading: String, accent: Color) -> Label:
	var block := VBoxContainer.new()
	block.name = "%sBlock" % heading.capitalize().replace(" ", "")
	block.custom_minimum_size = Vector2(270.0, 0.0)
	block.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	block.mouse_filter = Control.MOUSE_FILTER_IGNORE
	block.add_theme_constant_override(&"separation", 2)
	parent.add_child(block)
	var heading_label := _make_label(block, heading, 11, accent)
	heading_label.add_theme_constant_override(&"outline_size", 1)
	var body := _make_label(block, "", 13, accent.lightened(0.12))
	body.name = "%sText" % heading.capitalize().replace(" ", "")
	body.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	body.clip_text = false
	body.custom_minimum_size = Vector2(0.0, 42.0)
	return body


func _anchor_rect(control: Control, anchor: Vector2, rect: Rect2) -> void:
	control.anchor_left = anchor.x
	control.anchor_right = anchor.x
	control.anchor_top = anchor.y
	control.anchor_bottom = anchor.y
	control.offset_left = rect.position.x
	control.offset_top = rect.position.y
	control.offset_right = rect.position.x + rect.size.x
	control.offset_bottom = rect.position.y + rect.size.y


func _build_id() -> String:
	var version := str(ProjectSettings.get_setting("application/config/version", "development"))
	return version.split("-", true, 1)[1] if "-" in version else version


func _update_control_hints(delta: float) -> void:
	if _controls_panel == null or _controls_label == null:
		return
	if _control_hint_pinned:
		_set_control_hint_opacity(move_toward(_control_hint_opacity, 1.0, delta * 6.0))
		return
	if _control_hint_hold_time > 0.0:
		_control_hint_hold_time = maxf(_control_hint_hold_time - delta, 0.0)
		_set_control_hint_opacity(move_toward(_control_hint_opacity, 1.0, delta * 6.0))
		return
	_set_control_hint_opacity(
		move_toward(_control_hint_opacity, 0.0, delta / CONTROL_HINT_FADE_SECONDS)
	)


func _set_control_hint_opacity(opacity: float) -> void:
	_control_hint_opacity = clampf(opacity, 0.0, 1.0)
	var visible := _control_hint_opacity > 0.01 and not _compact_hud
	_controls_panel.visible = visible
	_controls_label.visible = visible
	_controls_panel.modulate = Color(1.0, 1.0, 1.0, _control_hint_opacity)
	_controls_label.modulate = Color(1.0, 1.0, 1.0, _control_hint_opacity)


func _refresh_academy_panel() -> void:
	if _academy_panel == null:
		return
	var active := _activity == &"ACADEMY" and not _academy_lesson.is_empty() and not is_results_visible()
	_academy_panel.visible = active
	if _academy_coach_label != null:
		_academy_coach_label.visible = active
	if not active:
		return
	var lesson_name := str(_academy_lesson.get(&"display_name", "RIDE LESSON")).to_upper()
	var category := String(_academy_lesson.get(&"category", &"FOUNDATIONS")).replace("_", " ")
	_academy_title_label.text = "ACADEMY  //  %s  //  %s" % [category, lesson_name]
	_academy_description_label.text = str(_academy_lesson.get(&"description", "Complete the marked objectives."))
	var coach_template := str(_academy_lesson.get(&"coach_template", "FOLLOW THE LIT GATES AND COMPLETE BOTH OBJECTIVES."))
	var coach_text := _resolve_academy_coach_template(
		coach_template, InputRouter.input_mode
	)
	if StringName(_academy_lesson.get(&"lesson_id", &"")) == &"MANUAL_SHIFTING":
		coach_text += "\nLIVE  //  %s" % _academy_transmission_coach_text(InputRouter.input_mode)
	elif StringName(_academy_lesson.get(&"lesson_id", &"")) == &"SURFACE_READING":
		coach_text += "\nLIVE  //  %s" % _academy_surface_coach_text()
	elif StringName(_academy_lesson.get(&"lesson_id", &"")) == &"AIR_CONTROL":
		var flow_binding := _academy_action_label(InputRouter.FLOW_BOOST, InputRouter.input_mode)
		coach_text = "SCRUB: HOLD %s WHILE RISING (0.25s). FLOW: %s.\n%s" % [
			_academy_action_label(InputRouter.LEAN_FORWARD, InputRouter.input_mode), flow_binding,
			FLOW_COACH.instruction(_racecraft_snapshot, _academy_live_metrics, flow_binding)]
	_academy_coach_label.text = "COACH  //  %s" % coach_text
	_academy_coach_label.visible = true
	var objectives := _academy_lesson.get(&"objectives", []) as Array
	for index: int in _academy_objective_labels.size():
		var label := _academy_objective_labels[index]
		if index >= objectives.size() or not objectives[index] is Dictionary:
			label.text = ""
			label.visible = false
			continue
		label.text = _academy_live_objective_text(objectives[index] as Dictionary, index)
		label.visible = true
	_queue_academy_layout_refresh()


func _resolve_academy_coach_template(template: String, mode: StringName) -> String:
	var output := template
	output = output.replace("{THROTTLE}", _academy_action_label(InputRouter.THROTTLE, mode))
	output = output.replace("{BRAKE}", _academy_action_label(InputRouter.BRAKE, mode))
	output = output.replace("{PRELOAD}", _academy_action_label(InputRouter.PRELOAD, mode))
	output = output.replace("{FLOW}", _academy_action_label(InputRouter.FLOW_BOOST, mode))
	output = output.replace("{TECHNIQUE}", _academy_action_label(InputRouter.RACECRAFT, mode))
	output = output.replace("{RESET}", _academy_action_label(InputRouter.RESET_BIKE, mode))
	output = output.replace("{LEAN_FORWARD}", _academy_action_label(InputRouter.LEAN_FORWARD, mode))
	output = output.replace("{SHIFT_UP}", _academy_action_label(InputRouter.SHIFT_UP, mode))
	output = output.replace("{SHIFT_DOWN}", _academy_action_label(InputRouter.SHIFT_DOWN, mode))
	output = output.replace("{LEAN_STEER}", _academy_lean_steer_label(mode))
	output = output.replace("{STEER}", _academy_pair_label(InputRouter.STEER_LEFT, InputRouter.STEER_RIGHT, mode))
	output = output.replace("{LEAN}", _academy_pair_label(InputRouter.LEAN_FORWARD, InputRouter.LEAN_BACK, mode))
	if InputRouter.preload_behavior == &"TOGGLE":
		var preload_label := _academy_action_label(InputRouter.PRELOAD, mode)
		output = output.replace(
			"HOLD %s, RELEASE" % preload_label,
			"TAP %s TO LOAD, TAP AGAIN" % preload_label
		)
	return output


func _academy_action_label(action: StringName, mode: StringName) -> String:
	if mode != InputRouter.INPUT_MODE_TOUCH:
		return InputRouter.get_action_label(action, mode, 2)
	match action:
		InputRouter.THROTTLE: return "THROTTLE"
		InputRouter.BRAKE: return "BRAKE"
		InputRouter.PRELOAD: return "PRELOAD"
		InputRouter.FLOW_BOOST: return "FLOW"
		InputRouter.RACECRAFT: return "TECHNIQUE"
		InputRouter.RESET_BIKE: return "RESET"
		InputRouter.LEAN_FORWARD: return "STEER / LEAN UP"
		InputRouter.SHIFT_UP: return "SHIFT UP"
		InputRouter.SHIFT_DOWN: return "SHIFT DOWN"
	return "CONTROL"


func _academy_transmission_coach_text(mode: StringName) -> String:
	if _academy_transmission_snapshot.is_empty():
		return "MANUAL READY  //  BUILD SPEED, THEN WATCH RPM"
	var gear := clampi(int(_academy_transmission_snapshot.get(&"gear", 1)), 1, 5)
	var rpm_percent := roundi(
		clampf(float(_academy_transmission_snapshot.get(&"rpm", 0.0)), 0.0, 1.10) * 100.0
	)
	var state := StringName(
		ACADEMY_TRANSMISSION_TRACKER_SCRIPT.get_coach_state(_academy_transmission_snapshot)
	)
	var action_text := "HOLD GEAR"
	match state:
		&"SHIFT_UP", &"REDLINE":
			action_text = "%s NOW" % _academy_action_label(InputRouter.SHIFT_UP, mode)
		&"SHIFT_DOWN":
			action_text = "%s FOR DRIVE" % _academy_action_label(InputRouter.SHIFT_DOWN, mode)
		&"MANUAL_REQUIRED":
			action_text = "MANUAL PRACTICE CONFIGURING"
	return "G%d  //  RPM %03d%%  //  %s" % [gear, rpm_percent, action_text]


func _academy_surface_coach_text() -> String:
	var surface := StringName(_academy_live_metrics.get(&"current_surface", &"PACKED"))
	var next_surface := StringName(_academy_live_metrics.get(&"next_surface", &""))
	var adapted := bool(_academy_live_metrics.get(&"surface_adapted", false))
	var output := "%s  //  %s%s" % [
		String(surface).replace("_", " "),
		ACADEMY_SURFACE_TRACKER_SCRIPT.get_advice(surface),
		"  //  ADAPTED" if adapted else "",
	]
	if not next_surface.is_empty():
		output += "\nNEXT  //  %s  //  %s" % [
			String(next_surface).replace("_", " "),
			ACADEMY_SURFACE_TRACKER_SCRIPT.get_advice(next_surface),
		]
	return output


func _academy_pair_label(
	negative_action: StringName,
	positive_action: StringName,
	mode: StringName
) -> String:
	if mode == InputRouter.INPUT_MODE_TOUCH:
		return "STEER / LEAN"
	return InputRouter.get_action_pair_label(negative_action, positive_action, mode, 2)


func _academy_lean_steer_label(mode: StringName) -> String:
	if mode == InputRouter.INPUT_MODE_TOUCH:
		return "STEER / LEAN"
	return "%s + %s" % [
		_academy_pair_label(InputRouter.LEAN_FORWARD, InputRouter.LEAN_BACK, mode),
		_academy_pair_label(InputRouter.STEER_LEFT, InputRouter.STEER_RIGHT, mode),
	]


func _queue_academy_layout_refresh() -> void:
	if _academy_layout_refresh_queued or not is_inside_tree():
		return
	_academy_layout_refresh_queued = true
	_refresh_academy_layout.call_deferred()


func _refresh_academy_layout() -> void:
	_academy_layout_refresh_queued = false
	if _academy_panel == null or _academy_stack == null or _hud_root == null:
		return
	# The container's assigned size reflects the previous panel height. Feeding it
	# back here prevents the panel from shrinking after accessibility text is reduced.
	var content_height := _academy_stack.get_combined_minimum_size().y
	var viewport_height := get_viewport().get_visible_rect().size.y
	var visible_height := minf(
		_hud_root.size.y,
		viewport_height if viewport_height > 0.0 else _hud_root.size.y
	)
	var maximum_height := maxf(visible_height - 190.0 - 126.0, 180.0)
	var panel_height := clampf(content_height + 20.0, 180.0, maximum_height)
	_anchor_rect(_academy_panel, Vector2.ZERO, Rect2(28.0, 190.0, 390.0, panel_height))


func _academy_content_fits() -> bool:
	if _academy_panel == null or _academy_stack == null:
		return false
	var panel_rect := _academy_panel.get_global_rect().grow(1.0)
	if not panel_rect.encloses(_academy_stack.get_global_rect()):
		return false
	for entry: Dictionary in _academy_line_fit_snapshot():
		if bool(entry.get(&"visible", false)) and (
			bool(entry.get(&"clip_text", true))
			or int(entry.get(&"visible_line_count", 0)) < int(entry.get(&"line_count", 0))
		):
			return false
	return true


func _academy_line_fit_snapshot() -> Array[Dictionary]:
	var entries: Array[Dictionary] = []
	var labels: Array[Label] = []
	for label: Label in [_academy_title_label, _academy_description_label, _academy_coach_label]:
		if label != null:
			labels.append(label)
	for label: Label in _academy_objective_labels:
		labels.append(label)
	for label: Label in labels:
		entries.append({
			&"name": label.name,
			&"visible": label.visible,
			&"rect": label.get_global_rect(),
			&"line_count": label.get_line_count(),
			&"visible_line_count": label.get_visible_line_count(),
			&"clip_text": label.clip_text,
		})
	return entries


func _queue_results_layout_refresh() -> void:
	if _results_layout_refresh_queued or not is_inside_tree():
		return
	_results_layout_refresh_queued = true
	_refresh_results_layout.call_deferred()


func _refresh_results_layout() -> void:
	_results_layout_refresh_queued = false
	if _results_panel == null or _results_stack == null or _results_scroll == null or _hud_root == null:
		return
	var touch_mode := InputRouter.input_mode == InputRouter.INPUT_MODE_TOUCH
	var dense_accessible_results := _text_scale > 1.35
	_results_margin.add_theme_constant_override(
		&"margin_top", 10 if dense_accessible_results else 20
	)
	_results_margin.add_theme_constant_override(
		&"margin_bottom", 8 if dense_accessible_results else 18
	)
	if _results_podium != null:
		_results_podium.call(
			&"set_compact",
			touch_mode or _text_scale > 1.20 or _hud_root.size.y < 640.0
		)
	if not _last_result.is_empty() and _last_academy_evaluation.is_empty():
		_results_competition.visible = not touch_mode and _text_scale <= 1.35
	var root_size := _hud_root.size
	var panel_width := minf(1040.0, maxf(root_size.x - 32.0, 1.0))
	var top_margin := 16.0 if touch_mode else 24.0
	var bottom_clearance := minf(220.0, root_size.y * 0.25) if touch_mode else 24.0
	var maximum_height := maxf(root_size.y - top_margin - bottom_clearance, 1.0)
	var base_scroll_height := 150.0 if touch_mode else 210.0
	_results_scroll.custom_minimum_size.y = base_scroll_height
	var available_content_height := maxf(maximum_height - 38.0, 1.0)
	var content_height := _results_stack.get_combined_minimum_size().y
	if content_height > available_content_height:
		_results_scroll.custom_minimum_size.y = maxf(
			72.0, base_scroll_height - (content_height - available_content_height)
		)
		content_height = _results_stack.get_combined_minimum_size().y
	var minimum_panel_height := minf(620.0 if touch_mode else 680.0, maximum_height)
	var panel_height := clampf(content_height + 38.0, minimum_panel_height, maximum_height)
	if touch_mode:
		_anchor_rect(
			_results_panel, Vector2(0.5, 0.0),
			Rect2(-panel_width * 0.5, top_margin, panel_width, panel_height)
		)
	else:
		_anchor_rect(
			_results_panel, Vector2(0.5, 0.5),
			Rect2(-panel_width * 0.5, -panel_height * 0.5, panel_width, panel_height)
		)


func _results_content_fits() -> bool:
	if _results_panel == null or _results_stack == null or _results_scroll == null:
		return false
	var panel_rect := _results_panel.get_global_rect().grow(1.0)
	for control: Control in [
		_results_title, _results_summary, _results_podium, _results_recap, _results_debrief,
		_results_payoff_panel, _results_competition,
		_results_heading_label, _results_scroll, _results_stats, _results_footer,
	]:
		if control != null and control.visible and not panel_rect.encloses(control.get_global_rect()):
			return false
	if not _results_scroll.get_global_rect().has_area():
		return false
	for entry: Dictionary in _results_line_fit_snapshot():
		if bool(entry.get(&"visible", false)) and (
			bool(entry.get(&"clip_text", true))
			or int(entry.get(&"visible_line_count", 0)) < int(entry.get(&"line_count", 0))
		):
			return false
	return true


func _results_line_fit_snapshot() -> Array[Dictionary]:
	var entries: Array[Dictionary] = []
	for label: Label in [
		_results_title, _results_summary, _results_payout_label, _results_unlock_label,
		_results_goal_label, _results_recap, _results_debrief, _results_competition, _results_heading_label,
		_results_stats, _results_footer,
	]:
		if label == null:
			continue
		entries.append({
			&"name": label.name,
			&"visible": label.visible and label.is_visible_in_tree(),
			&"rect": label.get_global_rect(),
			&"line_count": label.get_line_count(),
			&"visible_line_count": label.get_visible_line_count(),
			&"clip_text": label.clip_text,
		})
	return entries


func _academy_live_objective_text(objective: Dictionary, index: int) -> String:
	var metric := StringName(objective.get(&"metric", &""))
	var metric_name := String(metric).replace("_", " ").to_upper()
	var threshold := _academy_threshold_text(objective, &"bronze")
	var live_text := "LIVE --"
	if _academy_live_metrics.has(metric):
		var value := float(_academy_live_metrics.get(metric, 0.0))
		live_text = "LIVE %s" % _academy_metric_value(metric, value)
		if _academy_objective_met(objective, value, &"bronze"):
			live_text += "  PASS"
	return "%d  %s  //  %s  //  PASS %s" % [index + 1, metric_name, live_text, threshold]


func _update_academy_live_metrics(snapshot: Dictionary) -> void:
	if _activity != &"ACADEMY" or _academy_lesson.is_empty():
		return
	var checkpoint_count := maxi(int(snapshot.get(&"checkpoint_count", 0)), 0)
	var laps_completed := maxi(int(snapshot.get(&"laps_completed", 0)), 0)
	var current_checkpoint := maxi(int(snapshot.get(&"current_checkpoint", 0)), 0)
	var gates_completed := laps_completed * checkpoint_count + current_checkpoint
	_academy_live_metrics[&"gates_completed"] = maxf(
		float(_academy_live_metrics.get(&"gates_completed", 0.0)), float(gates_completed)
	)
	var integrity_value: Variant = snapshot.get(&"integrity", _integrity_snapshot)
	if integrity_value is Dictionary:
		var integrity := integrity_value as Dictionary
		var incidents := integrity.get(&"incidents", {}) as Dictionary
		var resets := int(incidents.get(&"resets_consumed", incidents.get(&"manual_resets", 0)))
		_academy_live_metrics[&"resets"] = resets
		_academy_live_metrics[&"successful_rejoins"] = resets
		_academy_live_metrics[&"off_course_seconds"] = float(integrity.get(&"off_course_time", 0.0))
	var racecraft_value: Variant = snapshot.get(&"racecraft", _racecraft_snapshot)
	if racecraft_value is Dictionary:
		var counters := (racecraft_value as Dictionary).get(&"counters", {}) as Dictionary
		var counter_metrics := {
			&"RUT_RAIL": &"rut_rails", &"CONTROLLED_SLIDE": &"controlled_slides",
			&"PUMP": &"pumps", &"SCRUB": &"scrubs", &"COMPOSE_SAVE": &"compose_saves",
			&"DAB": &"dabs", &"CLUTCH_POP": &"clutch_pops", &"DRAFT_SLINGSHOT": &"draft_slingshots",
			&"ROOST_DEFENSE": &"roost_defenses", &"FLOW_RAIL": &"rail_spends", &"BRACE_SAVE": &"brace_saves",
		}
		for raw_kind: Variant in counter_metrics.keys():
			_academy_live_metrics[counter_metrics[raw_kind]] = float(counters.get(raw_kind, 0))
	var academy_metrics_value: Variant = snapshot.get(&"academy_metrics", {})
	if academy_metrics_value is Dictionary:
		for raw_metric: Variant in (academy_metrics_value as Dictionary).keys():
			var metric_value: Variant = (academy_metrics_value as Dictionary).get(raw_metric)
			_academy_live_metrics[raw_metric] = (
				float(metric_value)
				if metric_value is int or metric_value is float
				else metric_value
			)
	var transmission_value: Variant = snapshot.get(&"transmission", {})
	if transmission_value is Dictionary:
		_academy_transmission_snapshot = (transmission_value as Dictionary).duplicate(true)
	_refresh_academy_panel()


func _academy_objective_met(objective: Dictionary, value: float, grade_key: StringName) -> bool:
	var threshold := float(objective.get(grade_key, objective.get(&"bronze", 0.0)))
	match StringName(objective.get(&"comparison", &"AT_LEAST")):
		&"AT_MOST": return value <= threshold
		&"EQUAL": return is_equal_approx(value, threshold)
		_: return value >= threshold


func _academy_threshold_text(objective: Dictionary, grade_key: StringName) -> String:
	var metric := StringName(objective.get(&"metric", &""))
	var value := float(objective.get(grade_key, objective.get(&"bronze", 0.0)))
	var operator := ">="
	match StringName(objective.get(&"comparison", &"AT_LEAST")):
		&"AT_MOST": operator = "<="
		&"EQUAL": operator = "="
	return "%s %s" % [operator, _academy_metric_value(metric, value)]


func _academy_metric_value(metric: StringName, value: float) -> String:
	var metric_text := String(metric)
	if metric_text.contains("seconds"):
		return "%.2fs" % value
	if metric == &"launch_speed":
		return "%.1f m/s" % value
	if metric_text.contains("error"):
		return "%.2f" % value
	if is_equal_approx(value, roundf(value)):
		return "%d" % roundi(value)
	return "%.1f" % value


func _academy_grade_text(stars: int) -> String:
	var output := "["
	for index: int in 3:
		output += "*" if index < clampi(stars, 0, 3) else "-"
	return output + "]"


func _refresh_live_standings() -> void:
	if _standings_rows.is_empty():
		return
	var visible_racers: Array[Dictionary] = []
	var player_racer: Dictionary = {}
	for index: int in _classification.size():
		var racer := _classification[index]
		if _is_player_result(racer):
			player_racer = racer
		if visible_racers.size() < LIVE_STANDING_ROWS:
			visible_racers.append(racer)
	if not player_racer.is_empty() and not visible_racers.has(player_racer):
		visible_racers[LIVE_STANDING_ROWS - 1] = player_racer
	var total := _classification.size()
	var conditions_text := String(_session_format).replace("_", " ")
	if _session_variable_weather:
		conditions_text += " / %s" % String(_session_weather).replace("_", " ")
		if not _session_next_weather.is_empty():
			conditions_text += " > %s" % String(_session_next_weather).replace("_", " ")
	elif _session_weather not in [&"", &"CLEAR"]:
		conditions_text += " / %s" % String(_session_weather).replace("_", " ")
	_standings_title.text = "LIVE  //  %s  //  FIELD %d" % [conditions_text, total] if total > 0 else "LIVE  //  FIELD"
	for index: int in _standings_rows.size():
		var label := _standings_rows[index]
		if index >= visible_racers.size():
			label.text = ""
			continue
		var racer := visible_racers[index]
		label.text = _live_standing_text(racer, index)
		var position := int(racer.get(&"position", index + 1))
		var status := StringName(racer.get(&"status", &"RUNNING"))
		if _is_player_result(racer):
			label.modulate = AMBER
		elif status in [&"DNF", &"DNS", &"ELIMINATED"]:
			label.modulate = MUTED
		elif position == 1:
			label.modulate = CYAN
		else:
			label.modulate = CREAM


func _live_standing_text(racer: Dictionary, fallback_index: int) -> String:
	var position := int(racer.get(&"position", fallback_index + 1))
	var number := int(racer.get(&"number", 0))
	var rider_name := str(racer.get(&"display_name", racer.get(&"rider_id", "RIDER"))).to_upper()
	if rider_name.length() > 11:
		rider_name = rider_name.left(11)
	var status := StringName(racer.get(&"status", &"RUNNING"))
	var suffix := "LEADER" if position == 1 else ""
	var gap_usec := int(racer.get(&"gap_usec", -1))
	if status in [&"DNF", &"DNS", &"ELIMINATED"]:
		suffix = String(status)
	elif gap_usec > 0:
		suffix = "+%.1fs" % (float(gap_usec) / 1_000_000.0)
	elif racer.has(&"gap_m"):
		suffix = "+%.0fm" % float(racer.get(&"gap_m", 0.0))
	elif position > 1 and racer.has(&"total_progress") and not _classification.is_empty():
		var leader_progress := float(_classification[0].get(&"total_progress", 0.0))
		var racer_progress := float(racer.get(&"total_progress", 0.0))
		suffix = "+%.0fm" % maxf(leader_progress - racer_progress, 0.0)
	elif position > 1:
		suffix = "PUSH"
	var holeshot := "*" if StringName(racer.get(&"rider_id", &"")) == _holeshot_rider_id else " "
	return "P%02d%s #%02d %-11s %s" % [position, holeshot, number, rider_name, suffix]


func _populate_results_rows(classification: Array[Dictionary]) -> void:
	for child: Node in _results_rows.get_children():
		_results_rows.remove_child(child)
		child.queue_free()
	_results_row_panels.clear()
	_results_selected_index = -1
	_results_player_index = -1
	for index: int in classification.size():
		var racer := classification[index]
		var is_player := _is_player_result(racer)
		var row_panel := PanelContainer.new()
		row_panel.name = "ResultRow%02d" % index
		row_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
		row_panel.custom_minimum_size = Vector2(0.0, 31.0)
		_results_rows.add_child(row_panel)
		_results_row_panels.append(row_panel)
		if is_player and _results_player_index < 0:
			_results_player_index = index
		var columns := HBoxContainer.new()
		columns.mouse_filter = Control.MOUSE_FILTER_IGNORE
		columns.add_theme_constant_override(&"separation", 8)
		row_panel.add_child(columns)
		var position := int(racer.get(&"position", index + 1))
		var position_label := _make_label(columns, "P%02d" % position, 16, AMBER if is_player else CREAM)
		position_label.custom_minimum_size.x = 58.0
		var number := int(racer.get(&"number", 0))
		var rider_name := str(racer.get(&"display_name", racer.get(&"rider_id", "RIDER"))).to_upper()
		var rider_label := _make_label(columns, "#%02d  %s%s" % [number, rider_name, "  [HOLESHOT]" if StringName(racer.get(&"rider_id", &"")) == _holeshot_rider_id else ""], 16, AMBER if is_player else CREAM)
		rider_label.custom_minimum_size.x = 350.0
		rider_label.clip_text = true
		rider_label.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
		var status := StringName(racer.get(&"status", &"FINISHED"))
		var penalty_usec := int(racer.get(&"penalty_usec", 0))
		var status_text := String(status).replace("_", " ")
		if penalty_usec > 0:
			status_text += "  +%.1fs" % (float(penalty_usec) / 1_000_000.0)
		var status_label := _make_label(columns, status_text, 14, WARNING if penalty_usec > 0 else MUTED)
		status_label.custom_minimum_size.x = 176.0
		status_label.clip_text = true
		status_label.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
		var time_label := _make_label(columns, _result_time_text(racer, position), 16, CYAN if position == 1 else CREAM)
		time_label.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		time_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	_results_selected_index = _results_player_index if _results_player_index >= 0 else (0 if not _results_row_panels.is_empty() else -1)
	_refresh_results_row_styles()


func _refresh_results_row_styles() -> void:
	for index: int in _results_row_panels.size():
		var row_panel := _results_row_panels[index]
		if not is_instance_valid(row_panel):
			continue
		var is_player := index == _results_player_index
		var is_selected := index == _results_selected_index
		var background := Color(0.12, 0.16, 0.19, 0.44 if index % 2 == 0 else 0.22)
		var border := Color.TRANSPARENT
		var border_width := 0
		if is_player:
			background = Color(1.0, 0.71, 0.18, 0.22 if is_selected else 0.16)
			border = AMBER
			border_width = 2 if is_selected else 1
		elif is_selected:
			background = Color(0.10, 0.30, 0.38, 0.72)
			border = CYAN
			border_width = 2
		row_panel.add_theme_stylebox_override(&"panel", _make_panel_style(background, border, border_width))


func _populate_academy_results(evaluation: Dictionary) -> void:
	for child: Node in _results_rows.get_children():
		_results_rows.remove_child(child)
		child.queue_free()
	_results_row_panels.clear()
	_results_selected_index = -1
	_results_player_index = -1
	var objective_results := evaluation.get(&"objective_results", []) as Array
	for index: int in mini(objective_results.size(), ACADEMY_OBJECTIVE_LIMIT):
		if not objective_results[index] is Dictionary:
			continue
		var objective := objective_results[index] as Dictionary
		var metric := StringName(objective.get(&"metric", &""))
		var metric_name := String(metric).replace("_", " ").to_upper()
		var grade := clampi(int(objective.get(&"grade", 0)), 0, 3)
		var measured := _academy_metric_value(metric, float(objective.get(&"value", 0.0)))
		var row_panel := PanelContainer.new()
		row_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
		row_panel.custom_minimum_size = Vector2(0.0, 88.0)
		var passed := grade > 0
		row_panel.add_theme_stylebox_override(
			&"panel", _make_panel_style(
				Color(0.12, 0.24, 0.16, 0.48) if passed else Color(0.28, 0.11, 0.1, 0.48),
				Color("7bd66f") if passed else WARNING, 1
			)
		)
		_results_rows.add_child(row_panel)
		var margin := MarginContainer.new()
		margin.add_theme_constant_override(&"margin_left", 14)
		margin.add_theme_constant_override(&"margin_right", 14)
		margin.add_theme_constant_override(&"margin_top", 8)
		margin.add_theme_constant_override(&"margin_bottom", 8)
		row_panel.add_child(margin)
		var stack := VBoxContainer.new()
		stack.add_theme_constant_override(&"separation", 4)
		margin.add_child(stack)
		var measured_label := _make_label(
			stack,
			"%d  %s  //  RESULT %s  //  %s" % [index + 1, metric_name, measured, _academy_grade_text(grade)],
			18, Color("7bd66f") if passed else WARNING
		)
		measured_label.clip_text = true
		measured_label.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
		var thresholds := _make_label(
			stack,
			"BRONZE %s     SILVER %s     GOLD %s" % [
				_academy_threshold_text(objective, &"bronze"),
				_academy_threshold_text(objective, &"silver"),
				_academy_threshold_text(objective, &"gold"),
			],
			14, CREAM
		)
		thresholds.clip_text = true
		thresholds.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
	if _results_rows.get_child_count() == 0:
		var unavailable := _make_label(_results_rows, "NO ACADEMY GRADING DATA", 18, WARNING)
		unavailable.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER


func _result_time_text(racer: Dictionary, position: int) -> String:
	var status := StringName(racer.get(&"status", &"FINISHED"))
	if status in [&"DNF", &"DNS", &"ELIMINATED"]:
		return String(status)
	var effective_usec := int(racer.get(&"effective_time_usec", -1))
	if effective_usec < 0:
		var finish_usec := int(racer.get(&"finish_usec", -1))
		if finish_usec >= 0:
			effective_usec = finish_usec + int(racer.get(&"penalty_usec", 0))
	if position == 1 and effective_usec >= 0:
		return _format_usec(effective_usec)
	var gap_usec := int(racer.get(&"gap_usec", -1))
	if gap_usec >= 0:
		return "+%s" % _format_gap_usec(gap_usec)
	return _format_usec(effective_usec) if effective_usec >= 0 else "--:--.---"


func _results_heading(result: Dictionary) -> String:
	var academy_value: Variant = result.get(&"academy_evaluation", {})
	if academy_value is Dictionary and not (academy_value as Dictionary).is_empty():
		var evaluation := academy_value as Dictionary
		var stars := clampi(int(evaluation.get(&"stars", 0)), 0, 3)
		return "ACADEMY COMPLETE  //  %s" % _academy_grade_text(stars)
	if _player_result_status(result) == &"ELIMINATED":
		return "LAST RIDER OUT  //  ELIMINATED"
	var medal := StringName(result.get(&"medal", &"FINISHER"))
	var valid := bool(result.get(&"valid", true))
	return "RACE COMPLETE  //  %s" % (String(medal) if valid else "UNCLASSIFIED")


func _results_summary_text(result: Dictionary) -> String:
	var academy_value: Variant = result.get(&"academy_evaluation", {})
	if academy_value is Dictionary and not (academy_value as Dictionary).is_empty():
		var evaluation := academy_value as Dictionary
		var lesson_name := str(evaluation.get(&"display_name", evaluation.get(&"lesson_id", "ACADEMY LESSON"))).to_upper()
		var status := "PASSED" if bool(evaluation.get(&"passed", false)) else "OBJECTIVES NOT MET"
		var time_usec := int(result.get(&"player_time_usec", -1))
		return "%s  //  %s%s" % [lesson_name, status, "  //  %s" % _format_usec(time_usec) if time_usec >= 0 else ""]
	var player_position := int(result.get(&"player_position", _find_player_position()))
	var field_size := maxi(_classification.size(), 1)
	var player_time_usec := int(result.get(&"player_time_usec", -1))
	var penalty_usec := int(result.get(&"player_penalty_usec", 0))
	var summary := "P%d / %d" % [maxi(player_position, 1), field_size]
	if _player_result_status(result) == &"ELIMINATED":
		var elimination_lap := int(result.get(&"player_elimination_lap", -1))
		if elimination_lap < 0:
			for racer: Dictionary in _classification:
				if bool(racer.get(&"is_player", false)):
					elimination_lap = int(racer.get(&"elimination_lap", -1))
					break
		summary += "  //  ELIMINATED%s" % (" ON LAP %d" % elimination_lap if elimination_lap > 0 else "")
	if player_time_usec >= 0:
		summary += "  //  %s" % _format_usec(player_time_usec + penalty_usec)
	if penalty_usec > 0:
		summary += "  //  PENALTY +%.1fs" % (float(penalty_usec) / 1_000_000.0)
	var fastest_lap := int(result.get(&"fastest_lap_usec", -1))
	if fastest_lap >= 0:
		summary += "  //  FASTEST LAP %s" % _format_usec(fastest_lap)
	if not bool(result.get(&"valid", true)):
		summary += "  //  %s" % str(result.get(&"validity_reason", "RUN INVALID")).to_upper()
	return summary


func _player_result_status(result: Dictionary) -> StringName:
	var classification_value: Variant = result.get(&"classification", [])
	if classification_value is Array:
		for racer_value: Variant in classification_value:
			if racer_value is Dictionary:
				var racer := racer_value as Dictionary
				if bool(racer.get(&"is_player", false)):
					return StringName(racer.get(&"status", &""))
	return &""


func _results_stats_text(result: Dictionary) -> String:
	var academy_value: Variant = result.get(&"academy_evaluation", {})
	if academy_value is Dictionary and not (academy_value as Dictionary).is_empty():
		var evaluation := academy_value as Dictionary
		var best_text := "NEW BEST  //  %d STAR%s" % [
			int(evaluation.get(&"best_stars", evaluation.get(&"stars", 0))),
			"S" if int(evaluation.get(&"best_stars", evaluation.get(&"stars", 0))) != 1 else "",
		] if bool(evaluation.get(&"new_best", false)) else "BEST HELD  //  %d STARS" % int(evaluation.get(&"best_stars", 0))
		var credited := evaluation.get(&"credited_rewards", {}) as Dictionary
		var credited_cash := int(credited.get(&"cash", credited.get(&"credits", 0)))
		var credited_reputation := int(credited.get(&"reputation", 0))
		var reward_text := "LESSON REWARD CREDITED  +$%d  //  +%d REP" % [credited_cash, credited_reputation]
		if credited_cash == 0 and credited_reputation == 0:
			reward_text = "LESSON REWARD  ALREADY CLAIMED" if bool(evaluation.get(&"passed", false)) else "LESSON REWARD  NOT EARNED"
		return "%s\n%s" % [best_text, reward_text]
	var stats := "OVERTAKES %d  //  CONTACTS %d  //  CRASHES %d  //  RESETS %d  //  OFF COURSE %d" % [
		int(result.get(&"overtakes", 0)), int(result.get(&"contacts", 0)),
		int(result.get(&"crashes", 0)), int(result.get(&"reset_count", 0)),
		int(result.get(&"off_course_count", 0)),
	]
	var rewards_value: Variant = result.get(&"rewards", {})
	if rewards_value is Dictionary:
		var rewards := rewards_value as Dictionary
		var cash := int(rewards.get(&"cash", rewards.get(&"cash_reward", 0)))
		var reputation := int(rewards.get(&"reputation", rewards.get(&"rep", 0)))
		if cash != 0 or reputation != 0:
			stats += "\nREWARDS  +$%d  //  +%d REP" % [cash, reputation]
			if bool(rewards.get(&"repeat_limited", false)):
				stats += "  //  REPEAT RUN REP x%.2f" % clampf(float(rewards.get(&"repeat_factor", 1.0)), 0.0, 1.0)
	var points := int(result.get(&"championship_points", 0))
	if points > 0:
		stats += "  //  +%d CHAMPIONSHIP POINTS" % points
	return stats


func _results_event_recap_text(result: Dictionary) -> String:
	var event_id := StringName(result.get(&"event_id", _activity))
	var contract: Dictionary = SPONSOR_CONTRACT_CATALOG.get_contract(
		event_id, Profile.completed_contracts
	)
	var cosmetics := Profile.get_rider_cosmetics()
	var sponsor_name := str(contract.get(&"sponsor_name", "INDEPENDENT")).to_upper()
	var rank_title := str(contract.get(&"rank_title", "PROSPECT")).to_upper()
	var rider_number := clampi(int(cosmetics.get(&"rider_number", 17)), 1, 999)
	var jersey := str(cosmetics.get(&"jersey", "RACE KIT")).replace("_", " ").to_upper()
	var team_line := "TEAM  //  %s %s  //  #%03d %s" % [
		sponsor_name, rank_title, rider_number, jersey,
	]
	var rival_line := _result_rival_text(result)
	var moment := _results_signature_moment(result)
	return "%s\n%s  //  MOMENT  %s" % [team_line, rival_line, moment]


func _results_signature_moment(result: Dictionary) -> String:
	if not bool(result.get(&"valid", true)):
		return str(result.get(&"validity_reason", "RUN UNCLASSIFIED")).replace("_", " ").to_upper()
	var player_position := int(result.get(&"player_position", _find_player_position()))
	var holeshot := StringName(result.get(&"holeshot_rider_id", _holeshot_rider_id)) == &"PLAYER"
	var overtakes := maxi(int(result.get(&"overtakes", 0)), 0)
	var contacts := maxi(int(result.get(&"contacts", 0)), 0)
	var crashes := maxi(int(result.get(&"crashes", 0)), 0)
	var off_course := maxi(int(result.get(&"off_course_count", 0)), 0)
	if player_position == 1 and holeshot:
		return "LIGHTS-TO-FLAG WIN"
	if player_position == 1:
		return "RACE WIN  //  %d OVERTAKE%s" % [overtakes, "" if overtakes == 1 else "S"]
	if player_position <= 3:
		return "PODIUM  //  %s" % (
			"CLEAN RIDE" if contacts == 0 and crashes == 0 and off_course == 0
			else "%d OVERTAKE%s" % [overtakes, "" if overtakes == 1 else "S"]
		)
	if crashes == 0 and off_course == 0:
		return "CLEAN FINISH  //  %d OVERTAKE%s" % [overtakes, "" if overtakes == 1 else "S"]
	if overtakes > 0:
		return "%d OVERTAKE%s  //  KEPT FIGHTING" % [overtakes, "" if overtakes == 1 else "S"]
	return "FINISH BANKED  //  REMATCH READY"


func _refresh_results_payoff(result: Dictionary) -> void:
	if _results_payoff_panel == null:
		return
	var has_payoff := not _last_career_payoff.is_empty()
	_results_payoff_panel.visible = has_payoff
	if not has_payoff:
		_results_payout_label.text = ""
		_results_unlock_label.text = ""
		_results_goal_label.text = ""
		return
	var accepted := bool(_last_career_payoff.get(&"accepted", true))
	var duplicate := bool(_last_career_payoff.get(&"duplicate", false))
	var run_earnings := bool(_last_career_payoff.get(&"run_earnings", false))
	var cash_before := int(_last_career_payoff.get(&"cash_before", 0))
	var cash_after := int(_last_career_payoff.get(&"cash_after", cash_before))
	var total_rep_before := int(_last_career_payoff.get(&"total_reputation_before", 0))
	var total_rep_after := int(_last_career_payoff.get(&"total_reputation_after", total_rep_before))
	if accepted:
		_results_payout_label.text = "+$%d  //  +%d REP\nBANK $%d  //  REP %d" % [
			maxi(cash_after - cash_before, 0),
			maxi(total_rep_after - total_rep_before, 0),
			cash_after,
			total_rep_after,
		]
	elif run_earnings:
		_results_payout_label.text = "+$%d  //  +%d REP\nBANK $%d  //  REP %d" % [
			maxi(cash_after - cash_before, 0),
			maxi(total_rep_after - total_rep_before, 0),
			cash_after,
			total_rep_after,
		]
	elif duplicate:
		_results_payout_label.text = "NO DUPLICATE PAYOUT\nBANK $%d  //  REP %d" % [cash_after, total_rep_after]
	else:
		_results_payout_label.text = "NO SETTLEMENT\nCLASSIFIED FINISH REQUIRED"
	_results_unlock_label.text = _career_payoff_summary(_last_career_payoff, accepted, duplicate, run_earnings)
	_results_goal_label.text = _results_next_goal_text(result, accepted)
	_queue_results_layout_refresh()


func _career_payoff_summary(
	payoff: Dictionary,
	accepted: bool = true,
	duplicate: bool = false,
	run_earnings: bool = false
) -> String:
	var names := PackedStringArray()
	for item: Dictionary in _payoff_dictionary_array(payoff.get(&"unlocks", [])):
		names.append(str(item.get(&"display_name", item.get(&"id", "UNLOCK"))).to_upper())
	for milestone: Dictionary in _payoff_dictionary_array(payoff.get(&"milestones", [])):
		names.append("MILESTONE: %s" % str(milestone.get(&"display_name", milestone.get(&"id", "ACHIEVEMENT"))).to_upper())
	if not names.is_empty():
		var visible_names := PackedStringArray()
		for index: int in mini(names.size(), 3):
			visible_names.append(names[index])
		var more_text := "  //  +%d MORE IN GARAGE" % (names.size() - visible_names.size()) if names.size() > visible_names.size() else ""
		return "NEWLY AVAILABLE\n%s%s" % ["  //  ".join(visible_names), more_text]
	if duplicate:
		return "PROGRESS HELD\nRESULT ALREADY SETTLED"
	if not accepted:
		if run_earnings:
			return "RUN PROGRESS SAVED\nRACE RESULT NOT SETTLED"
		return "NO NEW ACCESS\nFINISH CLEAN TO ADVANCE"
	var next_goal := payoff.get(&"next_goal", {}) as Dictionary
	match StringName(next_goal.get(&"goal_type", &"")):
		&"UNLOCK":
			return "NEXT UNLOCK\n%d %s REP TO %s" % [
				int(next_goal.get(&"remaining", 0)),
				str(next_goal.get(&"reputation_scope", &"RACER")),
				str(next_goal.get(&"display_name", "NEW GEAR")),
			]
		&"MILESTONE":
			return "NEXT MILESTONE\n%s  %d/%d" % [
				str(next_goal.get(&"display_name", "RIDER MILESTONE")),
				int(next_goal.get(&"current", 0)), int(next_goal.get(&"target", 1)),
			]
		&"COMPLETE":
			return "CAREER COMPLETE\nALL MILESTONES CLEARED"
	return "PROGRESS SAVED\nNO NEW ACCESS THIS RUN"


func _results_next_goal_text(result: Dictionary, accepted: bool) -> String:
	var academy_value: Variant = result.get(&"academy_evaluation", {})
	if academy_value is Dictionary and not (academy_value as Dictionary).is_empty():
		var evaluation := academy_value as Dictionary
		var next_lesson := str(result.get(&"academy_next_lesson_name", evaluation.get(&"display_name", "ACADEMY LESSON"))).to_upper()
		return "%s\n%s" % [
			"NEXT LESSON  //  %s" % next_lesson if bool(evaluation.get(&"passed", false)) else "RETRY  //  %s" % next_lesson,
			"RAISE THE LOWEST OBJECTIVE GRADE",
		]
	var next_event := str(result.get(&"next_event_name", "CHASE A CLEANER RESULT")).to_upper()
	if _player_result_status(result) == &"ELIMINATED":
		return "REMATCH  //  %s\nSURVIVE THE NEXT LAP" % next_event
	if not accepted:
		return "RETRY  //  %s\nCLASSIFY A CLEAN FINISH" % next_event
	var player_time_usec := int(result.get(&"player_time_usec", -1))
	var target := _recommended_race_goal(result, player_time_usec)
	return "NEXT  //  %s\n%s" % [next_event, target]


func _activity_progression_line(payoff: Dictionary) -> String:
	var unlock_names := PackedStringArray()
	for item: Dictionary in _payoff_dictionary_array(payoff.get(&"unlocks", [])):
		unlock_names.append(str(item.get(&"display_name", item.get(&"id", "UNLOCK"))).to_upper())
	for milestone: Dictionary in _payoff_dictionary_array(payoff.get(&"milestones", [])):
		unlock_names.append("MILESTONE %s" % str(milestone.get(&"display_name", milestone.get(&"id", "ACHIEVEMENT"))).to_upper())
	if not unlock_names.is_empty():
		var visible := PackedStringArray()
		for index: int in mini(unlock_names.size(), 2):
			visible.append(unlock_names[index])
		var remainder := " +%d MORE" % (unlock_names.size() - visible.size()) if unlock_names.size() > visible.size() else ""
		return "CAREER  //  NEW  %s%s" % ["  //  ".join(visible), remainder]
	var next_goal := payoff.get(&"next_goal", {}) as Dictionary
	if StringName(next_goal.get(&"goal_type", &"")) == &"UNLOCK":
		return "CAREER  //  %d %s REP TO %s" % [
			int(next_goal.get(&"remaining", 0)),
			str(next_goal.get(&"reputation_scope", &"RACER")),
			str(next_goal.get(&"display_name", "NEXT UNLOCK")),
		]
	return ""


func _payoff_dictionary_array(raw: Variant) -> Array[Dictionary]:
	var output: Array[Dictionary] = []
	if raw is Array:
		for value: Variant in raw:
			if value is Dictionary:
				output.append(value as Dictionary)
	return output


func _refresh_results_competition() -> void:
	if _results_competition == null or _last_result.is_empty():
		return
	if not _last_academy_evaluation.is_empty():
		_results_competition.text = ""
		_results_competition.visible = false
		return
	_results_competition.visible = (
		InputRouter.input_mode != InputRouter.INPUT_MODE_TOUCH
		and _text_scale <= 1.35
	)
	if not _last_hotseat_result.is_empty():
		var hotseat_snapshot := _last_hotseat_result.get("snapshot", {}) as Dictionary
		if str(hotseat_snapshot.get(&"challenge_id", "")) == str(_last_result.get(&"challenge_id", "")):
			_results_competition.text = RESULTS_PRESENTER.local_duel_results_text(hotseat_snapshot)
			_queue_results_layout_refresh()
			return
	if not _last_custom_tour_result.is_empty():
		var custom_tour_snapshot := _last_custom_tour_result.get("snapshot", {}) as Dictionary
		if StringName(custom_tour_snapshot.get(&"last_result_event_id", &"")) == StringName(_last_result.get(&"event_id", &"")):
			_results_competition.text = RESULTS_PRESENTER.custom_tour_results_text(custom_tour_snapshot)
			_queue_results_layout_refresh()
			return
	var event_id := StringName(_last_result.get(&"event_id", _activity))
	var challenge_id := StringName(_last_result.get(&"challenge_id", &""))
	var board_eligible := RaceServices.is_leaderboard_result_eligible(_last_result)
	var event_record: Dictionary = Profile.get_event_record(event_id, challenge_id) if Profile.has_method(&"get_event_record") else {}
	var event_best_usec := -1 if not challenge_id.is_empty() else int(event_record.get(&"best_time_usec", -1))
	var board_text := "LOCAL BOARD  //  RESULT PENDING" if board_eligible else "LOCAL BOARD  //  NOT ELIGIBLE"
	if board_eligible and not _last_leaderboard_result.is_empty():
		var entry_value: Variant = _last_leaderboard_result.get("entry", {})
		var entry: Dictionary = (entry_value as Dictionary).duplicate(true) if entry_value is Dictionary else {}
		var rank := int(_last_leaderboard_result.get("rank", entry.get("rank", 0)))
		var effective_time := _result_entry_time_usec(entry)
		if effective_time >= 0:
			event_best_usec = effective_time
		var rank_text := "P%d" % rank if rank > 0 else "LOCAL PB"
		var pb_status := "NEW PERSONAL BEST" if bool(_last_leaderboard_result.get("personal_best", false)) else "PERSONAL BEST HELD"
		board_text = "LOCAL BOARD  //  %s  //  %s  %s" % [rank_text, pb_status, _format_usec(event_best_usec)]
	elif board_eligible and event_best_usec >= 0:
		board_text += "  //  EVENT PB %s" % _format_usec(event_best_usec)
	var tour_text := _championship_results_text(_last_result)
	var rival_text := _result_rival_text(_last_result)
	var replay_text := "REPLAY READY  //  %s WATCH" % _active_action_label(InputRouter.TOGGLE_REPLAY) if _replay_available else "REPLAY UNAVAILABLE"
	_results_competition.text = "%s\n%s\n%s  //  %s" % [board_text, tour_text, rival_text, replay_text]
	_queue_results_layout_refresh()


func _refresh_results_footer(next_event_name: String) -> void:
	if _results_footer == null or not _last_academy_evaluation.is_empty():
		return
	if not _last_hotseat_result.is_empty():
		var hotseat_snapshot := _last_hotseat_result.get("snapshot", {}) as Dictionary
		if str(hotseat_snapshot.get(&"challenge_id", "")) == str(_last_result.get(&"challenge_id", "")):
			if bool(hotseat_snapshot.get(&"active", false)):
				var participant := hotseat_snapshot.get(&"current_participant", {}) as Dictionary
				var rider_name := str(participant.get("display_name", "NEXT RIDER")).to_upper()
				var handoff_line := "PASS CONTROLLER TO %s  //  ATTEMPT %d / %d" % [
					rider_name,
					int(hotseat_snapshot.get(&"current_attempt", 1)),
					int(hotseat_snapshot.get(&"attempts_per_participant", 1)),
				]
				_results_footer.text = (
					"%s\nUSE THE GARAGE BUTTON BELOW" % handoff_line
					if InputRouter.input_mode == InputRouter.INPUT_MODE_TOUCH
					else "%s\n%s  GARAGE  //  THEN CONFIRM TO RIDE" % [
						handoff_line, _active_action_label(InputRouter.OPEN_GARAGE),
					]
				)
			else:
				_results_footer.text = (
					"LOCAL DUEL COMPLETE\nUSE THE RESULTS BUTTONS BELOW"
					if InputRouter.input_mode == InputRouter.INPUT_MODE_TOUCH
					else "LOCAL DUEL COMPLETE     //     %s  GARAGE"
					% _active_action_label(InputRouter.OPEN_GARAGE)
				)
			_queue_results_layout_refresh()
			return
	if not _last_custom_tour_result.is_empty():
		var custom_tour_snapshot := _last_custom_tour_result.get("snapshot", {}) as Dictionary
		if StringName(custom_tour_snapshot.get(&"last_result_event_id", &"")) == StringName(_last_result.get(&"event_id", &"")):
			if bool(custom_tour_snapshot.get(&"active", false)):
				_results_footer.text = (
					"CUSTOM TOUR ROUND COMPLETE  //  NEXT %s\nUSE THE GARAGE BUTTON BELOW"
					% str(custom_tour_snapshot.get(&"next_event_name", "ROUND")).to_upper()
					if InputRouter.input_mode == InputRouter.INPUT_MODE_TOUCH
					else "CUSTOM TOUR ROUND COMPLETE  //  NEXT %s\n%s  GARAGE  //  THEN CONTINUE TOUR"
					% [
						str(custom_tour_snapshot.get(&"next_event_name", "ROUND")).to_upper(),
						_active_action_label(InputRouter.OPEN_GARAGE),
					]
				)
			else:
				_results_footer.text = (
					"CUSTOM TOUR COMPLETE\nUSE THE RESULTS BUTTONS BELOW"
					if InputRouter.input_mode == InputRouter.INPUT_MODE_TOUCH
					else "CUSTOM TOUR COMPLETE     //     %s  GARAGE"
					% _active_action_label(InputRouter.OPEN_GARAGE)
				)
			_queue_results_layout_refresh()
			return
	var next_text := "NEXT  %s" % next_event_name.to_upper() if not next_event_name.is_empty() else "NEXT  CHASE A CLEANER RESULT"
	if InputRouter.input_mode == InputRouter.INPUT_MODE_TOUCH:
		_results_footer.text = "%s\n%s\nUSE THE RESULTS BUTTONS BELOW" % [
			next_text,
			_results_navigation_prompt(),
		]
		_queue_results_layout_refresh()
		return
	var replay_action := "     %s  WATCH REPLAY" % _active_action_label(InputRouter.TOGGLE_REPLAY) if _replay_available else ""
	_results_footer.text = "%s\n%s\n%s  REMATCH LAST PLAN%s     %s  GARAGE" % [
		next_text,
		_results_navigation_prompt(),
		_active_action_label(InputRouter.RESTART_RUN),
		replay_action,
		_active_action_label(InputRouter.OPEN_GARAGE),
	]
	_queue_results_layout_refresh()


func _academy_results_footer_text(
	lesson_id: StringName,
	next_lesson_id: StringName,
	next_lesson_name: String,
	passed: bool
) -> String:
	if InputRouter.input_mode == InputRouter.INPUT_MODE_TOUCH:
		return "ACADEMY NEXT  %s\nUSE THE RESULTS BUTTONS BELOW" % next_lesson_name
	var action_text := "RETRY LESSON"
	if passed and next_lesson_id != lesson_id:
		action_text = "NEXT LESSON"
	elif passed:
		action_text = "REPLAY LESSON"
	return "ACADEMY NEXT  %s     //     %s  %s     %s  GARAGE" % [
		next_lesson_name,
		_active_action_label(InputRouter.RESTART_RUN),
		action_text,
		_active_action_label(InputRouter.OPEN_GARAGE),
	]


func _results_navigation_prompt() -> String:
	var mode := InputRouter.input_mode
	if mode == InputRouter.INPUT_MODE_TOUCH:
		return "SWIPE CLASSIFICATION TO BROWSE"
	var prompt := "%s ROWS     %s PAGE" % [
		InputRouter.get_action_pair_label(InputRouter.EVENT_PREVIOUS, InputRouter.EVENT_NEXT, mode),
		InputRouter.get_action_pair_label(InputRouter.PAGE_PREVIOUS, InputRouter.PAGE_NEXT, mode),
	]
	var first_label := InputRouter.get_action_label(InputRouter.RESULTS_FIRST, mode, 1)
	var last_label := InputRouter.get_action_label(InputRouter.RESULTS_LAST, mode, 1)
	if first_label != "UNBOUND" or last_label != "UNBOUND":
		prompt += "     %s / %s FIRST / LAST" % [first_label, last_label]
	return prompt


func _championship_results_text(result: Dictionary) -> String:
	var service: Variant = Profile.get_championship_service() if Profile.has_method(&"get_championship_service") else null
	if service == null:
		return "DIRT TOUR  //  STANDINGS UNAVAILABLE"
	var standings: Array[Dictionary] = service.get_standings()
	var player_index := -1
	for index: int in standings.size():
		if StringName(standings[index].get(&"rider_id", &"")) == &"PLAYER":
			player_index = index
			break
	var table_text := "UNRANKED"
	if player_index >= 0:
		var player := standings[player_index]
		var player_points := int(player.get(&"points", 0))
		table_text = "P%d  %dPTS" % [int(player.get(&"championship_position", player_index + 1)), player_points]
		if player_index > 0:
			var target := standings[player_index - 1]
			table_text += "  //  %dPTS TO %s" % [
				maxi(int(target.get(&"points", 0)) - player_points, 0),
				str(target.get(&"display_name", target.get(&"rider_id", "LEADER"))).to_upper(),
			]
		elif standings.size() > 1:
			var chaser := standings[1]
			table_text += "  //  LEADS %s BY %dPTS" % [
				str(chaser.get(&"display_name", chaser.get(&"rider_id", "P2"))).to_upper(),
				maxi(player_points - int(chaser.get(&"points", 0)), 0),
			]
	var next_round: Dictionary = service.get_next_round()
	var next_text := "SEASON COMPLETE" if next_round.is_empty() else "NEXT R%d  %s" % [
		int(next_round.get(&"round_number", service.completed_round_count() + 1)),
		str(next_round.get(&"display_name", "TOUR ROUND")).to_upper(),
	]
	var round_prefix := ""
	if not StringName(result.get(&"round_id", &"")).is_empty():
		round_prefix = "ROUND CLASSIFIED  +%dPTS  //  " % int(result.get(&"championship_points", 0))
	return "DIRT TOUR S%02d  //  %s%s  //  %s" % [int(service.season_number), round_prefix, table_text, next_text]


func _result_rival_text(result: Dictionary) -> String:
	var classification_value: Variant = result.get(&"classification", _classification)
	var classification: Array[Dictionary] = []
	if classification_value is Array:
		for raw_racer: Variant in classification_value:
			if raw_racer is Dictionary:
				classification.append((raw_racer as Dictionary).duplicate(true))
	var player_index := -1
	var rook_index := -1
	for index: int in classification.size():
		var rider_id := StringName(classification[index].get(&"rider_id", &""))
		if _is_player_result(classification[index]):
			player_index = index
		elif rider_id == &"ROOK":
			rook_index = index
	if player_index < 0:
		return "RACE RIVAL  //  CLASSIFICATION PENDING"
	var rival_index := rook_index if StringName(result.get(&"event_id", &"")) == &"MESA_RIVAL" else player_index - 1 if player_index > 0 else 1 if classification.size() > 1 else -1
	if rival_index < 0 or rival_index >= classification.size():
		return "RACE RIVAL  //  NO COMPARABLE RIDER"
	var player := classification[player_index]
	var rival := classification[rival_index]
	var rival_id := StringName(rival.get(&"rider_id", &""))
	var profile := RiderRoster.get_rider(rival_id)
	var rival_name := str(rival.get(&"display_name", profile.get(&"name", rival_id))).to_upper()
	var player_time := _classification_time_usec(player)
	var rival_time := _classification_time_usec(rival)
	var comparison := "P%d VS P%d" % [int(player.get(&"position", player_index + 1)), int(rival.get(&"position", rival_index + 1))]
	if player_time >= 0 and rival_time >= 0:
		var delta_usec := player_time - rival_time
		comparison = "BEAT BY %.2fs" % (absf(float(delta_usec)) / 1_000_000.0) if delta_usec <= 0 else "FIND %.2fs" % (float(delta_usec) / 1_000_000.0)
	return "RACE RIVAL  //  %s  //  %s" % [rival_name, comparison]


func _result_entry_time_usec(entry: Dictionary) -> int:
	var time_usec := int(entry.get("time_usec", -1))
	if time_usec < 0:
		return -1
	return time_usec + maxi(int(entry.get("penalty_usec", 0)), 0)


func _classification_time_usec(racer: Dictionary) -> int:
	var effective_usec := int(racer.get(&"effective_time_usec", -1))
	if effective_usec >= 0:
		return effective_usec
	var finish_usec := int(racer.get(&"finish_usec", -1))
	return finish_usec + maxi(int(racer.get(&"penalty_usec", 0)), 0) if finish_usec >= 0 else -1


func _find_player_position() -> int:
	for index: int in _classification.size():
		if _is_player_result(_classification[index]):
			return int(_classification[index].get(&"position", index + 1))
	return 1


func _is_player_result(racer: Dictionary) -> bool:
	return bool(racer.get(&"is_player", false)) or StringName(racer.get(&"rider_id", &"")) == &"PLAYER"


func _format_gap_usec(time_usec: int) -> String:
	var total_msec := maxi(time_usec / 1000, 0)
	return "%d:%02d.%03d" % [total_msec / 60000, (total_msec / 1000) % 60, total_msec % 1000]


func _phase_text(phase: StringName) -> String:
	match phase:
		&"WAITING": return "READY"
		&"STAGING": return "STAGING"
		&"COUNTDOWN": return "START SEQUENCE"
		&"PRACTICE": return "PRACTICE LIVE"
		&"QUALIFYING": return "QUALIFYING LIVE"
		&"RACING": return "RACE LIVE"
		&"FINISHED", &"FINISHING": return "FINISHING FIELD"
		&"RESULTS": return "OFFICIAL RESULTS"
		_: return String(phase).replace("_", " ")


func _phase_color(phase: StringName) -> Color:
	return CYAN if phase in [&"PRACTICE", &"QUALIFYING", &"RACING", &"RESULTS"] else AMBER if phase in [&"STAGING", &"COUNTDOWN"] else CREAM


func _set_flag(flag: StringName) -> void:
	match flag:
		&"YELLOW":
			_flag_label.text = "YELLOW FLAG"
			_flag_label.modulate = Color("ffd84a")
		&"WHITE":
			_flag_label.text = "WHITE FLAG  //  FINAL LAP"
			_flag_label.modulate = Color.WHITE
		&"CHECKERED":
			_flag_label.text = "CHECKERED FLAG"
			_flag_label.modulate = CREAM
		&"RED", &"INVALID":
			_flag_label.text = "RUN INVALID"
			_flag_label.modulate = WARNING
		_:
			_flag_label.text = "GREEN FLAG"
			_flag_label.modulate = CYAN
	_refresh_accessible_flag_color()


func _connect_source_signal(signal_name: StringName, callback: Callable) -> void:
	if _race_source.has_signal(signal_name) and not _race_source.is_connected(signal_name, callback):
		_race_source.connect(signal_name, callback)


func _unbind_race_source() -> void:
	if _race_source == null or not is_instance_valid(_race_source):
		_race_source = null
		return
	var bindings: Array = [
		[&"session_updated", Callable(self, &"_on_session_snapshot_received")],
		[&"classification_updated", Callable(self, &"_on_classification_received")],
		[&"integrity_updated", Callable(self, &"_on_integrity_received")],
		[&"results_ready", Callable(self, &"_on_results_received")],
	]
	for binding: Array in bindings:
		if _race_source.has_signal(binding[0]) and _race_source.is_connected(binding[0], binding[1]):
			_race_source.disconnect(binding[0], binding[1])
	_race_source = null


func _on_session_snapshot_received(snapshot: Dictionary) -> void:
	update_session_snapshot(snapshot)


func _on_classification_received(classification: Array) -> void:
	update_classification(classification)


func _on_integrity_received(snapshot: Dictionary) -> void:
	update_integrity(snapshot)


func _on_results_received(result: Dictionary) -> void:
	show_results(result)


func _on_countdown_changed(value: int) -> void:
	show_control_hints(CONTROL_HINT_CONTEXT_SECONDS)
	_countdown_label.text = str(value) if value > 0 else "GO!"
	_countdown_label.modulate = Color.WHITE
	_go_time = 0.8 if value == 0 else 0.0


func _on_race_started() -> void:
	_completion_message_prefix = ""
	_last_result.clear()
	if _results_podium != null:
		_results_podium.call(&"clear")
	if _results_recap != null:
		_results_recap.text = ""
	if _results_debrief != null:
		_results_debrief.text = ""
		_results_debrief.visible = false
	_last_career_payoff.clear()
	_last_leaderboard_result.clear()
	_last_hotseat_result.clear()
	_last_custom_tour_result.clear()
	_replay_summary.clear()
	_replay_available = false
	_replay_hid_results = false
	show_control_hints(CONTROL_HINT_RACE_SECONDS)
	_phase_label.text = "RACE LIVE"
	_phase_label.modulate = CYAN
	_set_flag(&"GREEN")
	if _activity == &"ACADEMY" and not _academy_lesson.is_empty():
		_message_label.text = "ACADEMY  //  %s  //  COMPLETE BOTH OBJECTIVES" % str(
			_academy_lesson.get(&"display_name", "RIDE LESSON")
		).to_upper()
	else:
		_message_label.text = "HIT EVERY GATE  •  FIND THE FAST LINE"
	_message_label.modulate = CREAM
	_message_time = 2.6


func _on_checkpoint_passed(index: int, total: int, split_usec: int) -> void:
	if _activity == &"ACADEMY":
		_academy_live_metrics[&"gates_completed"] = float(_academy_live_metrics.get(&"gates_completed", 0.0)) + 1.0
		if StringName(_integrity_snapshot.get(&"warning", &"")) in [&"", &"NONE", &"CLEAR"]:
			_academy_live_metrics[&"clean_corners"] = float(_academy_live_metrics.get(&"clean_corners", 0.0)) + 1.0
		_refresh_academy_panel()
	if _rival_target_usec > 0 and total > 0:
		var progress_ratios := CourseCatalog.get_checkpoint_progress_ratios(_track_id, _authoritative_route)
		var progress := progress_ratios[index] if index < progress_ratios.size() else float(index + 1) / float(total)
		var expected_split := int(float(_rival_target_usec) * progress)
		var delta_usec := split_usec - expected_split
		var comparison := "AHEAD OF ROOK" if delta_usec <= 0 else "BEHIND ROOK"
		var momentum := ""
		if _has_rival_split:
			var gained_usec := _last_rival_delta_usec - delta_usec
			if absi(gained_usec) >= 150_000:
				momentum = "  //  %s %.2fs" % ["GAINED" if gained_usec > 0 else "LOST", absf(float(gained_usec) / 1_000_000.0)]
		_last_rival_delta_usec = delta_usec
		_has_rival_split = true
		_message_label.text = "GATE %02d / %02d  //  %.2fs %s%s" % [index + 1, total, absf(float(delta_usec) / 1_000_000.0), comparison, momentum]
		_message_label.modulate = CYAN if delta_usec <= 0 else Color("ff806b")
	else:
		_message_label.text = "GATE %02d / %02d  —  CLEAN" % [index + 1, total]
		_message_label.modulate = CREAM
	_message_time = 1.2


func _on_race_finished(time_usec: int, medal: StringName, is_new_best: bool) -> void:
	dismiss_control_hints()
	_phase_label.text = "FINISHING FIELD"
	_phase_label.modulate = CREAM
	_set_flag(&"CHECKERED")
	_line_label.text = ""
	_line_score_label.text = ""
	_countdown_label.text = str(medal)
	_countdown_label.add_theme_color_override(&"font_color", AMBER if medal == &"GOLD" else CREAM)
	var record_text := "  •  NEW PERSONAL BEST" if is_new_best else ""
	var rival_text := ""
	if _rival_target_usec > 0:
		var rival_delta := time_usec - _rival_target_usec
		rival_text = "  •  ROOK BEATEN" if rival_delta <= 0 else "  •  %.2fs BEHIND ROOK" % (float(rival_delta) / 1_000_000.0)
	var rook_callout := "ROOK: CLEAN. DO IT AGAIN." if _rival_target_usec > 0 and time_usec <= _rival_target_usec else "ROOK: YOU LEFT TIME IN THE CORNERS."
	var next_goal := _race_next_goal(time_usec)
	_set_completion_message("%s%s%s\n%s\n%s" % [
		_format_usec(time_usec),
		record_text,
		rival_text,
		rook_callout,
		next_goal,
	])
	_message_label.modulate = CYAN if _rival_target_usec > 0 and time_usec <= _rival_target_usec else CREAM
	_message_time = 9999.0


func _on_race_reset() -> void:
	_flow_text_key.clear()
	_gate_text_key.clear()
	_go_time = 0.0
	_countdown_label.text = ""
	# RaceController emits race_reset before RaceServices announces replay
	# teardown. Clear restoration ownership and result identity first so the later
	# `replay_state_changed(false)` cannot resurrect the old classification card.
	_replay_hid_results = false
	_completion_message_prefix = ""
	_last_result.clear()
	if _results_podium != null:
		_results_podium.call(&"clear")
	if _results_recap != null:
		_results_recap.text = ""
	if _results_debrief != null:
		_results_debrief.text = ""
		_results_debrief.visible = false
	_last_leaderboard_result.clear()
	_last_hotseat_result.clear()
	_last_custom_tour_result.clear()
	_replay_summary.clear()
	_replay_available = false
	_clear_flow_denied_feedback()
	update_landing_projection({
		&"state": &"IDLE",
		&"visible": false,
		&"confidence_percent": 0,
		&"text": "",
	})
	show_control_hints(CONTROL_HINT_STAGE_SECONDS)
	hide_results()
	_gate_launch_feedback_time = 0.0
	_last_gate_launch_result_attempt = -1
	if _gate_launch_label != null:
		_gate_launch_label.text = ""
		_gate_launch_label.visible = false
	_countdown_label.add_theme_color_override(&"font_color", AMBER)
	_message_label.text = ""
	_message_label.modulate = CREAM
	_message_time = 0.0
	_compass_label.visible = false
	_breakdown_label.text = ""
	_has_rival_split = false
	_last_rival_delta_usec = 0
	_session_snapshot.clear()
	_integrity_snapshot.clear()
	_classification.clear()
	_holeshot_rider_id = &""
	_last_academy_evaluation.clear()
	_last_integrity_warning = ""
	_course_map.call(&"clear_racers")
	_refresh_live_standings()
	_phase_label.text = "STAGING"
	_phase_label.modulate = AMBER
	_lap_label.text = "LAP 1 / 1"
	_integrity_label.text = ""
	_integrity_label.visible = false
	_set_flag(&"GREEN")
	_field_label.text = "FIELD 12  //  GRID SET"
	_field_label.modulate = CREAM


func _on_game_paused(paused: bool) -> void:
	_paused_label.visible = paused
	_control_hint_pinned = paused
	if paused:
		show_control_hints(0.0)
	else:
		show_control_hints(1.25)


func _on_input_mode_changed(mode: StringName) -> void:
	_refresh_binding_prompts(mode)
	_queue_results_layout_refresh()
	if _results_panel != null and _results_panel.visible:
		_queue_results_selection_visibility()
	show_control_hints(CONTROL_HINT_CONTEXT_SECONDS)


func _on_bindings_changed(_actions: Array[StringName]) -> void:
	_refresh_binding_prompts(InputRouter.input_mode)


func _refresh_binding_prompts(mode: StringName) -> void:
	var preload_prompt := (
		"%s TAP PRELOAD" % InputRouter.get_action_label(InputRouter.PRELOAD, mode, 2)
		if InputRouter.preload_behavior == &"TOGGLE"
		else "%s PRELOAD" % InputRouter.get_action_label(InputRouter.PRELOAD, mode, 2)
	)
	if mode == InputRouter.INPUT_MODE_GAMEPAD:
		_controls_label.text = "%s THROTTLE   %s BRAKE   %s STEER   %s LEAN\n%s   %s CONTEXT FLOW   %s CLUTCH / DAB / PUMP   %s RESET   %s GARAGE" % [
			InputRouter.get_action_label(InputRouter.THROTTLE, mode, 2),
			InputRouter.get_action_label(InputRouter.BRAKE, mode, 2),
			InputRouter.get_action_pair_label(InputRouter.STEER_LEFT, InputRouter.STEER_RIGHT, mode, 2),
			InputRouter.get_action_pair_label(InputRouter.LEAN_FORWARD, InputRouter.LEAN_BACK, mode, 2),
			preload_prompt,
			InputRouter.get_action_label(InputRouter.FLOW_BOOST, mode, 2),
			InputRouter.get_action_label(InputRouter.RACECRAFT, mode, 2),
			InputRouter.get_action_label(InputRouter.RESET_BIKE, mode, 2),
			InputRouter.get_action_label(InputRouter.OPEN_GARAGE, mode, 2),
		]
		_controls_label.add_theme_font_size_override(&"font_size", 14)
		_anchor_rect(_controls_panel, Vector2(0.0, 1.0), Rect2(28.0, -104.0, 620.0, 70.0))
		_anchor_rect(_controls_label, Vector2(0.0, 1.0), Rect2(42.0, -98.0, 592.0, 56.0))
	elif mode == InputRouter.INPUT_MODE_TOUCH:
		_controls_label.text = (
			"LEFT PAD  STEER + LEAN   //   HOLD THROTTLE + BRAKE\nTAP PRELOAD TO LOAD  //  TAP AGAIN TO HOP  //  FLOW + TECH ARE CONTEXTUAL"
			if InputRouter.preload_behavior == &"TOGGLE"
			else "LEFT PAD  STEER + LEAN   //   HOLD THROTTLE + BRAKE\nHOLD + RELEASE PRELOAD TO HOP   //   FLOW + TECH ARE CONTEXTUAL"
		)
		_controls_label.add_theme_font_size_override(&"font_size", 22)
		# The center lane below the top band avoids contract, flag, integrity,
		# standings, minimap, and both hand zones while the learned hint fades.
		_anchor_rect(_controls_panel, Vector2(0.5, 0.0), Rect2(-390.0, 196.0, 780.0, 78.0))
		_anchor_rect(_controls_label, Vector2(0.5, 0.0), Rect2(-372.0, 202.0, 744.0, 66.0))
	else:
		_controls_label.text = "%s THROTTLE   %s BRAKE   %s STEER   %s LEAN\n%s   %s CONTEXT FLOW   %s CLUTCH / DAB / PUMP   %s RESET   %s GARAGE" % [
			InputRouter.get_action_label(InputRouter.THROTTLE, mode, 2),
			InputRouter.get_action_label(InputRouter.BRAKE, mode, 2),
			InputRouter.get_action_pair_label(InputRouter.STEER_LEFT, InputRouter.STEER_RIGHT, mode, 2),
			InputRouter.get_action_pair_label(InputRouter.LEAN_FORWARD, InputRouter.LEAN_BACK, mode, 2),
			preload_prompt,
			InputRouter.get_action_label(InputRouter.FLOW_BOOST, mode, 2),
			InputRouter.get_action_label(InputRouter.RACECRAFT, mode, 2),
			InputRouter.get_action_label(InputRouter.RESET_BIKE, mode, 2),
			InputRouter.get_action_label(InputRouter.OPEN_GARAGE, mode, 2),
		]
		_controls_label.add_theme_font_size_override(&"font_size", 14)
		_anchor_rect(_controls_panel, Vector2(0.0, 1.0), Rect2(28.0, -104.0, 620.0, 70.0))
		_anchor_rect(_controls_label, Vector2(0.0, 1.0), Rect2(42.0, -98.0, 592.0, 56.0))
	if StringName(_transmission_snapshot.get(&"mode", &"AUTOMATIC")) == &"MANUAL":
		if mode == InputRouter.INPUT_MODE_TOUCH:
			_controls_label.text += "\nSHIFT DOWN / UP BUTTONS CONTROL THE MANUAL GEARBOX"
			_controls_label.add_theme_font_size_override(&"font_size", 18)
			_anchor_rect(_controls_panel, Vector2(0.5, 0.0), Rect2(-390.0, 196.0, 780.0, 104.0))
			_anchor_rect(_controls_label, Vector2(0.5, 0.0), Rect2(-372.0, 202.0, 744.0, 92.0))
		else:
			_controls_label.text += "\n%s SHIFT DOWN   %s SHIFT UP" % [
				InputRouter.get_action_label(InputRouter.SHIFT_DOWN, mode, 2),
				InputRouter.get_action_label(InputRouter.SHIFT_UP, mode, 2),
			]
			_anchor_rect(_controls_panel, Vector2(0.0, 1.0), Rect2(28.0, -124.0, 620.0, 90.0))
			_anchor_rect(_controls_label, Vector2(0.0, 1.0), Rect2(42.0, -118.0, 592.0, 78.0))
	_paused_label.text = "PAUSED\n%s  RESUME\n%s  SETTINGS" % [
		_active_action_label(InputRouter.PAUSE),
		_active_action_label(InputRouter.OPEN_SETTINGS),
	]
	if _racecraft_snapshot.is_empty():
		if _activity == &"ACADEMY":
			_racecraft_label.text = ""
		else:
			var flow_binding := "FLOW" if mode == InputRouter.INPUT_MODE_TOUCH else InputRouter.get_action_label(InputRouter.FLOW_BOOST, mode, 2)
			_racecraft_label.text = "RACECRAFT  //  %s: SURGE  35 FLOW" % flow_binding
	else:
		update_racecraft_state(_racecraft_snapshot)
	_refresh_visible_result_prompts()
	_refresh_completion_message()
	_refresh_academy_panel()


func _refresh_visible_result_prompts() -> void:
	if _last_result.is_empty():
		return
	_refresh_results_competition()
	if _last_academy_evaluation.is_empty():
		_refresh_results_footer(str(_last_result.get(&"next_event_name", "")).strip_edges())
		return
	var lesson_id := StringName(_last_academy_evaluation.get(&"lesson_id", &""))
	var next_lesson_id := StringName(_last_result.get(&"academy_next_lesson_id", lesson_id))
	var next_lesson_name := str(_last_result.get(&"academy_next_lesson_name", "ACADEMY LESSON")).to_upper()
	var passed := bool(_last_academy_evaluation.get(&"passed", false))
	_results_footer.text = _academy_results_footer_text(
		lesson_id, next_lesson_id, next_lesson_name, passed
	)
	_queue_results_layout_refresh()


func _active_action_label(action: StringName) -> String:
	return InputRouter.get_action_label(action, InputRouter.input_mode, 2)


func _set_completion_message(prefix: String) -> void:
	_completion_message_prefix = prefix
	_refresh_completion_message()


func _refresh_completion_message() -> void:
	if _completion_message_prefix.is_empty():
		return
	_message_label.text = "%s\n%s RUN AGAIN   //   %s GARAGE" % [
		_completion_message_prefix,
		_active_action_label(InputRouter.RESTART_RUN),
		_active_action_label(InputRouter.OPEN_GARAGE),
	]


func _on_activity_started(activity: StringName) -> void:
	_completion_message_prefix = ""
	_activity = activity
	match activity:
		&"ACADEMY":
			dismiss_control_hints(true)
			_message_label.text = "ACADEMY OBJECTIVES ARE LIVE  //  PASS BOTH TO ADVANCE"
			_message_time = 2.8
			_message_label.modulate = Color("7bd66f")
		&"FREESTYLE":
			show_control_hints(CONTROL_HINT_RACE_SECONDS)
			_last_freestyle_trick.clear()
			_message_label.text = (
				"HOLD %s IN AIR + STEER / LEAN FOR TRICKS\n"
				+ "RELEASE TO THE BIKE BEFORE LANDING"
			) % _active_action_label(InputRouter.RACECRAFT)
			_message_time = 4.2
			_message_label.modulate = CREAM
		&"DISCOVERY":
			show_control_hints(CONTROL_HINT_RACE_SECONDS)
			_message_label.text = "FOLLOW THE COMPASS  •  FIND ALL SIX CACHES"
			_message_time = 2.8
			_message_label.modulate = CREAM


func _on_activity_prepared(activity: StringName) -> void:
	_activity = activity
	_best_label.visible = not _compact_hud or activity in [&"FREESTYLE", &"DISCOVERY"]
	_clear_flow_denied_feedback()
	if activity == &"ACADEMY":
		configure_academy_lesson(RaceEventCatalog.get_active_academy_lesson())
	else:
		_academy_lesson.clear()
		_academy_presentation.clear()
		_academy_live_metrics.clear()
		_academy_transmission_snapshot.clear()
		_apply_activity_presentation_scope()
		_refresh_academy_panel()
	if activity == &"ACADEMY":
		dismiss_control_hints(true)
	else:
		show_control_hints(CONTROL_HINT_STAGE_SECONDS)
	_rival_target_usec = 285_000_000 if activity == &"PINE_ENDURO" else 190_000_000 if activity == &"CIRCUIT" else -1
	_countdown_label.text = ""
	_countdown_label.add_theme_color_override(&"font_color", AMBER)
	var is_race_activity := activity not in [&"FREESTYLE", &"DISCOVERY"]
	_standings_panel.visible = is_race_activity and activity != &"ACADEMY"
	_phase_label.visible = is_race_activity and not _compact_hud
	_lap_label.visible = is_race_activity and not _compact_hud
	_flag_label.visible = is_race_activity and not _compact_hud
	_integrity_label.visible = false
	match activity:
		&"ACADEMY":
			_title_label.text = "RIDING DIRTY  //  RIDING ACADEMY"
			_compass_label.visible = false
			_course_map.visible = true
			_field_label.visible = false
		&"PINE_ENDURO":
			_title_label.text = "RIDING DIRTY  //  PINE RIDGE ENDURO"
			_compass_label.visible = false
			_course_map.visible = true
			_field_label.visible = true
		&"FREESTYLE":
			_title_label.text = "RIDING DIRTY  //  QUARRY FREESTYLE"
			_compass_label.visible = false
			_course_map.visible = false
			_field_label.visible = false
		&"DISCOVERY":
			_title_label.text = "RIDING DIRTY  //  SALVAGE HUNT"
			_compass_label.visible = true
			_course_map.visible = false
			_field_label.visible = false
		_:
			_title_label.text = "RIDING DIRTY  //  RED MESA QUARRY TRAIL  //  %s" % _build_id().to_upper()
			_compass_label.visible = false
			_course_map.visible = true
			_field_label.visible = true


func _on_freestyle_score_changed(_score: int, combo: int, last_points: int) -> void:
	if _activity != &"FREESTYLE" or last_points <= 0:
		return
	_message_label.text = "+%d  •  COMBO x%d" % [last_points, combo]
	_message_time = 1.25


func _on_freestyle_trick_scored(result: Dictionary) -> void:
	if _activity != &"FREESTYLE" or result.is_empty():
		return
	_last_freestyle_trick = result.duplicate(true)
	var breakdown := "BASE %d + AIR %d + ROT %d + LAND %d" % [
		int(result.get(&"base_points", 0)),
		int(result.get(&"airtime_points", 0)),
		int(result.get(&"rotation_points", 0)),
		int(result.get(&"landing_points", 0)),
	]
	_message_label.text = "%s  //  %s  //  +%d\n%s\nVAR %.2fx  //  REPEAT %.2fx  //  COMBO %dx" % [
		str(result.get(&"trick_name", "STRAIGHT AIR")),
		str(result.get(&"landing_label", "ROUGH")),
		int(result.get(&"awarded_points", 0)),
		breakdown,
		float(result.get(&"variety_multiplier", 1.0)),
		float(result.get(&"repetition_multiplier", 1.0)),
		int(result.get(&"combo", 1)),
	]
	_message_label.modulate = CYAN if bool(result.get(&"clean", false)) else WARNING
	_message_time = 2.25


func _on_discovery_progress_changed(current: int, total: int) -> void:
	if _activity != &"DISCOVERY" or current <= 0:
		return
	_message_label.text = "SALVAGE SECURED  %02d / %02d" % [current, total]
	_message_time = 1.4


func _on_activity_completed(summary: Dictionary) -> void:
	var activity := StringName(summary.get(&"activity_id", &""))
	if activity not in [&"FREESTYLE", &"DISCOVERY"]:
		return
	dismiss_control_hints()
	_line_label.text = ""
	_line_score_label.text = ""
	_compass_label.visible = false
	var accepted := bool(summary.get(&"accepted", false)) and bool(summary.get(&"durable", false))
	var duplicate := bool(summary.get(&"duplicate", false))
	if not accepted:
		_present_activity_settlement_rejection(summary, duplicate)
		return
	var result_value := int(summary.get(&"result_value", 0))
	var medal := StringName(summary.get(&"medal", &"FINISHER"))
	var is_new_best := bool(summary.get(&"is_new_best", false))
	_countdown_label.text = str(medal)
	_countdown_label.add_theme_color_override(&"font_color", AMBER if medal == &"GOLD" else CREAM)
	var result_text := "%06d POINTS" % result_value if activity == &"FREESTYLE" else _format_usec(result_value)
	var record_text := "  •  NEW PERSONAL BEST" if is_new_best else ""
	var next_goal := _freestyle_next_goal(result_value) if activity == &"FREESTYLE" else _discovery_next_goal(result_value)
	_set_completion_message("%s%s\n%s" % [
		result_text,
		record_text,
		next_goal,
	])
	_message_time = 9999.0


func _present_activity_settlement_rejection(summary: Dictionary, duplicate: bool) -> void:
	var activity := StringName(summary.get(&"activity_id", &""))
	var result_value := int(summary.get(&"result_value", 0))
	var result_text := "RUN COMPLETE"
	if activity == &"FREESTYLE":
		result_text = "%06d POINTS" % result_value
	elif result_value > 0:
		result_text = _format_usec(result_value)
	if duplicate:
		_countdown_label.text = "SETTLED"
		_countdown_label.add_theme_color_override(&"font_color", CYAN)
		_set_completion_message("%s\nRESULT ALREADY SETTLED  //  NO DUPLICATE PAYOUT" % result_text)
		_message_time = 9999.0
		return
	var reason := StringName(summary.get(&"reason", &"SETTLEMENT_REJECTED"))
	_countdown_label.text = "SAVE FAILED" if reason == &"SAVE_FAILED" else "NOT SETTLED"
	_countdown_label.add_theme_color_override(&"font_color", AMBER)
	var guidance := "START A FRESH ATTEMPT"
	if bool(summary.get(&"retryable", false)):
		guidance = "RUN AGAIN TO RETRY THE SAME SETTLEMENT"
	elif reason == &"STALE_OR_ABANDONED_RUN":
		guidance = "RUN EXPIRED  //  START A FRESH ATTEMPT"
	var reason_text := String(reason).replace("_", " ")
	_set_completion_message("%s\nPROGRESS NOT SAVED  //  %s\n%s" % [result_text, reason_text, guidance])
	_message_time = 9999.0


func _on_reward_granted(cash_reward: int, reputation_reward: int) -> void:
	_queue_reward("+$%d   +%d REP" % [cash_reward, reputation_reward], 3.0, CYAN)


func _on_achievement_unlocked(achievement_id: StringName) -> void:
	var definition := Profile.get_achievement_definition(achievement_id)
	var title := str(definition.get(&"title", String(achievement_id).replace("_", " "))).to_upper()
	var description := str(definition.get(&"description", "NEW RIDER MILESTONE"))
	_queue_reward("ACHIEVEMENT UNLOCKED  //  %s\n%s" % [title, description], 5.0, AMBER)


func _queue_reward(text: String, duration: float, color: Color) -> void:
	if text.strip_edges().is_empty():
		return
	_reward_queue.append({&"text": text, &"duration": maxf(duration, 0.1), &"color": color})
	if _reward_time <= 0.0:
		_present_next_reward()


func _present_next_reward() -> void:
	if _reward_label == null or _reward_queue.is_empty():
		return
	var notification: Dictionary = _reward_queue.pop_front() as Dictionary
	_reward_label.text = str(notification.get(&"text", ""))
	_reward_label.modulate = notification.get(&"color", CYAN) as Color
	_reward_time = maxf(float(notification.get(&"duration", 3.0)), 0.1)


func _format_usec(time_usec: int) -> String:
	var total_msec := maxi(time_usec / 1000, 0)
	var minutes := total_msec / 60000
	var seconds := (total_msec / 1000) % 60
	var milliseconds := total_msec % 1000
	return "%02d:%02d.%03d" % [minutes, seconds, milliseconds]


func _pulse_highlight() -> void:
	if _highlight_tween != null:
		_highlight_tween.kill()
		_highlight_tween = null
	if _reduced_flashes:
		_highlight_overlay.color = Color.TRANSPARENT
		return
	_highlight_overlay.color = Color(0.34, 0.84, 1.0, 0.12)
	_highlight_tween = create_tween()
	_highlight_tween.tween_property(_highlight_overlay, "color", Color.TRANSPARENT, 0.5).set_trans(Tween.TRANS_EXPO).set_ease(Tween.EASE_OUT)


func _pulse_warning() -> void:
	if _highlight_tween != null:
		_highlight_tween.kill()
		_highlight_tween = null
	if _reduced_flashes:
		_highlight_overlay.color = Color.TRANSPARENT
		return
	_highlight_overlay.color = Color(1.0, 0.2, 0.12, 0.08)
	_highlight_tween = create_tween()
	_highlight_tween.tween_property(_highlight_overlay, "color", Color.TRANSPARENT, 0.35).set_trans(Tween.TRANS_EXPO).set_ease(Tween.EASE_OUT)


func _race_next_goal(time_usec: int) -> String:
	var session_targets: Variant = _session_snapshot.get(&"medal_times_usec", {})
	var targets := (
		(session_targets as Dictionary)
		if session_targets is Dictionary and not (session_targets as Dictionary).is_empty()
		else CourseCatalog.get_medal_times_usec(_track_id)
	)
	return _race_goal_from_targets(time_usec, targets)


func _recommended_race_goal(result: Dictionary, time_usec: int) -> String:
	var next_event_id := StringName(result.get(&"next_event_id", result.get(&"event_id", &"")))
	var current_event_id := StringName(result.get(&"event_id", &""))
	var next_format := StringName(result.get(&"next_event_format", &""))
	var next_laps := maxi(int(result.get(&"next_event_laps", 1)), 1)
	if next_format == &"ELIMINATION":
		return "SURVIVE ALL %d ELIMINATION LAPS" % next_laps
	if next_format == &"ACADEMY":
		return "COMPLETE THE ACTIVE LESSON"
	var target_value: Variant = result.get(&"next_event_medal_times_usec", {})
	var targets := (target_value as Dictionary) if target_value is Dictionary else {}
	if not next_event_id.is_empty() and next_event_id != current_event_id:
		var bronze := int(targets.get(&"bronze", 0))
		return (
			"BRONZE TARGET  //  %s" % _format_usec(bronze)
			if bronze > 0
			else "SET A CLASSIFIED BASELINE"
		)
	if time_usec < 0:
		return "SET A CLASSIFIED BASELINE"
	return _race_goal_from_targets(time_usec, targets) if not targets.is_empty() else _race_next_goal(time_usec)


func _race_goal_from_targets(time_usec: int, targets: Dictionary) -> String:
	var bronze := int(targets.get(&"bronze", 0))
	var silver := int(targets.get(&"silver", 0))
	var gold := int(targets.get(&"gold", 0))
	if time_usec > bronze:
		return "NEXT TARGET  //  BRONZE  //  SHAVE %.2fs" % (float(time_usec - bronze) / 1_000_000.0)
	if time_usec > silver:
		return "NEXT TARGET  //  SILVER  //  SHAVE %.2fs" % (float(time_usec - silver) / 1_000_000.0)
	if time_usec > gold:
		return "NEXT TARGET  //  GOLD  //  SHAVE %.2fs" % (float(time_usec - gold) / 1_000_000.0)
	return "NEXT TARGET  //  LOWER THE PB WITH A CLEANER LINE"


func _freestyle_next_goal(score: int) -> String:
	if score < 3_500:
		return "NEXT TARGET  //  BRONZE  //  +%d POINTS" % (3_500 - score)
	if score < 7_000:
		return "NEXT TARGET  //  SILVER  //  +%d POINTS" % (7_000 - score)
	if score < 12_000:
		return "NEXT TARGET  //  GOLD  //  +%d POINTS" % (12_000 - score)
	return "NEXT TARGET  //  EXTEND THE CHAIN AND BEAT YOUR SCORE"


func _discovery_next_goal(time_usec: int) -> String:
	if time_usec > 120_000_000:
		return "NEXT TARGET  //  BRONZE  //  SHAVE %.2fs" % (float(time_usec - 120_000_000) / 1_000_000.0)
	if time_usec > 80_000_000:
		return "NEXT TARGET  //  SILVER  //  SHAVE %.2fs" % (float(time_usec - 80_000_000) / 1_000_000.0)
	if time_usec > 50_000_000:
		return "NEXT TARGET  //  GOLD  //  SHAVE %.2fs" % (float(time_usec - 50_000_000) / 1_000_000.0)
	return "NEXT TARGET  //  FIND A FASTER CACHE ROUTE"
