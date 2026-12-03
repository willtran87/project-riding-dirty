extends Node
class_name RaceServices
## Local-first competitive services, fixed-rate replay, settings/accessibility,
## photo mode, and spectator camera integration.

signal leaderboard_updated(result: Dictionary)
signal replay_available(summary: Dictionary)
signal replay_state_changed(active: bool)
signal photo_mode_changed(active: bool)
signal settings_changed(values: Dictionary)
signal settings_visibility_changed(open: bool)
signal spectator_changed(label: String)
signal camera_view_changed(mode: StringName, label: String)
signal hotseat_state_changed(snapshot: Dictionary)
signal custom_tour_state_changed(snapshot: Dictionary)

const BIKE_VISUAL_SCRIPT = preload("res://entities/bike/bike_visual.gd")
const AUDIO_CAPTION_FEED_SCRIPT = preload("res://features/accessibility/audio_caption_feed.gd")
const CRASH_SUPPORT_POLICY := preload("res://features/race/crash_support_policy.gd")
const SETTINGS_PAGE_IDS: Array[StringName] = [&"AUDIO", &"RIDE", &"ASSISTS", &"GRAPHICS", &"CAMERA", &"ACCESS", &"INPUT"]
const RIDING_ASSIST_CONFIG := preload("res://common/riding_assist_config.gd")
const VISUAL_QUALITY_PRESETS: Dictionary = {
	&"PERFORMANCE": {&"render_scale": 0.75, &"msaa_3d": Viewport.MSAA_DISABLED},
	&"BALANCED": {&"render_scale": 0.90, &"msaa_3d": Viewport.MSAA_2X},
	&"QUALITY": {&"render_scale": 1.00, &"msaa_3d": Viewport.MSAA_4X},
}
const WEB_VISUAL_QUALITY_OVERRIDES: Dictionary = {
	# WebGL pays a steep fill-rate and shadow-submission cost. UI stays native
	# resolution while only the 3D scene is scaled, preserving HUD readability.
	&"PERFORMANCE": {
		&"render_scale": 0.67, &"msaa_3d": Viewport.MSAA_DISABLED,
		&"shadow_distance": 0.0, &"particle_ratio": 0.35,
	},
	&"BALANCED": {
		&"render_scale": 0.80, &"msaa_3d": Viewport.MSAA_DISABLED,
		&"shadow_distance": 150.0, &"particle_ratio": 0.62,
	},
	&"QUALITY": {
		&"render_scale": 0.90, &"msaa_3d": Viewport.MSAA_2X,
		&"shadow_distance": 220.0, &"particle_ratio": 0.84,
	},
}
const QUALITY_BASE_SHADOW_ENABLED_META: StringName = &"rd_quality_base_shadow_enabled"
const QUALITY_BASE_SHADOW_DISTANCE_META: StringName = &"rd_quality_base_shadow_distance"
const QUALITY_BASE_SHADOW_MODE_META: StringName = &"rd_quality_base_shadow_mode"
const REDUCED_PARTICLE_RATIO: float = 0.25
const RENDER_SCALE_OVERRIDES: Dictionary = {
	&"67%": 0.67, &"80%": 0.80, &"90%": 0.90, &"100%": 1.0,
}
const PARTICLE_DENSITY_OVERRIDES: Dictionary = {
	&"LOW": 0.25, &"MEDIUM": 0.55, &"FULL": 1.0,
}
const WEATHER_EFFECT_OVERRIDES: Dictionary = {
	&"MINIMAL": 0.10, &"REDUCED": 0.25, &"FULL": 1.0,
}
const SHORT_SHADOW_DISTANCE: float = 90.0
const HOTSEAT_STATE_PATH: String = "user://competitive/local_duel.cfg"
const HOTSEAT_STATE_SECTION: StringName = &"local_duel"
const CUSTOM_TOUR_STATE_SCRIPT := preload("res://features/competitive/custom_tour_state.gd")
const CUSTOM_TOUR_STATE_PATH: String = "user://competitive/custom_tour.cfg"
const CUSTOM_TOUR_STATE_SECTION: StringName = &"custom_tour"
const REBINDABLE_ACTIONS: Array[StringName] = [
	&"throttle", &"brake", &"steer_left", &"steer_right", &"lean_forward", &"lean_back",
	&"preload", &"flow_boost", &"racecraft_technique", &"shift_down", &"shift_up",
	&"cycle_camera",
	&"reset_bike", &"restart_run", &"open_garage", &"pause_game",
	&"open_settings", &"toggle_replay", &"toggle_photo_mode", &"spectator_next",
	&"garage_left", &"garage_right", &"confirm_selection", &"open_workshop", &"continue_weekend",
	&"event_previous", &"event_next", &"repair_bike", &"toggle_assist",
	&"menu_left", &"menu_right", &"page_previous", &"page_next", &"reset_setting", &"reset_all_settings",
	&"results_first", &"results_last",
	&"photo_forward", &"photo_back", &"photo_left", &"photo_right", &"photo_down", &"photo_up",
	&"photo_look_left", &"photo_look_right", &"photo_look_up", &"photo_look_down",
]

var race: RaceController
var bike: DirtBikeController
var chase_camera: ChaseCamera
var hud: Node
var settings := SettingsStore.new()
var local_leaderboard := LocalLeaderboardProvider.new()
var online_leaderboard := HttpLeaderboardProvider.new()
var challenge_schedule := ChallengeSchedule.new()
var hotseat := HotSeatChallengeState.new()
var hotseat_state_path: String = HOTSEAT_STATE_PATH
var custom_tour: CustomTourState = CustomTourState.new()
var custom_tour_state_path: String = CUSTOM_TOUR_STATE_PATH

var _recorder := ReplayRecorder.new()
var _playback := ReplayPlayback.new()
var _last_replay: ReplayModel
var _last_result: Dictionary = {}
var _replay_root: Node3D
var _replay_active := false
var _photo_mode := false
var _settings_open := false
var _settings_layer: CanvasLayer
var _settings_backdrop: ColorRect
var _settings_panel: PanelContainer
var _settings_title: Label
var _settings_page_label: Label
var _settings_close_button: Button
var _settings_status_label: Label
var _settings_footer_label: Label
var _settings_scroll: ScrollContainer
var _settings_rows: VBoxContainer
var _settings_tab_buttons: Array[Button] = []
var _settings_row_buttons: Array[Button] = []
var _settings_page_index := 0
var _settings_index := 0
var _capture_action: StringName = &""
var _settings_message := ""
var _settings_saved_tree_paused := false
var _settings_saved_controls_enabled := false
var _save_feedback_layer: CanvasLayer
var _save_feedback_panel: PanelContainer
var _save_feedback_label: Label
var _save_feedback_generation: int = 0
var _save_feedback_state: StringName = &"IDLE"
var _save_feedback_context: String = ""
var _default_bindings: Dictionary = {}
var _spectator_index := 0
var _saved_camera_target: Node3D
var _saved_bike_visible := true
var _saved_bike_controls_enabled := false
var _saved_tree_paused := false
var _photo_saved_controls_enabled := false
var _photo_saved_camera_physics := true
var _base_camera_shake := 0.018
var _settings_items: Array[Dictionary] = []
var _settings_visibility_request: int = 0
var _visual_quality_snapshot: Dictionary = {}
var _audio_caption_feed: AudioCaptionFeed
var _hud_input_suspended := false
var _saved_hud_unhandled_input := true
var _riding_camera_active := true
var _activity_transmission_override: StringName = &""
var _activity_transmission_forced: bool = false
var _activity_control_response_override: Dictionary = {}
var _activity_crash_support_override: StringName = &""


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	_build_settings_overlay()
	_build_save_feedback_overlay()
	_audio_caption_feed = AUDIO_CAPTION_FEED_SCRIPT.new()
	_audio_caption_feed.name = "AudioCaptionFeed"
	add_child(_audio_caption_feed)
	if not SaveLifecycle.state_changed.is_connected(_on_save_lifecycle_changed):
		SaveLifecycle.state_changed.connect(_on_save_lifecycle_changed)
	var existing_save_state := SaveLifecycle.get_snapshot()
	if StringName(existing_save_state.get(&"state", &"IDLE")) != &"IDLE":
		_on_save_lifecycle_changed(existing_save_state)


func initialize(race_controller: RaceController, player_bike: DirtBikeController, camera: ChaseCamera, race_hud: Node) -> void:
	race = race_controller
	bike = player_bike
	chase_camera = camera
	hud = race_hud
	_base_camera_shake = chase_camera.smooth_track_speed_shake
	if not EventBus.race_started.is_connected(_on_race_started):
		EventBus.race_started.connect(_on_race_started)
	if not EventBus.race_finished.is_connected(_on_race_finished):
		EventBus.race_finished.connect(_on_race_finished)
	if not EventBus.checkpoint_passed.is_connected(_on_checkpoint_passed):
		EventBus.checkpoint_passed.connect(_on_checkpoint_passed)
	if not race.lap_completed.is_connected(_on_lap_completed):
		race.lap_completed.connect(_on_lap_completed)
	if not race.results_ready.is_connected(_on_results_ready):
		race.results_ready.connect(_on_results_ready)
	if not race.phase_changed.is_connected(_on_race_phase_changed):
		race.phase_changed.connect(_on_race_phase_changed)
	if not bike.racecraft_event.is_connected(_on_bike_racecraft_event):
		bike.racecraft_event.connect(_on_bike_racecraft_event)
	if not InputRouter.input_mode_changed.is_connected(_on_input_prompt_context_changed):
		InputRouter.input_mode_changed.connect(_on_input_prompt_context_changed)
	if not InputRouter.bindings_changed.is_connected(_on_input_bindings_changed):
		InputRouter.bindings_changed.connect(_on_input_bindings_changed)
	if not InputRouter.preload_toggle_changed.is_connected(_on_preload_toggle_changed):
		InputRouter.preload_toggle_changed.connect(_on_preload_toggle_changed)
	_snapshot_default_bindings()
	if &"--smoke-test" not in OS.get_cmdline_user_args():
		settings.load_from_disk()
		_load_hotseat_state()
		_load_custom_tour_state()
	if (settings.values.get("bindings", {}) as Dictionary).is_empty():
		settings.capture_input_map(REBINDABLE_ACTIONS)
	else:
		_merge_missing_default_bindings()
	_apply_settings(REBINDABLE_ACTIONS)
	_refresh_settings_text()


func _physics_process(delta: float) -> void:
	if _recorder.is_recording() and not get_tree().paused and is_instance_valid(bike):
		_recorder.capture_frame(
			delta,
			bike.global_position,
			bike.global_transform.basis.get_rotation_quaternion(),
			bike.linear_velocity,
			bike.angular_velocity,
			bike.get_speed_mps(),
			race.get_recording_progress() if race != null else 0.0,
			InputRouter.get_throttle(),
			InputRouter.get_brake(),
			InputRouter.get_steer(),
			1.0 if InputRouter.is_preload_pressed() else 0.0
		)
	if _replay_active and not get_tree().paused:
		_update_replay(delta)
	if _photo_mode:
		_update_photo_camera(delta)


func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_pressed(InputRouter.OPEN_SETTINGS) and not event.is_echo():
		_toggle_settings()
		get_viewport().set_input_as_handled()
		return
	if _settings_open:
		_handle_settings_input(event)
		return
	if event.is_action_pressed(InputRouter.CYCLE_CAMERA) and not event.is_echo():
		if cycle_camera_view():
			get_viewport().set_input_as_handled()
		return
	if (
		event.is_action_pressed(InputRouter.TOGGLE_PHOTO_MODE)
		and not event.is_echo()
		and can_toggle_photo_mode()
	):
		toggle_photo_mode()
		get_viewport().set_input_as_handled()
	elif event.is_action_pressed(InputRouter.TOGGLE_REPLAY) and not event.is_echo():
		var replay_command_handled := false
		if _replay_active:
			stop_replay()
			replay_command_handled = true
		else:
			replay_command_handled = start_replay()
		if replay_command_handled:
			get_viewport().set_input_as_handled()
	elif (_replay_active or _photo_mode) and event.is_action_pressed(InputRouter.SPECTATOR_NEXT) and not event.is_echo():
		cycle_spectator()
		get_viewport().set_input_as_handled()


func get_daily_challenge() -> Dictionary:
	return challenge_schedule.daily(-1, clampi(Profile.get_total_reputation() / 100, 0, 5))


func get_weekly_challenge() -> Dictionary:
	return challenge_schedule.weekly(-1, clampi(Profile.get_total_reputation() / 100, 0, 5))


func configure_hotseat(participants: Array, attempts_per_rider: int = 1, weekly: bool = false) -> Dictionary:
	var challenge := get_weekly_challenge() if weekly else get_daily_challenge()
	var result := hotseat.configure(challenge, participants, attempts_per_rider)
	if not bool(result.get("ok", false)):
		return result
	if not _persist_hotseat_state():
		hotseat = HotSeatChallengeState.new()
		return {"ok": false, "error": "persistence_failed"}
	var snapshot := get_hotseat_presentation_snapshot()
	hotseat_state_changed.emit(snapshot)
	result["snapshot"] = snapshot
	return result


func skip_hotseat_attempt(reason: String = "SKIPPED") -> Dictionary:
	var result := hotseat.skip_attempt(reason)
	if bool(result.get("ok", false)):
		result["persisted"] = _persist_hotseat_state()
		var snapshot := get_hotseat_presentation_snapshot()
		result["snapshot"] = snapshot
		hotseat_state_changed.emit(snapshot)
	return result


func get_hotseat_snapshot() -> Dictionary:
	return hotseat.to_dictionary()


func get_hotseat_presentation_snapshot() -> Dictionary:
	var participant := hotseat.current_participant()
	var challenge_kind := StringName(
		str(hotseat.challenge.get("kind", "DAILY")).to_upper()
	)
	var configured := hotseat.participants.size() >= 2 and not hotseat.challenge.is_empty()
	var maximum_turns := hotseat.participants.size() * hotseat.attempts_per_participant
	return {
		&"configured": configured,
		&"active": configured and not hotseat.is_complete(),
		&"completed": configured and hotseat.is_complete(),
		&"event_id": (
			&"WEEKLY_CHALLENGE"
			if challenge_kind == &"WEEKLY"
			else &"DAILY_CHALLENGE"
		),
		&"challenge_id": str(hotseat.challenge.get("challenge_id", "")),
		&"challenge_kind": challenge_kind,
		&"current_participant": participant,
		&"current_attempt": hotseat.current_attempt_number(),
		&"attempts_per_participant": hotseat.attempts_per_participant if configured else 0,
		&"participant_count": hotseat.participants.size(),
		&"turn_index": hotseat.turn_index,
		&"turn_number": mini(hotseat.turn_index + 1, maximum_turns) if configured else 0,
		&"total_turns": maximum_turns,
		&"standings": hotseat.standings(),
	}


func is_hotseat_active() -> bool:
	return bool(get_hotseat_presentation_snapshot().get(&"active", false))


func clear_hotseat() -> bool:
	hotseat = HotSeatChallengeState.new()
	var saved := _persist_hotseat_state()
	hotseat_state_changed.emit(get_hotseat_presentation_snapshot())
	return saved


func get_custom_tour_allowed_events() -> Array[StringName]:
	return CustomTourState.ALLOWED_EVENTS.duplicate()


func begin_custom_tour_builder(clear_existing: bool = true) -> Dictionary:
	var rollback := custom_tour.to_dictionary()
	var result := custom_tour.begin_builder(clear_existing)
	if not bool(result.get(&"ok", false)):
		return result
	if not _persist_custom_tour_state():
		custom_tour = CustomTourState.from_dictionary(rollback)
		return {&"ok": false, &"error": &"PERSISTENCE_FAILED"}
	var snapshot := get_custom_tour_presentation_snapshot()
	custom_tour_state_changed.emit(snapshot)
	result[&"snapshot"] = snapshot
	return result


func toggle_custom_tour_event(event_id: StringName) -> Dictionary:
	if not RaceEventCatalog.is_available_to_profile(event_id, Profile):
		return {
			&"ok": false,
			&"error": &"EVENT_LOCKED",
			&"event_id": event_id,
		}
	var rollback := custom_tour.to_dictionary()
	var result := custom_tour.toggle_event(event_id)
	if not bool(result.get(&"ok", false)):
		return result
	if not _persist_custom_tour_state():
		custom_tour = CustomTourState.from_dictionary(rollback)
		return {&"ok": false, &"error": &"PERSISTENCE_FAILED"}
	var snapshot := get_custom_tour_presentation_snapshot()
	custom_tour_state_changed.emit(snapshot)
	result[&"snapshot"] = snapshot
	return result


func start_custom_tour() -> Dictionary:
	var rollback := custom_tour.to_dictionary()
	var result := custom_tour.start_tour()
	if not bool(result.get(&"ok", false)):
		return result
	if not _persist_custom_tour_state():
		custom_tour = CustomTourState.from_dictionary(rollback)
		return {&"ok": false, &"error": &"PERSISTENCE_FAILED"}
	var snapshot := get_custom_tour_presentation_snapshot()
	custom_tour_state_changed.emit(snapshot)
	result[&"snapshot"] = snapshot
	return result


func clear_custom_tour() -> bool:
	var rollback := custom_tour.to_dictionary()
	custom_tour.clear()
	if not _persist_custom_tour_state():
		custom_tour = CustomTourState.from_dictionary(rollback)
		return false
	custom_tour_state_changed.emit(get_custom_tour_presentation_snapshot())
	return true


func get_custom_tour_presentation_snapshot() -> Dictionary:
	return custom_tour.presentation_snapshot()


func is_custom_tour_active() -> bool:
	return custom_tour.is_active()


func get_custom_tour_last_result_event() -> StringName:
	return custom_tour.last_result_event_id


func get_local_board(run_signature: String, limit: int = 20) -> Dictionary:
	return local_leaderboard.fetch_board(run_signature, limit)


func configure_online_leaderboard(endpoint: String, transport: Callable, headers: Dictionary = {}) -> Dictionary:
	online_leaderboard.configure(endpoint, transport, headers)
	return online_leaderboard.flush_pending()


func get_competitive_snapshot() -> Dictionary:
	return {
		&"daily": get_daily_challenge(),
		&"weekly": get_weekly_challenge(),
		&"last_result": _last_result.duplicate(true),
		&"replay_available": can_start_replay(),
		&"replay_recorded": _has_matching_replay(),
		&"replay_start_allowed": can_start_replay(),
		&"replay_active": _replay_active,
		&"settings": settings.values.duplicate(true),
		&"hotseat": hotseat.to_dictionary(),
		&"custom_tour": custom_tour.to_dictionary(),
	}


func get_preferred_transmission_mode() -> StringName:
	return (
		&"MANUAL"
		if str(settings.get_value(&"gameplay", &"transmission_mode", "AUTOMATIC")).to_upper() == "MANUAL"
		else &"AUTOMATIC"
	)


func get_effective_transmission_mode() -> StringName:
	return (
		_activity_transmission_override
		if not _activity_transmission_override.is_empty()
		else get_preferred_transmission_mode()
	)


func has_activity_transmission_override() -> bool:
	return not _activity_transmission_override.is_empty()


func is_activity_transmission_forced() -> bool:
	return _activity_transmission_forced and has_activity_transmission_override()


func set_activity_transmission_override(requested_mode: Variant, forced: bool = false) -> bool:
	var normalized := StringName(str(requested_mode).strip_edges().to_upper())
	if normalized not in [&"AUTOMATIC", &"MANUAL"]:
		return false
	_activity_transmission_override = normalized
	_activity_transmission_forced = forced
	_apply_effective_transmission()
	return true


func clear_activity_transmission_override() -> void:
	_activity_transmission_override = &""
	_activity_transmission_forced = false
	_apply_effective_transmission()


func _apply_effective_transmission() -> void:
	var effective_mode := get_effective_transmission_mode()
	if bike != null and bike.has_method(&"configure_transmission"):
		bike.call(&"configure_transmission", effective_mode)
	get_tree().call_group(
		&"touch_controls", &"configure_touch_controls",
		_effective_touch_control_values()
	)


func get_preferred_crash_support_mode() -> StringName:
	return CRASH_SUPPORT_POLICY.normalize(
		settings.get_value(&"gameplay", &"crash_support_mode", &"STANDARD")
	)


func get_effective_crash_support_mode() -> StringName:
	return (
		_activity_crash_support_override
		if not _activity_crash_support_override.is_empty()
		else get_preferred_crash_support_mode()
	)


func has_activity_crash_support_override() -> bool:
	return not _activity_crash_support_override.is_empty()


func set_activity_crash_support_override(requested_mode: Variant) -> bool:
	_activity_crash_support_override = CRASH_SUPPORT_POLICY.normalize(requested_mode)
	_apply_effective_crash_support()
	return true


func clear_activity_crash_support_override() -> void:
	_activity_crash_support_override = &""
	_apply_effective_crash_support()


func _apply_effective_crash_support() -> void:
	if bike != null and bike.has_method(&"configure_crash_support"):
		bike.call(&"configure_crash_support", get_effective_crash_support_mode())


func get_preferred_control_response() -> Dictionary:
	return InputRouter.sanitize_control_response(
		settings.values.get("controls", {}) as Dictionary
	)


func get_effective_control_response() -> Dictionary:
	return (
		_activity_control_response_override.duplicate(true)
		if not _activity_control_response_override.is_empty()
		else get_preferred_control_response()
	)


func get_preferred_control_response_signature() -> String:
	return InputRouter.control_response_signature(get_preferred_control_response())


func has_activity_control_response_override() -> bool:
	return not _activity_control_response_override.is_empty()


func set_activity_control_response_override(response: Dictionary) -> bool:
	if response.is_empty():
		return false
	_activity_control_response_override = InputRouter.sanitize_control_response(response)
	_apply_effective_control_response()
	return true


func clear_activity_control_response_override() -> void:
	_activity_control_response_override.clear()
	_apply_effective_control_response()


func _apply_effective_control_response() -> void:
	InputRouter.configure_controls(get_effective_control_response())
	get_tree().call_group(
		&"touch_controls", &"configure_touch_controls",
		_effective_touch_control_values()
	)
	if hud != null and hud.has_method(&"refresh_control_behavior"):
		hud.call(&"refresh_control_behavior")


func _effective_touch_control_values() -> Dictionary:
	var touch_values := (settings.values.get("controls", {}) as Dictionary).duplicate(true)
	var effective_response := get_effective_control_response()
	for key: StringName in InputRouter.CONTROL_RESPONSE_KEYS:
		touch_values[String(key)] = effective_response.get(key)
	touch_values["transmission_mode"] = String(get_effective_transmission_mode())
	return touch_values


func can_start_replay() -> bool:
	return (
		race != null
		and race.state == RaceController.State.RESULTS
		and chase_camera != null
		and _has_matching_replay()
	)


func get_replay_lifecycle_snapshot() -> Dictionary:
	var metadata := _last_replay.metadata.duplicate(true) if _last_replay != null else {}
	return {
		&"recorded": _has_matching_replay(),
		&"eligible": can_start_replay(),
		&"active": _replay_active,
		&"photo_mode": _photo_mode,
		&"recording": _recorder.is_recording(),
		&"recording_samples": _recorder.sample_count(),
		&"race_state": race.state if race != null else -1,
		&"recorded_competition_id": StringName(metadata.get("competition_id", &"")),
		&"current_competition_id": StringName(_last_result.get(&"competition_id", &"")),
		&"playback_playing": _playback.is_playing(),
		&"playback_time_usec": _playback.time_usec(),
		&"camera_on_replay": chase_camera != null and chase_camera.target == _replay_root,
		&"camera_position": chase_camera.global_position if chase_camera != null else Vector3.ZERO,
		&"camera_rotation": chase_camera.global_rotation if chase_camera != null else Vector3.ZERO,
		&"bike_visible": bike.visible if is_instance_valid(bike) else false,
		&"bike_controls_enabled": bike.controls_enabled if is_instance_valid(bike) else false,
		&"photo_toggle_allowed": can_toggle_photo_mode(),
		&"hud_input_suspended": _hud_input_suspended,
	}


func can_toggle_photo_mode() -> bool:
	if _photo_mode or _replay_active:
		return true
	return race != null and race.state in [RaceController.State.RACING, RaceController.State.RESULTS]


func is_photo_mode_active() -> bool:
	return _photo_mode


func is_replay_active() -> bool:
	return _replay_active


func set_riding_camera_active(active: bool) -> void:
	_riding_camera_active = active
	if chase_camera == null:
		return
	chase_camera.set_view_override(&"" if active else ChaseCamera.VIEW_CHASE)


func can_cycle_camera_view() -> bool:
	return (
		chase_camera != null
		and is_instance_valid(bike)
		and chase_camera.target == bike
		and _riding_camera_active
		and not _replay_active
		and not _photo_mode
		and race != null
		and race.state != RaceController.State.RESULTS
	)


func cycle_camera_view() -> bool:
	if not can_cycle_camera_view():
		return false
	var previous_mode := chase_camera.get_view_mode()
	var next_mode := chase_camera.cycle_view_mode()
	if not settings.set_value(&"camera", &"mode", next_mode) or not settings.save_to_disk():
		settings.set_value(&"camera", &"mode", previous_mode)
		chase_camera.set_view_preferences(
			previous_mode,
			float(settings.get_value(&"camera", &"distance_scale", 1.0)),
			float(settings.get_value(&"camera", &"height_scale", 1.0)),
			float(settings.get_value(&"camera", &"stiffness_scale", 1.0))
		)
		_emit_interface_feedback(&"DENIED", &"CAMERA_VIEW")
		return false
	var label := chase_camera.get_view_label()
	if hud != null and hud.has_method(&"show_camera_view"):
		hud.call(&"show_camera_view", label)
	camera_view_changed.emit(next_mode, label)
	settings_changed.emit(settings.values.duplicate(true))
	_emit_interface_feedback(&"NAVIGATE", &"CAMERA_VIEW")
	return true


func start_replay() -> bool:
	if _replay_active:
		return true
	if not can_start_replay():
		_emit_interface_feedback(&"DENIED", &"REPLAY_START")
		return false
	if _photo_mode:
		toggle_photo_mode()
	_ensure_replay_root()
	if not _playback.load_model(_last_replay):
		_emit_interface_feedback(&"DENIED", &"REPLAY_START")
		return false
	_saved_camera_target = chase_camera.target
	if is_instance_valid(bike):
		_saved_bike_visible = bike.visible
		_saved_bike_controls_enabled = bike.controls_enabled
		bike.set_controls_enabled(false)
		bike.visible = false
	_replay_root.visible = true
	chase_camera.set_view_override(ChaseCamera.VIEW_CHASE, false)
	chase_camera.target = _replay_root
	chase_camera.snap_to_target()
	_playback.looping = true
	_playback.play()
	_replay_active = true
	_refresh_hud_input_ownership()
	replay_state_changed.emit(true)
	_show_replay_prompt()
	_emit_interface_feedback(&"CONFIRM", &"REPLAY_START")
	return true


func stop_replay() -> void:
	if not _replay_active:
		return
	# Photo mode pauses the tree and camera while a replay is active. Exit that
	# ownership first so a single replay toggle always restores a coherent world.
	if _photo_mode:
		toggle_photo_mode()
	_playback.pause()
	_replay_active = false
	_refresh_hud_input_ownership()
	if is_instance_valid(_replay_root):
		_replay_root.visible = false
	if is_instance_valid(bike):
		bike.visible = _saved_bike_visible
		bike.set_controls_enabled(_saved_bike_controls_enabled)
	if chase_camera != null:
		chase_camera.target = _saved_camera_target if is_instance_valid(_saved_camera_target) else bike
		chase_camera.set_view_override(&"", false)
		chase_camera.snap_to_target()
	_saved_camera_target = null
	replay_state_changed.emit(false)
	_emit_interface_feedback(&"CANCEL", &"REPLAY_STOP")


func stop_transient_presentation() -> void:
	## Garage and activity transitions must restore the real bike, camera, pause
	## ownership, and spectator bindings before another screen becomes interactive.
	if _replay_active:
		stop_replay()
	if _photo_mode:
		toggle_photo_mode()


func toggle_photo_mode() -> void:
	if not _photo_mode and not can_toggle_photo_mode():
		_emit_interface_feedback(&"DENIED", &"PHOTO_MODE")
		return
	_photo_mode = not _photo_mode
	if _photo_mode:
		_saved_tree_paused = get_tree().paused
		_photo_saved_controls_enabled = is_instance_valid(bike) and bool(bike.controls_enabled)
		_photo_saved_camera_physics = chase_camera != null and chase_camera.is_physics_processing()
		get_tree().paused = true
		if chase_camera != null:
			chase_camera.set_physics_process(false)
		if is_instance_valid(bike):
			bike.set_controls_enabled(false)
		_refresh_hud_input_ownership()
		_show_photo_prompt()
	else:
		get_tree().paused = _saved_tree_paused
		if chase_camera != null:
			chase_camera.set_physics_process(_photo_saved_camera_physics)
			chase_camera.snap_to_target()
		if is_instance_valid(bike):
			bike.set_controls_enabled(
				_photo_saved_controls_enabled
				and not _replay_active
				and race != null
				and race.state == RaceController.State.RACING
			)
		_refresh_hud_input_ownership()
	photo_mode_changed.emit(_photo_mode)
	_emit_interface_feedback(&"CONFIRM" if _photo_mode else &"CANCEL", &"PHOTO_MODE")


func _update_photo_camera(delta: float) -> void:
	if chase_camera == null:
		return
	var planar := Input.get_vector(
		InputRouter.PHOTO_LEFT,
		InputRouter.PHOTO_RIGHT,
		InputRouter.PHOTO_FORWARD,
		InputRouter.PHOTO_BACK
	)
	var move := Vector3(
		planar.x,
		Input.get_axis(InputRouter.PHOTO_DOWN, InputRouter.PHOTO_UP),
		planar.y
	)
	if move.length_squared() > 0.0:
		chase_camera.global_position += (
			chase_camera.global_transform.basis * move.normalized() * delta * 9.0
		)
	var yaw := Input.get_axis(InputRouter.PHOTO_LOOK_LEFT, InputRouter.PHOTO_LOOK_RIGHT)
	var pitch := Input.get_axis(InputRouter.PHOTO_LOOK_UP, InputRouter.PHOTO_LOOK_DOWN)
	var look_sensitivity := float(settings.get_value(&"camera", &"look_sensitivity", 1.0))
	chase_camera.rotate_y(-yaw * delta * 1.3 * look_sensitivity)
	chase_camera.rotate_object_local(Vector3.RIGHT, -pitch * delta * 0.9 * look_sensitivity)


func _show_photo_prompt() -> void:
	if race == null or not _photo_mode:
		return
	var mode := InputRouter.input_mode
	if mode == InputRouter.INPUT_MODE_TOUCH:
		# Photo mode has free-camera axes rather than discrete touch buttons. If a
		# screen tap becomes the latest intent, continue teaching the connected
		# keyboard/gamepad controls that can actually drive and exit the camera.
		mode = InputRouter.INPUT_MODE_ANY
	var move_label := _join_unique_prompt_labels([
		InputRouter.get_action_pair_label(InputRouter.PHOTO_FORWARD, InputRouter.PHOTO_BACK, mode),
		InputRouter.get_action_pair_label(InputRouter.PHOTO_LEFT, InputRouter.PHOTO_RIGHT, mode),
	])
	var height_label := InputRouter.get_action_pair_label(
		InputRouter.PHOTO_DOWN, InputRouter.PHOTO_UP, mode
	)
	var look_label := _join_unique_prompt_labels([
		InputRouter.get_action_pair_label(InputRouter.PHOTO_LOOK_LEFT, InputRouter.PHOTO_LOOK_RIGHT, mode),
		InputRouter.get_action_pair_label(InputRouter.PHOTO_LOOK_UP, InputRouter.PHOTO_LOOK_DOWN, mode),
	])
	race.race_moment.emit(
		"PHOTO MODE  //  %s MOVE  //  %s HEIGHT  //  %s LOOK  //  %s EXIT" % [
			move_label,
			height_label,
			look_label,
			InputRouter.get_action_label(InputRouter.TOGGLE_PHOTO_MODE, mode, 2),
		],
		0,
		true
	)


func _show_replay_prompt() -> void:
	if race == null or not _replay_active or _photo_mode:
		return
	var mode := InputRouter.input_mode
	var replay_binding := InputRouter.get_action_label(InputRouter.TOGGLE_REPLAY, mode, 2)
	var photo_binding := InputRouter.get_action_label(InputRouter.TOGGLE_PHOTO_MODE, mode, 2)
	if mode == InputRouter.INPUT_MODE_TOUCH:
		photo_binding = "UNBOUND"
	var photo_prompt := "" if photo_binding == "UNBOUND" else "  //  %s PHOTO" % photo_binding
	race.race_moment.emit(
		"REPLAY  //  %s EXIT%s" % [replay_binding, photo_prompt],
		0,
		true
	)


func _join_unique_prompt_labels(labels: Array[String]) -> String:
	var unique := PackedStringArray()
	for label: String in labels:
		if label.is_empty() or label == "UNBOUND" or unique.has(label):
			continue
		unique.append(label)
	return "UNBOUND" if unique.is_empty() else " + ".join(unique)


func _refresh_hud_input_ownership() -> void:
	if hud == null:
		return
	var should_suspend := _settings_open or _replay_active or _photo_mode
	if should_suspend and not _hud_input_suspended:
		_saved_hud_unhandled_input = hud.is_processing_unhandled_input()
		hud.set_process_unhandled_input(false)
		_hud_input_suspended = true
	elif not should_suspend and _hud_input_suspended:
		hud.set_process_unhandled_input(_saved_hud_unhandled_input)
		_hud_input_suspended = false


func _on_input_prompt_context_changed(_mode: StringName) -> void:
	_refresh_live_input_prompts()


func _on_input_bindings_changed(_actions: Array[StringName]) -> void:
	_refresh_live_input_prompts()


func _on_preload_toggle_changed(active: bool, user_initiated: bool) -> void:
	if not user_initiated:
		return
	if hud != null and hud.has_method(&"show_preload_toggle_state"):
		hud.call(&"show_preload_toggle_state", active)
	_emit_interface_feedback(
		&"CONFIRM" if active else &"CANCEL",
		&"PRELOAD_TOGGLE"
	)


func _refresh_live_input_prompts() -> void:
	if _settings_open:
		_refresh_settings_text()
	if _photo_mode:
		_show_photo_prompt()
	elif _replay_active:
		_show_replay_prompt()


func cycle_spectator() -> void:
	if race == null or chase_camera == null:
		_emit_interface_feedback(&"DENIED", &"SPECTATOR")
		return
	var targets := race.get_spectator_targets()
	if targets.is_empty():
		_emit_interface_feedback(&"DENIED", &"SPECTATOR")
		return
	_spectator_index = wrapi(_spectator_index + 1, 0, targets.size())
	chase_camera.target = targets[_spectator_index]
	chase_camera.snap_to_target()
	var label := "YOU" if _spectator_index == 0 else "RIDER %02d" % (_spectator_index + 1)
	spectator_changed.emit(label)
	race.race_moment.emit("SPECTATING  //  %s" % label, 0, true)
	_emit_interface_feedback(&"NAVIGATE", &"SPECTATOR")


func export_last_ghost_json(pretty: bool = true) -> Dictionary:
	if _last_replay == null or _last_result.is_empty():
		return {"ok": false, "error": "no_replay", "json": ""}
	var payload := GhostPayload.build(
		str(_last_result.get(&"signature", "")),
		str(_last_result.get(&"track_id", "")),
		int(race.get_session_config().route_version) if race != null else 1,
		_last_replay.sample_interval_usec,
		_last_replay.ghost_samples(),
		_last_replay.events,
		_last_replay.metadata
	)
	return GhostPayload.export_json(payload, pretty)


func save_last_ghost(path: String = "user://competitive/last_ghost.json") -> Dictionary:
	if not path.begins_with("user://"):
		return {"ok": false, "error": "unsafe_path"}
	var exported := export_last_ghost_json(true)
	if not bool(exported.get("ok", false)):
		return exported
	var absolute_dir := ProjectSettings.globalize_path(path.get_base_dir())
	if DirAccess.make_dir_recursive_absolute(absolute_dir) != OK and not DirAccess.dir_exists_absolute(absolute_dir):
		return {"ok": false, "error": "directory_failed"}
	var file := FileAccess.open(path, FileAccess.WRITE)
	if file == null:
		return {"ok": false, "error": "file_open_failed"}
	file.store_string(str(exported.get("json", "")))
	file.close()
	return {"ok": true, "error": "", "path": path}


func import_ghost_json(text: String) -> Dictionary:
	return GhostPayload.import_json(text)


func _on_race_started() -> void:
	if race == null:
		return
	stop_transient_presentation()
	_last_result.clear()
	_last_replay = null
	var session := race.get_session_snapshot()
	_recorder.begin({
		"event_id": String(session.get(&"event_id", &"CIRCUIT")),
		"track_id": String(session.get(&"track_id", &"QUARRY")),
		"route_version": int(session.get(&"route_version", 1)),
		"reverse_route": bool(session.get(&"reverse_route", false)),
		"format": String(session.get(&"format", &"SPRINT")),
		"session_type": String(session.get(&"session_type", &"MAIN")),
		"laps": int(session.get(&"total_laps", 1)),
		"signature": str(session.get(&"competitive_signature", "")),
		"challenge_id": str(session.get(&"challenge_id", "")),
		"competition_id": str(session.get(&"competition_id", "")),
	}, ReplayRecorder.DEFAULT_SAMPLE_INTERVAL_USEC)
	_recorder.mark_event(&"START")


func _on_race_finished(_time_usec: int, _medal: StringName, _is_new_best: bool) -> void:
	if not _recorder.is_recording():
		return
	_recorder.mark_event(&"FINISH")
	_last_replay = _recorder.finish()


func _on_checkpoint_passed(index: int, total: int, split_usec: int) -> void:
	if _recorder.is_recording():
		_recorder.mark_event(&"CHECKPOINT", {"index": index, "total": total, "split_usec": split_usec})


func _on_lap_completed(lap: int, total: int, lap_usec: int, best_lap_usec: int) -> void:
	if _recorder.is_recording():
		_recorder.mark_event(&"LAP", {"lap": lap, "total": total, "lap_usec": lap_usec, "best_lap_usec": best_lap_usec})


func _on_bike_racecraft_event(kind: StringName, payload: Dictionary) -> void:
	if not _recorder.is_recording():
		return
	var marker := payload.duplicate(true)
	marker[&"kind"] = kind
	_recorder.mark_event(&"RACECRAFT", marker)


static func is_leaderboard_result_eligible(result: Dictionary) -> bool:
	if not bool(result.get(&"valid", true)) or int(result.get(&"player_time_usec", -1)) < 0:
		return false
	var classification_value: Variant = result.get(&"classification", [])
	if classification_value is Array:
		for racer_value: Variant in classification_value:
			if racer_value is Dictionary:
				var racer := racer_value as Dictionary
				if bool(racer.get(&"is_player", false)):
					return StringName(racer.get(&"status", &"")) in [&"FINISHED", &"CLASSIFIED"]
	return false


func _on_results_ready(result: Dictionary) -> void:
	_last_result = result.duplicate(true)
	if _recorder.is_recording():
		_last_replay = _recorder.finish()
	if _has_matching_replay():
		replay_available.emit({
			&"duration_usec": _last_replay.duration_usec,
			&"samples": _last_replay.samples.size(),
			&"competition_id": StringName(result.get(&"competition_id", &"")),
		})
	else:
		replay_available.emit({})
	if not is_leaderboard_result_eligible(result):
		return
	var profile_id := "local_player"
	if Profile.has_method(&"get_profile_id"):
		profile_id = str(Profile.call(&"get_profile_id"))
	var entry := LeaderboardProvider.create_entry(
		str(result.get(&"signature", "")),
		profile_id,
		"LOCAL RIDER",
		int(result.get(&"player_time_usec", -1)),
		{
			"run_id": str(result.get(&"run_id", "")),
			"penalty_usec": int(result.get(&"player_penalty_usec", 0)),
			"challenge_id": str(result.get(&"challenge_id", "")),
			"metrics": {
				"position": int(result.get(&"player_position", 0)),
				"fastest_lap_usec": int(result.get(&"fastest_lap_usec", -1)),
				"overtakes": int(result.get(&"overtakes", 0)),
				"contacts": int(result.get(&"contacts", 0)),
				"crashes": int(result.get(&"crashes", 0)),
				"recoveries": int(result.get(&"recoveries", 0)),
				"resets": int(result.get(&"reset_count", 0)),
			},
		}
	)
	var submission := local_leaderboard.submit_run(entry)
	leaderboard_updated.emit(submission)
	if Profile.has_method(&"record_leaderboard_summary"):
		Profile.call(&"record_leaderboard_summary", String(result.get("signature", "")), submission)
	if online_leaderboard.is_online_ready():
		online_leaderboard.submit_run(entry)
	var result_event_id := StringName(result.get(&"event_id", &""))
	if custom_tour.is_active() and custom_tour.current_event_id() == result_event_id:
		var tour_rollback := custom_tour.to_dictionary()
		var classification: Array[Dictionary] = []
		var classification_value: Variant = result.get(&"classification", [])
		if classification_value is Array:
			for raw_racer: Variant in classification_value:
				if raw_racer is Dictionary:
					classification.append((raw_racer as Dictionary).duplicate(true))
		var tour_result := custom_tour.submit_round(result_event_id, classification)
		if bool(tour_result.get(&"ok", false)):
			var tour_persisted := _persist_custom_tour_state()
			tour_result[&"persisted"] = tour_persisted
			if not tour_persisted:
				custom_tour = CustomTourState.from_dictionary(tour_rollback)
				tour_result[&"ok"] = false
				tour_result[&"error"] = &"PERSISTENCE_FAILED"
				return
			var tour_snapshot := get_custom_tour_presentation_snapshot()
			custom_tour_state_changed.emit(tour_snapshot)
			leaderboard_updated.emit({
				&"kind": &"CUSTOM_TOUR",
				&"event_id": result_event_id,
				&"result": tour_result,
				&"snapshot": tour_snapshot,
			})
	var hotseat_rider := hotseat.current_participant()
	var result_challenge_id := str(result.get(&"challenge_id", ""))
	var hotseat_challenge_id := str(hotseat.challenge.get("challenge_id", ""))
	if (
		not hotseat_rider.is_empty()
		and not hotseat_challenge_id.is_empty()
		and result_challenge_id == hotseat_challenge_id
	):
		var hotseat_entry := LeaderboardProvider.create_entry(
			str(result.get(&"signature", "")),
			str(hotseat_rider.get("profile_id", "")),
			str(hotseat_rider.get("display_name", "RIDER")),
			int(result.get(&"player_time_usec", -1)),
			{
				"run_id": "%s-%s" % [str(result.get(&"run_id", "run")), str(hotseat_rider.get("profile_id", "rider"))],
				"penalty_usec": int(result.get(&"player_penalty_usec", 0)),
				"challenge_id": str(hotseat.challenge.get("challenge_id", "")),
				"metrics": {"position": int(result.get(&"player_position", 0))},
			}
		)
		var hotseat_result := hotseat.submit_attempt(hotseat_entry)
		hotseat_result["persisted"] = _persist_hotseat_state()
		var hotseat_snapshot := get_hotseat_presentation_snapshot()
		hotseat_state_changed.emit(hotseat_snapshot)
		leaderboard_updated.emit({
			"kind": "HOTSEAT",
			"result": hotseat_result,
			"snapshot": hotseat_snapshot,
		})


func _load_hotseat_state() -> void:
	var loaded := AtomicConfigStore.load_section(
		hotseat_state_path, HOTSEAT_STATE_SECTION
	)
	if not bool(loaded.get("ok", false)):
		return
	var data := loaded.get("data", {}) as Dictionary
	var state_value: Variant = data.get("state", {})
	if not state_value is Dictionary:
		return
	var restored := HotSeatChallengeState.from_dictionary(state_value as Dictionary)
	var ends_unix := int(restored.challenge.get("ends_unix", 0))
	if ends_unix > 0 and ends_unix <= int(Time.get_unix_time_from_system()):
		hotseat = HotSeatChallengeState.new()
		_persist_hotseat_state()
		return
	hotseat = restored
	if str(loaded.get("source", "")) == "backup":
		SaveLifecycle.report_recovered(
			&"LOCAL_DUEL", "LOCAL DUEL", bool(loaded.get("repaired", false))
		)


func _persist_hotseat_state() -> bool:
	var token := SaveLifecycle.begin_save(&"LOCAL_DUEL", "LOCAL DUEL", true)
	var result := AtomicConfigStore.save_section(
		hotseat_state_path,
		HOTSEAT_STATE_SECTION,
		{&"state": hotseat.to_dictionary()}
	)
	return SaveLifecycle.finish_save(
		token,
		bool(result.get("ok", false)),
		str(result.get("error", "write_failed"))
	)


func _load_custom_tour_state() -> void:
	var loaded := AtomicConfigStore.load_section(
		custom_tour_state_path, CUSTOM_TOUR_STATE_SECTION
	)
	if not bool(loaded.get("ok", false)):
		return
	var data := loaded.get("data", {}) as Dictionary
	var state_value: Variant = data.get("state", {})
	if not state_value is Dictionary:
		return
	custom_tour = CustomTourState.from_dictionary(state_value as Dictionary)
	if str(loaded.get("source", "")) == "backup":
		SaveLifecycle.report_recovered(
			&"CUSTOM_TOUR", "CUSTOM TOUR", bool(loaded.get("repaired", false))
		)


func _persist_custom_tour_state() -> bool:
	var token := SaveLifecycle.begin_save(&"CUSTOM_TOUR", "CUSTOM TOUR", true)
	var result := AtomicConfigStore.save_section(
		custom_tour_state_path,
		CUSTOM_TOUR_STATE_SECTION,
		{&"state": custom_tour.to_dictionary()}
	)
	return SaveLifecycle.finish_save(
		token,
		bool(result.get("ok", false)),
		str(result.get("error", "write_failed"))
	)


func _update_replay(delta: float) -> void:
	if _photo_mode:
		return
	var frame := _playback.advance(delta)
	for event_value: Variant in frame.get("events", []):
		if not event_value is Dictionary:
			continue
		var replay_event := event_value as Dictionary
		if StringName(replay_event.get("name", &"")) != &"RACECRAFT":
			continue
		var payload := replay_event.get("payload", {}) as Dictionary
		var kind := StringName(payload.get(&"kind", &""))
		if hud != null and hud.has_method(&"show_racecraft_event"):
			hud.call(&"show_racecraft_event", kind, payload)
		if chase_camera != null and chase_camera.has_method(&"apply_racecraft_feedback"):
			chase_camera.call(&"apply_racecraft_feedback", kind, float(payload.get(&"intensity", 0.55)))
	var replay_state := frame.get("state", {}) as Dictionary
	if replay_state.is_empty() or not is_instance_valid(_replay_root):
		return
	var rotation := replay_state.get("rotation", Quaternion.IDENTITY) as Quaternion
	_replay_root.global_transform = Transform3D(Basis(rotation), replay_state.get("position", Vector3.ZERO) as Vector3)


func _on_race_phase_changed(phase: StringName) -> void:
	if phase != &"RESULTS" and (_replay_active or _photo_mode):
		stop_transient_presentation()
	if phase in [&"STAGING", &"WAITING"] and _recorder.is_recording():
		_recorder.cancel()
	if phase == &"STAGING":
		_last_result.clear()
		_last_replay = null
		replay_available.emit({})


func _has_matching_replay() -> bool:
	if _last_replay == null or not _last_replay.is_valid() or _last_result.is_empty():
		return false
	if _last_replay.samples.size() < 2 or _last_replay.duration_usec <= 0:
		return false
	var metadata := _last_replay.metadata
	if str(metadata.get("event_id", "")) != str(_last_result.get(&"event_id", "")):
		return false
	if str(metadata.get("track_id", "")) != str(_last_result.get(&"track_id", "")):
		return false
	if str(metadata.get("signature", "")) != str(_last_result.get(&"signature", "")):
		return false
	if str(metadata.get("challenge_id", "")) != str(_last_result.get(&"challenge_id", "")):
		return false
	if str(metadata.get("competition_id", "")) != str(_last_result.get(&"competition_id", "")):
		return false
	if race == null:
		return false
	var config := race.get_session_config()
	return (
		int(metadata.get("route_version", -1)) == config.route_version
		and bool(metadata.get("reverse_route", not config.reverse_route)) == config.reverse_route
		and StringName(metadata.get("session_type", &"")) == config.session_type
		and int(metadata.get("laps", 0)) == config.laps
	)


func _ensure_replay_root() -> void:
	if is_instance_valid(_replay_root):
		return
	_replay_root = Node3D.new()
	_replay_root.name = "ReplayBike"
	get_tree().current_scene.add_child(_replay_root)
	var visual := Node3D.new()
	visual.set_script(BIKE_VISUAL_SCRIPT)
	visual.set(&"pack_variant", true)
	visual.set(&"pack_bike_color", Color("56d6ff"))
	visual.set(&"pack_helmet_color", Color("f7e5b2"))
	visual.position = Vector3(0.0, 0.76, 0.0)
	_replay_root.add_child(visual)
	_replay_root.visible = false


func _apply_settings(changed_binding_actions: Array[StringName] = []) -> void:
	var controls := settings.values.get("controls", {}) as Dictionary
	var interface := settings.values.get("interface", {}) as Dictionary
	var gameplay := settings.values.get("gameplay", {}) as Dictionary
	var graphics := settings.values.get("graphics", {}) as Dictionary
	InputRouter.configure_controls(get_effective_control_response())
	RaceEventCatalog.set_player_difficulty_mode(gameplay.get("race_difficulty", "STANDARD"))
	_apply_visual_quality(
		str(graphics.get("visual_quality", "BALANCED")),
		bool(interface.get("reduced_particles", false)),
		graphics
	)
	var bindings := settings.values.get("bindings", {}) as Dictionary
	if not bindings.is_empty():
		settings.apply_to_input_map(true)
	if chase_camera != null:
		var camera_values := settings.values.get("camera", {}) as Dictionary
		chase_camera.base_fov = float(camera_values.get("fov_degrees", 78.0))
		chase_camera.maximum_fov = chase_camera.base_fov + 16.0
		chase_camera.smooth_track_speed_shake = _base_camera_shake * float(camera_values.get("shake_intensity", 0.75))
		chase_camera.set_view_preferences(
			camera_values.get("mode", "CHASE"),
			float(camera_values.get("distance_scale", 1.0)),
			float(camera_values.get("height_scale", 1.0)),
			float(camera_values.get("stiffness_scale", 1.0))
		)
		chase_camera.set_reduced_motion(bool(interface.get("reduced_motion", false)))
	var audio := settings.values.get("audio", {}) as Dictionary
	GameplayAudio.ensure_audio_buses()
	_set_bus_volume(&"Master", float(audio.get("master_volume", 1.0)))
	_set_bus_volume(&"Music", float(audio.get("music_volume", 0.72)))
	_set_bus_volume(&"Engine", float(audio.get("engine_volume", 1.0)))
	_set_bus_volume(&"SFX", float(audio.get("effects_volume", 0.9)))
	_set_bus_volume(&"Commentary", float(audio.get("commentary_volume", 0.8)))
	_set_bus_volume(&"Crowd", float(audio.get("crowd_volume", 0.8)))
	_set_bus_volume(&"Interface", float(audio.get("interface_volume", 0.9)))
	if bike != null and bike.has_method(&"configure_feedback"):
		bike.call(&"configure_feedback", settings.values.get("feedback", {}) as Dictionary)
	if bike != null and bike.has_method(&"configure_transmission"):
		bike.call(&"configure_transmission", get_effective_transmission_mode())
	if bike != null and bike.has_method(&"configure_crash_support"):
		bike.call(&"configure_crash_support", get_effective_crash_support_mode())
	if hud != null and hud.has_method(&"apply_accessibility"):
		hud.call(&"apply_accessibility", interface)
	if is_instance_valid(_audio_caption_feed):
		_audio_caption_feed.configure(interface)
	get_tree().call_group(
		&"reduced_motion_consumers", &"set_reduced_motion",
		bool(interface.get("reduced_motion", false))
	)
	var touch_values := _effective_touch_control_values()
	get_tree().call_group(&"touch_controls", &"configure_touch_controls", touch_values)
	if Profile.has_method(&"set_settings_reference"):
		Profile.call(&"set_settings_reference", SettingsStore.DEFAULT_PATH)
	if not changed_binding_actions.is_empty():
		InputRouter.notify_bindings_changed(changed_binding_actions)
	settings_changed.emit(settings.values.duplicate(true))


func _apply_visual_quality(
	requested_mode: String,
	reduced_particles: bool = false,
	graphics_overrides: Dictionary = {}
) -> void:
	var resolved := resolve_visual_quality_preset(
		requested_mode,
		OS.has_feature("web"),
		reduced_particles,
		graphics_overrides
	)
	var mode := StringName(resolved[&"mode"])
	var render_scale := float(resolved[&"render_scale"])
	var requested_msaa := int(resolved[&"requested_msaa_3d"])
	var effective_msaa := int(resolved[&"effective_msaa_3d"])
	var web_capped := bool(resolved[&"web_capped"])
	var viewport := get_viewport()
	if viewport != null:
		viewport.scaling_3d_scale = render_scale
		viewport.msaa_3d = effective_msaa as Viewport.MSAA
	_visual_quality_snapshot = resolved
	_visual_quality_snapshot[&"applied"] = viewport != null
	refresh_visual_quality()


static func resolve_visual_quality_preset(
	requested_mode: String,
	web_environment: bool = false,
	reduced_particles: bool = false,
	graphics_overrides: Dictionary = {}
) -> Dictionary:
	var mode := StringName(requested_mode.strip_edges().to_upper())
	if not VISUAL_QUALITY_PRESETS.has(mode):
		mode = &"BALANCED"
	var preset := (
		WEB_VISUAL_QUALITY_OVERRIDES[mode]
		if web_environment
		else VISUAL_QUALITY_PRESETS[mode]
	) as Dictionary
	var render_scale := clampf(float(preset.get(&"render_scale", 0.90)), 0.67, 1.0)
	var render_scale_mode := StringName(str(graphics_overrides.get("render_scale", "AUTO")).to_upper())
	if RENDER_SCALE_OVERRIDES.has(render_scale_mode):
		render_scale = float(RENDER_SCALE_OVERRIDES[render_scale_mode])
	var requested_msaa := clampi(int(preset.get(&"msaa_3d", Viewport.MSAA_2X)), Viewport.MSAA_DISABLED, Viewport.MSAA_4X)
	var native_requested_msaa := int((VISUAL_QUALITY_PRESETS[mode] as Dictionary).get(&"msaa_3d", requested_msaa))
	var web_capped := web_environment and (
		not is_equal_approx(render_scale, float((VISUAL_QUALITY_PRESETS[mode] as Dictionary).get(&"render_scale", render_scale)))
		or requested_msaa != native_requested_msaa
	)
	var base_particle_ratio := clampf(float(preset.get(&"particle_ratio", 1.0)), 0.0, 1.0)
	var particle_density := StringName(str(graphics_overrides.get("particle_density", "AUTO")).to_upper())
	var selected_particle_ratio := (
		float(PARTICLE_DENSITY_OVERRIDES[particle_density])
		if PARTICLE_DENSITY_OVERRIDES.has(particle_density)
		else base_particle_ratio
	)
	var particle_ratio := (
		minf(selected_particle_ratio, REDUCED_PARTICLE_RATIO)
		if reduced_particles
		else selected_particle_ratio
	)
	var weather_effects := StringName(str(graphics_overrides.get("weather_effects", "AUTO")).to_upper())
	var selected_weather_ratio := (
		float(WEATHER_EFFECT_OVERRIDES[weather_effects])
		if WEATHER_EFFECT_OVERRIDES.has(weather_effects)
		else selected_particle_ratio
	)
	var shadow_quality := StringName(str(graphics_overrides.get("shadow_quality", "AUTO")).to_upper())
	if shadow_quality not in [&"AUTO", &"OFF", &"SHORT", &"FULL"]:
		shadow_quality = &"AUTO"
	return {
		&"mode": mode,
		&"render_scale": render_scale,
		&"render_scale_mode": render_scale_mode if RENDER_SCALE_OVERRIDES.has(render_scale_mode) else &"AUTO",
		&"requested_msaa_3d": native_requested_msaa,
		&"effective_msaa_3d": requested_msaa,
		&"web_capped": web_capped,
		&"web_environment": web_environment,
		&"shadow_distance": float(preset.get(&"shadow_distance", -1.0)),
		&"shadow_quality": shadow_quality,
		&"base_particle_ratio": base_particle_ratio,
		&"particle_density": particle_density if PARTICLE_DENSITY_OVERRIDES.has(particle_density) else &"AUTO",
		&"reduced_particles": reduced_particles,
		&"particle_ratio": particle_ratio,
		&"weather_effects": weather_effects if WEATHER_EFFECT_OVERRIDES.has(weather_effects) else &"AUTO",
		&"weather_particle_ratio": minf(particle_ratio, selected_weather_ratio),
	}


func refresh_visual_quality(scene_root: Node = null) -> void:
	## Reapply the current scene budget after a streamed district is attached.
	## Original authored values live in metadata, so switching presets is lossless.
	var root := scene_root if scene_root != null else get_tree().current_scene
	if root == null or _visual_quality_snapshot.is_empty():
		return
	apply_visual_quality_to_scene(root, _visual_quality_snapshot)


static func apply_visual_quality_to_scene(scene_root: Node, resolved: Dictionary) -> void:
	if scene_root == null:
		return
	var web_environment := bool(resolved.get(&"web_environment", false))
	var mode := StringName(resolved.get(&"mode", &"BALANCED"))
	var shadow_distance := float(resolved.get(&"shadow_distance", -1.0))
	var shadow_quality := StringName(resolved.get(&"shadow_quality", &"AUTO"))
	for raw_light: Node in scene_root.find_children("*", "DirectionalLight3D", true, false):
		var light := raw_light as DirectionalLight3D
		if light == null:
			continue
		if not light.has_meta(QUALITY_BASE_SHADOW_ENABLED_META):
			light.set_meta(QUALITY_BASE_SHADOW_ENABLED_META, light.shadow_enabled)
			light.set_meta(QUALITY_BASE_SHADOW_DISTANCE_META, light.directional_shadow_max_distance)
			light.set_meta(QUALITY_BASE_SHADOW_MODE_META, int(light.directional_shadow_mode))
		var authored_enabled := bool(light.get_meta(QUALITY_BASE_SHADOW_ENABLED_META, false))
		var authored_distance := float(light.get_meta(QUALITY_BASE_SHADOW_DISTANCE_META, light.directional_shadow_max_distance))
		var authored_mode := int(light.get_meta(QUALITY_BASE_SHADOW_MODE_META, light.directional_shadow_mode))
		if shadow_quality == &"OFF":
			light.shadow_enabled = false
		elif shadow_quality == &"SHORT":
			light.shadow_enabled = authored_enabled
			if light.shadow_enabled:
				light.directional_shadow_max_distance = minf(authored_distance, SHORT_SHADOW_DISTANCE)
				light.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS
		elif shadow_quality == &"FULL":
			light.shadow_enabled = authored_enabled
			if light.shadow_enabled:
				light.directional_shadow_max_distance = minf(authored_distance, 220.0) if web_environment else authored_distance
				light.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS if web_environment else authored_mode as DirectionalLight3D.ShadowMode
		elif web_environment:
			light.shadow_enabled = authored_enabled and mode != &"PERFORMANCE"
			if light.shadow_enabled:
				light.directional_shadow_max_distance = minf(authored_distance, shadow_distance)
				light.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS
		else:
			light.shadow_enabled = authored_enabled
			if light.shadow_enabled:
				if mode == &"PERFORMANCE":
					light.directional_shadow_max_distance = minf(authored_distance, 140.0)
					light.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS
				elif mode == &"BALANCED":
					light.directional_shadow_max_distance = minf(authored_distance, 260.0)
					light.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS
				else:
					light.directional_shadow_max_distance = authored_distance
					light.directional_shadow_mode = authored_mode as DirectionalLight3D.ShadowMode
	var enable_glow := mode != &"PERFORMANCE" and not bool(resolved.get(&"reduced_particles", false))
	for raw_env: Node in scene_root.find_children("*", "WorldEnvironment", true, false):
		var world_env := raw_env as WorldEnvironment
		if world_env == null or world_env.environment == null:
			continue
		if not world_env.has_meta(&"_authored_glow_enabled"):
			world_env.set_meta(&"_authored_glow_enabled", world_env.environment.glow_enabled)
		world_env.environment.glow_enabled = (
			bool(world_env.get_meta(&"_authored_glow_enabled", false)) and enable_glow
		)

	var particle_ratio := float(resolved.get(&"particle_ratio", 1.0))
	var weather_particle_ratio := float(resolved.get(&"weather_particle_ratio", particle_ratio))
	for raw_particles: Node in scene_root.find_children("*", "GPUParticles3D", true, false):
		var particles := raw_particles as GPUParticles3D
		if particles != null:
			particles.amount_ratio = weather_particle_ratio if particles.is_in_group(&"weather_effects") else particle_ratio


func get_visual_quality_snapshot() -> Dictionary:
	var snapshot := _visual_quality_snapshot.duplicate(true)
	var viewport := get_viewport()
	if viewport != null:
		snapshot[&"viewport_render_scale"] = viewport.scaling_3d_scale
		snapshot[&"viewport_msaa_3d"] = int(viewport.msaa_3d)
	return snapshot


func get_audio_caption_snapshot() -> Dictionary:
	return (
		_audio_caption_feed.get_snapshot()
		if is_instance_valid(_audio_caption_feed)
		else {}
	)


func _set_bus_volume(bus_name: StringName, linear: float) -> void:
	var index := AudioServer.get_bus_index(bus_name)
	if index >= 0:
		var clamped := clampf(linear, 0.0, 1.0)
		AudioServer.set_bus_mute(index, is_zero_approx(clamped))
		AudioServer.set_bus_volume_db(index, linear_to_db(maxf(clamped, 0.0001)))


func _build_settings_overlay() -> void:
	_settings_layer = CanvasLayer.new()
	_settings_layer.layer = 80
	add_child(_settings_layer)
	_settings_backdrop = ColorRect.new()
	_settings_backdrop.color = Color(0.004, 0.008, 0.012, 0.78)
	_settings_backdrop.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_settings_backdrop.mouse_filter = Control.MOUSE_FILTER_STOP
	_settings_layer.add_child(_settings_backdrop)

	_settings_panel = PanelContainer.new()
	_settings_panel.name = "ProductionSettings"
	_settings_panel.add_theme_stylebox_override(&"panel", _settings_panel_style())
	_settings_panel.set_anchors_preset(Control.PRESET_CENTER)
	_settings_panel.offset_left = -540.0
	_settings_panel.offset_right = 540.0
	_settings_panel.offset_top = -380.0
	_settings_panel.offset_bottom = 380.0
	_settings_panel.mouse_filter = Control.MOUSE_FILTER_STOP
	_settings_layer.add_child(_settings_panel)

	var margin := MarginContainer.new()
	margin.add_theme_constant_override(&"margin_left", 34)
	margin.add_theme_constant_override(&"margin_right", 34)
	margin.add_theme_constant_override(&"margin_top", 26)
	margin.add_theme_constant_override(&"margin_bottom", 24)
	_settings_panel.add_child(margin)
	var stack := VBoxContainer.new()
	stack.add_theme_constant_override(&"separation", 10)
	margin.add_child(stack)

	var header := HBoxContainer.new()
	header.add_theme_constant_override(&"separation", 18)
	stack.add_child(header)
	_settings_title = Label.new()
	_settings_title.text = "RACE SETTINGS"
	_settings_title.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_settings_title.add_theme_font_size_override(&"font_size", 30)
	_settings_title.add_theme_color_override(&"font_color", Color("f7e5b2"))
	header.add_child(_settings_title)
	_settings_page_label = Label.new()
	_settings_page_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	_settings_page_label.clip_text = true
	_settings_page_label.add_theme_font_size_override(&"font_size", 17)
	_settings_page_label.add_theme_color_override(&"font_color", Color("56d6ff"))
	header.add_child(_settings_page_label)
	_settings_close_button = Button.new()
	_settings_close_button.name = "SettingsCloseButton"
	_settings_close_button.text = "CLOSE  ×"
	_settings_close_button.custom_minimum_size = Vector2(112.0, 48.0)
	_settings_close_button.focus_mode = Control.FOCUS_NONE
	_settings_close_button.tooltip_text = "Close settings"
	_settings_close_button.add_theme_font_size_override(&"font_size", 16)
	_settings_close_button.add_theme_color_override(&"font_color", Color("f7e5b2"))
	_settings_close_button.add_theme_stylebox_override(&"normal", _settings_row_style(false))
	_settings_close_button.add_theme_stylebox_override(&"hover", _settings_row_style(true))
	_settings_close_button.add_theme_stylebox_override(&"pressed", _settings_row_style(true, true))
	_settings_close_button.pressed.connect(_toggle_settings)
	header.add_child(_settings_close_button)

	var rule := ColorRect.new()
	rule.color = Color("ffb52d")
	rule.custom_minimum_size = Vector2(0.0, 3.0)
	stack.add_child(rule)
	var tabs := HBoxContainer.new()
	tabs.add_theme_constant_override(&"separation", 8)
	stack.add_child(tabs)
	for page_index: int in SETTINGS_PAGE_IDS.size():
		var tab := Button.new()
		tab.text = String(SETTINGS_PAGE_IDS[page_index])
		tab.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		tab.custom_minimum_size = Vector2(0.0, 42.0)
		tab.clip_text = true
		tab.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
		tab.focus_mode = Control.FOCUS_NONE
		tab.pressed.connect(_on_settings_tab_pressed.bind(page_index))
		tabs.add_child(tab)
		_settings_tab_buttons.append(tab)

	_settings_scroll = ScrollContainer.new()
	_settings_scroll.name = "SettingsRowsScroll"
	_settings_scroll.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_settings_scroll.size_flags_vertical = Control.SIZE_EXPAND_FILL
	_settings_scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	_settings_scroll.custom_minimum_size = Vector2(0.0, 490.0)
	_settings_scroll.follow_focus = true
	stack.add_child(_settings_scroll)
	_settings_rows = VBoxContainer.new()
	_settings_rows.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_settings_rows.add_theme_constant_override(&"separation", 5)
	_settings_scroll.add_child(_settings_rows)

	_settings_status_label = Label.new()
	_settings_status_label.custom_minimum_size = Vector2(0.0, 32.0)
	_settings_status_label.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_settings_status_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_settings_status_label.add_theme_font_size_override(&"font_size", 17)
	_settings_status_label.add_theme_color_override(&"font_color", Color("56d6ff"))
	stack.add_child(_settings_status_label)
	_settings_footer_label = Label.new()
	_settings_footer_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_settings_footer_label.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_settings_footer_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_settings_footer_label.add_theme_font_size_override(&"font_size", 14)
	_settings_footer_label.add_theme_color_override(&"font_color", Color("9dabb4"))
	stack.add_child(_settings_footer_label)

	_settings_backdrop.visible = false
	_settings_panel.visible = false


func _build_save_feedback_overlay() -> void:
	_save_feedback_layer = CanvasLayer.new()
	_save_feedback_layer.layer = 95
	add_child(_save_feedback_layer)
	_save_feedback_panel = PanelContainer.new()
	_save_feedback_panel.name = "SaveFeedback"
	_save_feedback_panel.set_anchors_preset(Control.PRESET_CENTER_TOP)
	_save_feedback_panel.offset_left = -270.0
	_save_feedback_panel.offset_right = 270.0
	_save_feedback_panel.offset_top = 24.0
	_save_feedback_panel.offset_bottom = 80.0
	_save_feedback_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var panel_style := StyleBoxFlat.new()
	panel_style.bg_color = Color(0.025, 0.035, 0.04, 0.96)
	panel_style.border_color = Color("56d6ff")
	panel_style.set_border_width_all(2)
	panel_style.corner_radius_top_left = 7
	panel_style.corner_radius_top_right = 7
	panel_style.corner_radius_bottom_left = 7
	panel_style.corner_radius_bottom_right = 7
	panel_style.content_margin_left = 20.0
	panel_style.content_margin_right = 20.0
	panel_style.content_margin_top = 11.0
	panel_style.content_margin_bottom = 11.0
	_save_feedback_panel.add_theme_stylebox_override(&"panel", panel_style)
	_save_feedback_layer.add_child(_save_feedback_panel)
	_save_feedback_label = Label.new()
	_save_feedback_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_save_feedback_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_save_feedback_label.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
	_save_feedback_label.add_theme_font_size_override(&"font_size", 18)
	_save_feedback_label.add_theme_color_override(&"font_color", Color("f7e5b2"))
	_save_feedback_panel.add_child(_save_feedback_label)
	_save_feedback_panel.visible = false


func _on_save_lifecycle_changed(snapshot: Dictionary) -> void:
	if _save_feedback_panel == null or _save_feedback_label == null:
		return
	_save_feedback_generation += 1
	var generation := _save_feedback_generation
	var state := StringName(snapshot.get(&"state", &"IDLE"))
	var context := str(snapshot.get(&"context", "PROGRESS")).strip_edges().to_upper()
	_save_feedback_state = state
	_save_feedback_context = context
	var prefix := ""
	var accent := Color("56d6ff")
	var hold_seconds := 0.0
	match state:
		&"SAVING":
			prefix = "SAVING"
		&"SAVED":
			prefix = "SAVED"
			accent = Color("8ee59b")
			hold_seconds = 2.2
		&"RECOVERED":
			prefix = "RECOVERED"
			accent = Color("ffb52d")
			hold_seconds = 5.0
		&"FAILED":
			prefix = "SAVE FAILED"
			accent = Color("ff6b5f")
			hold_seconds = 6.0
		_:
			_save_feedback_panel.visible = false
			return
	_save_feedback_label.text = "[%s]  //  %s" % [prefix, context]
	_save_feedback_label.add_theme_color_override(&"font_color", accent)
	var panel_style := _save_feedback_panel.get_theme_stylebox(&"panel") as StyleBoxFlat
	if panel_style != null:
		panel_style.border_color = accent
	_save_feedback_panel.visible = true
	if hold_seconds <= 0.0:
		return
	await get_tree().create_timer(hold_seconds, true, false, true).timeout
	if generation == _save_feedback_generation and _save_feedback_state != &"SAVING":
		_save_feedback_panel.visible = false


func get_save_feedback_snapshot() -> Dictionary:
	return {
		&"state": _save_feedback_state,
		&"context": _save_feedback_context,
		&"visible": is_instance_valid(_save_feedback_panel) and _save_feedback_panel.visible,
		&"text": _save_feedback_label.text if is_instance_valid(_save_feedback_label) else "",
		&"panel_rect": _save_feedback_panel.get_global_rect() if is_instance_valid(_save_feedback_panel) else Rect2(),
		&"lifecycle": SaveLifecycle.get_snapshot(),
	}


func _toggle_settings() -> void:
	_settings_open = not _settings_open
	_settings_panel.visible = _settings_open
	_settings_backdrop.visible = _settings_open
	if _settings_open:
		_settings_saved_tree_paused = get_tree().paused
		_settings_saved_controls_enabled = is_instance_valid(bike) and bool(bike.controls_enabled)
		get_tree().paused = true
		if is_instance_valid(bike):
			bike.set_controls_enabled(false)
		_capture_action = &""
		_settings_message = ""
		_refresh_settings_text()
	else:
		get_tree().paused = _settings_saved_tree_paused
		if is_instance_valid(bike):
			bike.set_controls_enabled(_settings_saved_controls_enabled)
	_refresh_hud_input_ownership()
	settings_visibility_changed.emit(_settings_open)
	_emit_interface_feedback(&"CONFIRM" if _settings_open else &"CANCEL", &"SETTINGS_VISIBILITY")


func _handle_settings_input(event: InputEvent) -> void:
	if not _capture_action.is_empty():
		if _is_binding_capture_cancel(event):
			_capture_action = &""
			_settings_message = "BINDING CANCELLED"
			_refresh_settings_text()
			_emit_interface_feedback(&"CANCEL", &"SETTINGS_BINDING")
			get_viewport().set_input_as_handled()
			return
		var captured := _capturable_binding_event(event)
		if captured != null:
			_commit_captured_binding(_capture_action, captured)
			get_viewport().set_input_as_handled()
		return
	var navigation := &""
	if _is_settings_safety_close(event) and not event.is_echo():
		navigation = &"CLOSE"
	elif event.is_action_pressed(InputRouter.EVENT_PREVIOUS, true):
		navigation = &"UP"
	elif event.is_action_pressed(InputRouter.EVENT_NEXT, true):
		navigation = &"DOWN"
	elif event.is_action_pressed(InputRouter.MENU_LEFT, true):
		navigation = &"LEFT"
	elif event.is_action_pressed(InputRouter.MENU_RIGHT, true):
		navigation = &"RIGHT"
	elif event.is_action_pressed(InputRouter.PAGE_PREVIOUS, true):
		navigation = &"PAGE_PREVIOUS"
	elif event.is_action_pressed(InputRouter.PAGE_NEXT, true):
		navigation = &"PAGE_NEXT"
	elif event.is_action_pressed(InputRouter.CONFIRM) and not event.is_echo():
		navigation = &"CONFIRM"
	elif event.is_action_pressed(InputRouter.RESET_SETTING) and not event.is_echo():
		navigation = &"RESET_ITEM"
	elif event.is_action_pressed(InputRouter.RESET_ALL_SETTINGS) and not event.is_echo():
		navigation = &"RESET_ALL"
	if navigation.is_empty():
		return
	match navigation:
		&"UP":
			_move_settings_selection(-1)
			_emit_interface_feedback(&"NAVIGATE", &"SETTINGS_SELECTION")
		&"DOWN":
			_move_settings_selection(1)
			_emit_interface_feedback(&"NAVIGATE", &"SETTINGS_SELECTION")
		&"LEFT":
			_adjust_setting(-1)
			_emit_interface_feedback(&"NAVIGATE", &"SETTINGS_VALUE")
		&"RIGHT":
			_adjust_setting(1)
			_emit_interface_feedback(&"NAVIGATE", &"SETTINGS_VALUE")
		&"CONFIRM":
			_activate_settings_item()
			_emit_interface_feedback(&"CONFIRM", &"SETTINGS_ACTIVATE")
		&"PAGE_PREVIOUS":
			_change_settings_page(-1)
			_emit_interface_feedback(&"NAVIGATE", &"SETTINGS_PAGE")
		&"PAGE_NEXT":
			_change_settings_page(1)
			_emit_interface_feedback(&"NAVIGATE", &"SETTINGS_PAGE")
		&"RESET_ITEM":
			_reset_selected_setting()
			_emit_interface_feedback(&"CONFIRM", &"SETTINGS_RESET")
		&"RESET_ALL":
			_reset_all_settings()
			_emit_interface_feedback(&"CONFIRM", &"SETTINGS_RESET_ALL")
		&"CLOSE": _toggle_settings()
	_refresh_settings_text()
	get_viewport().set_input_as_handled()


func _adjust_setting(direction: int) -> void:
	if direction == 0 or _settings_items.is_empty():
		return
	var item := _settings_items[clampi(_settings_index, 0, _settings_items.size() - 1)]
	if StringName(item.get(&"kind", &"VALUE")) != &"VALUE":
		_settings_message = "PRESS %s TO CHANGE THIS ITEM" % InputRouter.get_action_label(
			InputRouter.CONFIRM, InputRouter.input_mode, 2
		)
		return
	var section := StringName(item.get(&"section", &""))
	var key := StringName(item.get(&"key", &""))
	var value_type := StringName(item.get(&"value_type", &"FLOAT"))
	var changed := false
	if section == &"profile_assists":
		if key == &"preset":
			var preset_options: Array = item.get(&"options", []) as Array
			var preset_index := preset_options.find(Profile.assist_mode)
			changed = (
				not preset_options.is_empty()
				and Profile.set_assist_preset(
					preset_options[wrapi(preset_index + direction, 0, preset_options.size())]
				)
			)
		else:
			changed = Profile.set_assist_value(
				key,
				Profile.get_assist_value(key) + float(item.get(&"step", 0.05)) * direction
			)
		if changed:
			_settings_message = (
				"%s SAVED  //  APPLIES NEXT EVENT" % str(item.get(&"label", "ASSIST"))
				if _has_active_race_session()
				else "%s UPDATED  //  %s" % [
					str(item.get(&"label", "ASSIST")),
					Profile.get_assist_summary(),
				]
			)
		return
	match value_type:
		&"BOOL":
			changed = settings.set_value(section, key, not bool(settings.get_value(section, key, false)))
		&"ENUM":
			var options: Array = item.get(&"options", []) as Array
			if not options.is_empty():
				var current_index := options.find(settings.get_value(section, key, options[0]))
				changed = settings.set_value(section, key, options[wrapi(current_index + direction, 0, options.size())])
		_:
			var current := float(settings.get_value(section, key, item.get(&"default", 0.0)))
			changed = settings.set_value(section, key, current + float(item.get(&"step", 0.1)) * direction)
	if changed:
		if (
			section == &"controls"
			and key in InputRouter.CONTROL_RESPONSE_KEYS
			and has_activity_control_response_override()
		):
			_settings_message = "%s SAVED  //  APPLIES NEXT EVENT" % str(
				item.get(&"label", "CONTROL RESPONSE")
			)
		elif section == &"gameplay" and key == &"race_difficulty" and _has_active_race_session():
			# RaceSessionConfig and its run signature are immutable once the event is
			# composed. Persist the selection now and state its safe activation point.
			_settings_message = "RACE DIFFICULTY SAVED  //  APPLIES NEXT EVENT"
		elif (
			section == &"gameplay"
			and key == &"transmission_mode"
			and has_activity_transmission_override()
		):
			_settings_message = (
				"TRANSMISSION PREFERENCE SAVED  //  LESSON STAYS MANUAL"
				if is_activity_transmission_forced()
				else "TRANSMISSION SAVED  //  APPLIES NEXT EVENT"
			)
		elif (
			section == &"gameplay"
			and key == &"crash_support_mode"
			and has_activity_crash_support_override()
		):
			_settings_message = (
				"CRASH SUPPORT: ASSISTED  //  LESS DAMAGE + FASTER TIP RECOVERY  //  APPLIES NEXT EVENT"
				if get_preferred_crash_support_mode() == CRASH_SUPPORT_POLICY.ASSISTED
				else "CRASH SUPPORT: STANDARD  //  STANDARD DAMAGE + RECOVERY  //  APPLIES NEXT EVENT"
			)
		else:
			_settings_message = "%s UPDATED" % str(item.get(&"label", "SETTING"))
		settings.save_to_disk()
		_apply_settings()


func _has_active_race_session() -> bool:
	return race != null and race.state != RaceController.State.WAITING


func _refresh_settings_text() -> void:
	if _settings_rows == null:
		return
	_settings_items = _settings_items_for_page(SETTINGS_PAGE_IDS[_settings_page_index])
	_settings_index = clampi(_settings_index, 0, maxi(_settings_items.size() - 1, 0))
	for child: Node in _settings_rows.get_children():
		_settings_rows.remove_child(child)
		child.queue_free()
	_settings_row_buttons.clear()
	var text_scale := float(settings.get_value(&"interface", &"text_scale", 1.0))
	var touch_targets := _use_touch_settings_targets()
	var row_height := 112.0 if touch_targets else maxf(42.0, ceilf(28.0 + 14.0 * text_scale))
	var adjust_width := 112.0 if touch_targets else maxf(50.0, ceilf(38.0 * text_scale))
	_settings_scroll.custom_minimum_size.y = 300.0 if touch_targets else 490.0
	if is_instance_valid(_settings_close_button):
		_settings_close_button.custom_minimum_size = Vector2(176.0, 112.0) if touch_targets else Vector2(112.0, 48.0)
		_settings_close_button.add_theme_font_size_override(&"font_size", 24 if touch_targets else 16)
	for index: int in _settings_items.size():
		var item := _settings_items[index]
		var row_line := HBoxContainer.new()
		row_line.name = "SettingLine%02d" % index
		row_line.custom_minimum_size = Vector2(0.0, row_height)
		row_line.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		row_line.add_theme_constant_override(&"separation", 6)
		_settings_rows.add_child(row_line)
		var kind := StringName(item.get(&"kind", &"VALUE"))
		var value_type := StringName(item.get(&"value_type", &"FLOAT"))
		var bidirectional := kind == &"VALUE" and value_type != &"BOOL"
		if bidirectional:
			var decrement := _make_settings_adjust_button("-", index, -1, row_height, adjust_width, text_scale)
			row_line.add_child(decrement)
		var row := Button.new()
		row.name = "SettingRow%02d" % index
		row.text = "%s    %s" % [str(item.get(&"label", "SETTING")), _setting_value_text(item)]
		row.alignment = HORIZONTAL_ALIGNMENT_LEFT
		row.clip_text = true
		row.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
		row.custom_minimum_size = Vector2(0.0, row_height)
		row.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		row.focus_mode = Control.FOCUS_NONE
		row.add_theme_font_size_override(&"font_size", maxi(roundi(17.0 * text_scale), 24 if touch_targets else 14))
		row.add_theme_color_override(&"font_color", Color("f7e5b2") if index == _settings_index else Color("b8c4ca"))
		row.add_theme_stylebox_override(&"normal", _settings_row_style(index == _settings_index))
		row.add_theme_stylebox_override(&"hover", _settings_row_style(true))
		row.add_theme_stylebox_override(&"pressed", _settings_row_style(true, true))
		row.pressed.connect(_on_settings_row_pressed.bind(index))
		row.mouse_entered.connect(_on_settings_row_hovered.bind(index))
		row_line.add_child(row)
		_settings_row_buttons.append(row)
		if bidirectional:
			var increment := _make_settings_adjust_button("+", index, 1, row_height, adjust_width, text_scale)
			row_line.add_child(increment)
	for page_index: int in _settings_tab_buttons.size():
		var active := page_index == _settings_page_index
		var tab := _settings_tab_buttons[page_index]
		tab.custom_minimum_size.y = 112.0 if touch_targets else 42.0
		tab.add_theme_font_size_override(&"font_size", 22 if touch_targets else 16)
		tab.add_theme_color_override(&"font_color", Color("16191b") if active else Color("9dabb4"))
		tab.add_theme_stylebox_override(&"normal", _settings_tab_style(active))
		tab.add_theme_stylebox_override(&"hover", _settings_tab_style(true))
	_settings_page_label.text = "%s  //  %d / %d" % [String(SETTINGS_PAGE_IDS[_settings_page_index]), _settings_page_index + 1, SETTINGS_PAGE_IDS.size()]
	var daily := get_daily_challenge()
	if not _capture_action.is_empty():
		_settings_status_label.text = "LISTENING FOR %s  //  PRESS A KEY, MOUSE BUTTON, OR GAMEPAD CONTROL  //  ESC / B CANCEL" % _action_display_name(_capture_action)
		_settings_status_label.add_theme_color_override(&"font_color", Color("ffb52d"))
	elif not _settings_message.is_empty():
		_settings_status_label.text = _settings_message
		_settings_status_label.add_theme_color_override(&"font_color", Color("56d6ff"))
	else:
		_settings_status_label.text = "DAILY  //  %s  //  %s  //  %s REMAINING" % [
			str(daily.get("track_id", "QUARRY")).replace("_", " "),
			str(daily.get("format", "SPRINT")).replace("_", " "),
			_format_challenge_remaining(int(daily.get("ends_unix", 0))),
		]
		_settings_status_label.add_theme_color_override(&"font_color", Color("56d6ff"))
	_settings_footer_label.text = _settings_footer_text()
	_queue_settings_selection_visibility()


func _settings_footer_text() -> String:
	var mode := InputRouter.input_mode
	if mode == InputRouter.INPUT_MODE_TOUCH:
		return "TAP TABS + ROWS TO SELECT    //    - / + ADJUST    //    CLOSE BUTTON EXITS"
	var close_label := InputRouter.get_action_label(InputRouter.OPEN_SETTINGS, mode, 2)
	var safety_label := "B" if mode == InputRouter.INPUT_MODE_GAMEPAD else "ESC"
	if close_label == "UNBOUND":
		close_label = safety_label
	elif not close_label.contains(safety_label):
		close_label = "%s / %s" % [close_label, safety_label]
	return "%s TABS  //  %s SELECT  //  %s ADJUST  //  %s CHANGE  //  %s RESET  //  %s RESET ALL  //  %s CLOSE" % [
		InputRouter.get_action_pair_label(InputRouter.PAGE_PREVIOUS, InputRouter.PAGE_NEXT, mode),
		InputRouter.get_action_pair_label(InputRouter.EVENT_PREVIOUS, InputRouter.EVENT_NEXT, mode),
		InputRouter.get_action_pair_label(InputRouter.MENU_LEFT, InputRouter.MENU_RIGHT, mode),
		InputRouter.get_action_label(InputRouter.CONFIRM, mode, 2),
		InputRouter.get_action_label(InputRouter.RESET_SETTING, mode, 2),
		InputRouter.get_action_label(InputRouter.RESET_ALL_SETTINGS, mode, 2),
		close_label,
	]


func _use_touch_settings_targets() -> bool:
	return InputRouter.input_mode == InputRouter.INPUT_MODE_TOUCH or DisplayServer.is_touchscreen_available()


func _make_settings_adjust_button(
	label: String,
	row_index: int,
	direction: int,
	row_height: float,
	button_width: float,
	text_scale: float
) -> Button:
	var button := Button.new()
	button.name = "%s%02d" % ["SettingDecrease" if direction < 0 else "SettingIncrease", row_index]
	button.text = label
	button.tooltip_text = "%s %s" % ["Decrease" if direction < 0 else "Increase", str(_settings_items[row_index].get(&"label", "setting")).to_lower()]
	button.custom_minimum_size = Vector2(button_width, row_height)
	button.focus_mode = Control.FOCUS_NONE
	button.add_theme_font_size_override(
		&"font_size",
		maxi(roundi(20.0 * text_scale), 28 if _use_touch_settings_targets() else 16)
	)
	button.add_theme_color_override(&"font_color", Color("f7e5b2"))
	button.add_theme_stylebox_override(&"normal", _settings_row_style(false))
	button.add_theme_stylebox_override(&"hover", _settings_row_style(true))
	button.add_theme_stylebox_override(&"pressed", _settings_row_style(true, true))
	button.pressed.connect(_on_settings_adjust_pressed.bind(row_index, direction))
	button.mouse_entered.connect(_on_settings_row_hovered.bind(row_index))
	return button


func _binding_text(action: StringName) -> String:
	return InputRouter.get_action_label(action, InputRouter.INPUT_MODE_ANY, 3)


func _settings_items_for_page(page_id: StringName) -> Array[Dictionary]:
	var items: Array[Dictionary] = []
	match page_id:
		&"AUDIO":
			items.assign([
				_value_item("MASTER VOLUME", &"audio", &"master_volume", &"PERCENT", 0.05, 1.0),
				_value_item("MUSIC VOLUME", &"audio", &"music_volume", &"PERCENT", 0.05, 0.72),
				_value_item("ENGINE VOLUME", &"audio", &"engine_volume", &"PERCENT", 0.05, 1.0),
				_value_item("EFFECTS VOLUME", &"audio", &"effects_volume", &"PERCENT", 0.05, 0.9),
				_value_item("COMMENTARY VOLUME", &"audio", &"commentary_volume", &"PERCENT", 0.05, 0.8),
				_value_item("CROWD VOLUME", &"audio", &"crowd_volume", &"PERCENT", 0.05, 0.8),
				_value_item("INTERFACE VOLUME", &"audio", &"interface_volume", &"PERCENT", 0.05, 0.9),
			])
		&"RIDE":
			items.assign([
				_value_item("STEERING DEADZONE", &"controls", &"steering_deadzone", &"PERCENT", 0.01, 0.12),
				_value_item("THROTTLE DEADZONE", &"controls", &"throttle_deadzone", &"PERCENT", 0.01, 0.05),
				_value_item("BRAKE DEADZONE", &"controls", &"brake_deadzone", &"PERCENT", 0.01, 0.05),
				_value_item("STEERING SENSITIVITY", &"controls", &"steering_sensitivity", &"DECIMAL", 0.05, 1.0),
				_value_item("RIDER LEAN SENSITIVITY", &"controls", &"lean_sensitivity", &"DECIMAL", 0.05, 1.0),
				_value_item("AIR CONTROL SENSITIVITY", &"controls", &"air_control_sensitivity", &"DECIMAL", 0.05, 1.0),
				_enum_item("PRELOAD INPUT", &"controls", &"preload_behavior", SettingsStore.PRELOAD_BEHAVIOR_MODES),
				_value_item("STEERING RESPONSE CURVE", &"controls", &"steering_curve", &"DECIMAL", 0.05, 1.35),
				_enum_item("RACE DIFFICULTY", &"gameplay", &"race_difficulty", SettingsStore.RACE_DIFFICULTY_MODES),
				_enum_item("TRANSMISSION", &"gameplay", &"transmission_mode", SettingsStore.TRANSMISSION_MODES),
				_value_item("HAPTICS", &"feedback", &"haptics_enabled", &"BOOL", 1.0, true),
				_value_item("HAPTIC STRENGTH", &"feedback", &"haptics_intensity", &"PERCENT", 0.05, 0.8),
			])
		&"ASSISTS":
			items.assign([
				{
					&"kind": &"VALUE",
					&"label": "QUICK PRESET",
					&"section": &"profile_assists",
					&"key": &"preset",
					&"display": &"ENUM",
					&"value_type": &"ENUM",
					&"options": RIDING_ASSIST_CONFIG.PRESET_ORDER.duplicate(),
				},
				_profile_assist_item(&"steering"),
				_profile_assist_item(&"braking"),
				_profile_assist_item(&"landing"),
				_profile_assist_item(&"traction"),
				_profile_assist_item(&"balance"),
			])
		&"GRAPHICS":
			items.assign([
				_enum_item("VISUAL QUALITY PRESET", &"graphics", &"visual_quality", SettingsStore.VISUAL_QUALITY_MODES),
				_enum_item("3D RENDER RESOLUTION", &"graphics", &"render_scale", SettingsStore.RENDER_SCALE_MODES),
				_enum_item("DIRECTIONAL SHADOWS", &"graphics", &"shadow_quality", SettingsStore.SHADOW_QUALITY_MODES),
				_enum_item("EFFECT DENSITY", &"graphics", &"particle_density", SettingsStore.PARTICLE_DENSITY_MODES),
				_enum_item("WEATHER EFFECTS", &"graphics", &"weather_effects", SettingsStore.WEATHER_EFFECT_MODES),
			])
		&"CAMERA":
			items.assign([
				_enum_item("RIDING CAMERA", &"camera", &"mode", SettingsStore.CAMERA_MODES),
				_value_item("CAMERA DISTANCE", &"camera", &"distance_scale", &"PERCENT", 0.05, 1.0),
				_value_item("CAMERA HEIGHT", &"camera", &"height_scale", &"PERCENT", 0.05, 1.0),
				_value_item("CAMERA STIFFNESS", &"camera", &"stiffness_scale", &"PERCENT", 0.05, 1.0),
				_value_item("PHOTO LOOK SENSITIVITY", &"camera", &"look_sensitivity", &"DECIMAL", 0.05, 1.0),
				_value_item("FIELD OF VIEW", &"camera", &"fov_degrees", &"DEGREES", 2.0, 78.0),
				_value_item("CAMERA IMPACT + SHAKE", &"camera", &"shake_intensity", &"PERCENT", 0.05, 0.75),
			])
		&"ACCESS":
			items.assign([
				_enum_item("CRASH SUPPORT", &"gameplay", &"crash_support_mode", SettingsStore.CRASH_SUPPORT_MODES),
				_value_item("TEXT SCALE", &"interface", &"text_scale", &"PERCENT", 0.05, 1.0),
				_enum_item("HUD DETAIL", &"interface", &"hud_detail", SettingsStore.HUD_DETAIL_MODES),
				_value_item("HUD SIZE", &"interface", &"hud_scale", &"PERCENT", 0.05, 1.0),
				_value_item("HUD SAFE AREA", &"interface", &"hud_safe_area", &"PERCENT", 0.05, 0.0),
				_value_item("REDUCED MOTION", &"interface", &"reduced_motion", &"BOOL", 1.0, false),
				_value_item("REDUCED FLASHES", &"interface", &"reduced_flashes", &"BOOL", 1.0, false),
				_value_item("REDUCED PARTICLES", &"interface", &"reduced_particles", &"BOOL", 1.0, false),
				_value_item("HIGH CONTRAST HUD", &"interface", &"high_contrast", &"BOOL", 1.0, false),
				_enum_item("COLOR-SAFE MODE", &"interface", &"color_safe_mode", SettingsStore.COLOR_SAFE_MODES),
				_enum_item("SPEED UNITS", &"interface", &"units", SettingsStore.UNIT_MODES),
				_enum_item("AUDIO CAPTIONS", &"interface", &"caption_detail", SettingsStore.CAPTION_DETAIL_MODES),
				_value_item("CAPTION SIZE", &"interface", &"caption_scale", &"PERCENT", 0.10, 1.0),
				_enum_item("CAPTION BACKGROUND", &"interface", &"caption_style", SettingsStore.CAPTION_STYLE_MODES),
				{&"kind": &"COMMAND", &"command": &"RESET_ALL", &"label": "RESTORE ALL DEFAULTS"},
			])
		&"INPUT":
			items.assign([
				_enum_item("TOUCH CONTROLS", &"controls", &"touch_controls", SettingsStore.TOUCH_CONTROL_MODES),
				_enum_item("TOUCH HANDEDNESS", &"controls", &"touch_handedness", SettingsStore.TOUCH_HANDEDNESS_MODES),
				_value_item("TOUCH CONTROL SIZE", &"controls", &"touch_control_scale", &"PERCENT", 0.05, 1.0),
				_value_item("TOUCH CONTROL OPACITY", &"controls", &"touch_control_opacity", &"PERCENT", 0.05, 0.72),
			])
			var names := {
				&"throttle": "THROTTLE", &"brake": "BRAKE", &"steer_left": "STEER LEFT", &"steer_right": "STEER RIGHT",
				&"lean_forward": "LEAN FORWARD", &"lean_back": "LEAN BACK", &"preload": "PRELOAD / JUMP",
				&"flow_boost": "CONTEXT FLOW", &"racecraft_technique": "CLUTCH / DAB / PUMP",
				&"shift_down": "SHIFT DOWN", &"shift_up": "SHIFT UP",
				&"cycle_camera": "CYCLE RIDING CAMERA",
				&"reset_bike": "RESET BIKE", &"restart_run": "RESTART RUN",
				&"open_garage": "RETURN TO GARAGE", &"pause_game": "PAUSE", &"open_settings": "OPEN SETTINGS",
				&"toggle_replay": "REPLAY", &"toggle_photo_mode": "PHOTO MODE", &"spectator_next": "NEXT SPECTATOR",
				&"garage_left": "GARAGE SETUP LEFT", &"garage_right": "GARAGE SETUP RIGHT", &"confirm_selection": "MENU CONFIRM",
				&"open_workshop": "OPEN WORKSHOP", &"continue_weekend": "CONTINUE WEEKEND",
				&"event_previous": "MENU / RESULT PREVIOUS", &"event_next": "MENU / RESULT NEXT",
				&"repair_bike": "REPAIR BIKE", &"toggle_assist": "TOGGLE ASSIST",
				&"menu_left": "SETTINGS DECREASE", &"menu_right": "SETTINGS INCREASE",
				&"page_previous": "PREVIOUS PAGE", &"page_next": "NEXT PAGE",
				&"reset_setting": "RESET SELECTED SETTING", &"reset_all_settings": "RESET ALL SETTINGS",
				&"results_first": "FIRST RESULT", &"results_last": "LAST RESULT",
				&"photo_forward": "PHOTO MOVE FORWARD", &"photo_back": "PHOTO MOVE BACK",
				&"photo_left": "PHOTO MOVE LEFT", &"photo_right": "PHOTO MOVE RIGHT",
				&"photo_down": "PHOTO MOVE DOWN", &"photo_up": "PHOTO MOVE UP",
				&"photo_look_left": "PHOTO LOOK LEFT", &"photo_look_right": "PHOTO LOOK RIGHT",
				&"photo_look_up": "PHOTO LOOK UP", &"photo_look_down": "PHOTO LOOK DOWN",
			}
			for action: StringName in REBINDABLE_ACTIONS:
				items.append({&"kind": &"BINDING", &"action": action, &"label": str(names.get(action, String(action).replace("_", " ").to_upper()))})
	return items


func _value_item(label: String, section: StringName, key: StringName, display: StringName, step: float, default_value: Variant) -> Dictionary:
	var value_type := display
	if display in [&"PERCENT", &"DECIMAL", &"DEGREES"]:
		value_type = &"FLOAT"
	return {
		&"kind": &"VALUE", &"label": label, &"section": section, &"key": key,
		&"display": display, &"value_type": value_type, &"step": step, &"default": default_value,
	}


func _enum_item(label: String, section: StringName, key: StringName, options: Array) -> Dictionary:
	return {&"kind": &"VALUE", &"label": label, &"section": section, &"key": key, &"display": &"ENUM", &"value_type": &"ENUM", &"options": options.duplicate()}


func _profile_assist_item(channel: StringName) -> Dictionary:
	return {
		&"kind": &"VALUE",
		&"label": RIDING_ASSIST_CONFIG.CHANNEL_LABELS.get(channel, String(channel).to_upper()),
		&"section": &"profile_assists",
		&"key": channel,
		&"display": &"PERCENT",
		&"value_type": &"FLOAT",
		&"step": 0.05,
		&"default": float(RIDING_ASSIST_CONFIG.preset(&"SPORT").get(channel, 0.45)),
	}


func _setting_value_text(item: Dictionary) -> String:
	var kind := StringName(item.get(&"kind", &"VALUE"))
	if kind == &"BINDING":
		return _binding_text(StringName(item.get(&"action", &"")))
	if kind == &"COMMAND":
		return InputRouter.get_action_label(InputRouter.CONFIRM, InputRouter.input_mode, 2)
	var section := StringName(item.get(&"section", &""))
	var key := StringName(item.get(&"key", &""))
	var value: Variant
	if section == &"profile_assists":
		value = Profile.assist_mode if key == &"preset" else Profile.get_assist_value(key)
	else:
		value = settings.get_value(section, key, item.get(&"default", null))
	match StringName(item.get(&"display", &"DECIMAL")):
		&"BOOL": return "ON" if bool(value) else "OFF"
		&"PERCENT": return "%d%%" % roundi(float(value) * 100.0)
		&"DEGREES": return "%.0f DEG" % float(value)
		&"ENUM": return str(value).replace("_", " ")
		_: return "%.2f" % float(value)


func _activate_settings_item() -> void:
	if _settings_items.is_empty():
		return
	var item := _settings_items[clampi(_settings_index, 0, _settings_items.size() - 1)]
	match StringName(item.get(&"kind", &"VALUE")):
		&"BINDING":
			_capture_action = StringName(item.get(&"action", &""))
			_settings_message = ""
		&"COMMAND":
			if StringName(item.get(&"command", &"")) == &"RESET_ALL":
				_reset_all_settings()
		_:
			_adjust_setting(1)


func _move_settings_selection(direction: int) -> void:
	if not _settings_items.is_empty():
		_settings_index = wrapi(_settings_index + direction, 0, _settings_items.size())
		_queue_settings_selection_visibility()


func _change_settings_page(direction: int) -> void:
	_settings_page_index = wrapi(_settings_page_index + direction, 0, SETTINGS_PAGE_IDS.size())
	_settings_index = 0
	_settings_message = ""
	_capture_action = &""
	if _settings_scroll != null:
		_settings_scroll.scroll_vertical = 0


func _on_settings_tab_pressed(page_index: int) -> void:
	_settings_page_index = clampi(page_index, 0, SETTINGS_PAGE_IDS.size() - 1)
	_settings_index = 0
	_settings_message = ""
	if _settings_scroll != null:
		_settings_scroll.scroll_vertical = 0
	_refresh_settings_text()
	_emit_interface_feedback(&"NAVIGATE", &"SETTINGS_PAGE")


func _on_settings_row_pressed(row_index: int) -> void:
	_settings_index = clampi(row_index, 0, maxi(_settings_items.size() - 1, 0))
	_activate_settings_item()
	_refresh_settings_text()
	_emit_interface_feedback(&"CONFIRM", &"SETTINGS_ACTIVATE")


func _on_settings_adjust_pressed(row_index: int, direction: int) -> void:
	_settings_index = clampi(row_index, 0, maxi(_settings_items.size() - 1, 0))
	_adjust_setting(signi(direction))
	_refresh_settings_text()
	_emit_interface_feedback(&"NAVIGATE", &"SETTINGS_VALUE")


func _on_settings_row_hovered(row_index: int) -> void:
	_settings_index = clampi(row_index, 0, maxi(_settings_items.size() - 1, 0))
	_refresh_settings_selection_styles()


func _refresh_settings_selection_styles() -> void:
	for index: int in _settings_row_buttons.size():
		var selected := index == _settings_index
		var row := _settings_row_buttons[index]
		row.add_theme_color_override(&"font_color", Color("f7e5b2") if selected else Color("b8c4ca"))
		row.add_theme_stylebox_override(&"normal", _settings_row_style(selected))


func _queue_settings_selection_visibility() -> void:
	_settings_visibility_request += 1
	call_deferred(&"_scroll_settings_selection_into_view", _settings_visibility_request)


func _scroll_settings_selection_into_view(request_id: int) -> void:
	await get_tree().process_frame
	if request_id != _settings_visibility_request or _settings_scroll == null:
		return
	if _settings_index < 0 or _settings_index >= _settings_row_buttons.size():
		return
	var selected := _settings_row_buttons[_settings_index]
	if is_instance_valid(selected):
		_settings_scroll.ensure_control_visible(selected)


func get_settings_navigation_snapshot() -> Dictionary:
	var selected: Control
	if _settings_index >= 0 and _settings_index < _settings_row_buttons.size():
		selected = _settings_row_buttons[_settings_index]
	var selected_visible := false
	if _settings_scroll != null and is_instance_valid(selected):
		var scroll_rect := _settings_scroll.get_global_rect()
		var selected_rect := selected.get_global_rect()
		selected_visible = (
			selected_rect.position.y >= scroll_rect.position.y - 0.5
			and selected_rect.position.y + selected_rect.size.y <= scroll_rect.position.y + scroll_rect.size.y + 0.5
		)
	var maximum_scroll := 0.0
	if _settings_scroll != null:
		var scroll_bar := _settings_scroll.get_v_scroll_bar()
		maximum_scroll = maxf(scroll_bar.max_value - scroll_bar.page, 0.0)
	var selected_row_height := 0.0
	if is_instance_valid(selected):
		selected_row_height = maxf(selected.size.y, selected.custom_minimum_size.y)
	var panel_rect := Rect2()
	var close_rect := Rect2()
	var close_inside_panel := false
	if is_instance_valid(_settings_panel):
		panel_rect = _settings_panel.get_global_rect()
	if is_instance_valid(_settings_close_button):
		close_rect = _settings_close_button.get_global_rect()
		close_inside_panel = panel_rect.grow(0.5).encloses(close_rect)
	return {
		&"page": SETTINGS_PAGE_IDS[_settings_page_index] if not SETTINGS_PAGE_IDS.is_empty() else &"",
		&"row_count": _settings_row_buttons.size(),
		&"selected_index": _settings_index,
		&"selected_visible": selected_visible,
		&"selected_row_height": selected_row_height,
		&"touch_sized": _use_touch_settings_targets(),
		&"panel_size": panel_rect.size,
		&"close_inside_panel": close_inside_panel,
		&"close_target_size": _settings_close_button.custom_minimum_size if is_instance_valid(_settings_close_button) else Vector2.ZERO,
		&"tab_target_size": _settings_tab_buttons[0].custom_minimum_size if not _settings_tab_buttons.is_empty() else Vector2.ZERO,
		&"scroll_vertical": _settings_scroll.scroll_vertical if _settings_scroll != null else 0,
		&"maximum_scroll": maximum_scroll,
		&"has_decrement": _settings_rows.find_child("SettingDecrease%02d" % _settings_index, true, false) != null if _settings_rows != null else false,
		&"has_increment": _settings_rows.find_child("SettingIncrease%02d" % _settings_index, true, false) != null if _settings_rows != null else false,
		&"selected_row_text": selected.text if selected is Button else "",
		&"status_text": _settings_status_label.text if is_instance_valid(_settings_status_label) else "",
		&"footer_text": _settings_footer_label.text if is_instance_valid(_settings_footer_label) else "",
		&"capture_action": _capture_action,
		&"input_mode": InputRouter.input_mode,
		&"hud_input_suspended": _hud_input_suspended,
	}


func _reset_selected_setting() -> void:
	if _settings_items.is_empty():
		return
	var item := _settings_items[clampi(_settings_index, 0, _settings_items.size() - 1)]
	var kind := StringName(item.get(&"kind", &"VALUE"))
	var changed_binding_actions: Array[StringName] = []
	if kind == &"BINDING":
		var action := StringName(item.get(&"action", &""))
		_restore_default_binding(action)
		changed_binding_actions.append(action)
		_settings_message = "%s RESTORED" % str(item.get(&"label", "BINDING"))
	elif kind == &"VALUE":
		var section := StringName(item.get(&"section", &""))
		var key := StringName(item.get(&"key", &""))
		if section == &"profile_assists":
			if key == &"preset":
				Profile.set_assist_preset(&"SPORT")
			else:
				Profile.set_assist_value(
					key,
					float(RIDING_ASSIST_CONFIG.preset(&"SPORT").get(key, 0.45))
				)
			_settings_message = "%s RESTORED" % str(item.get(&"label", "ASSIST"))
			_emit_interface_feedback(&"CONFIRM", &"SETTINGS_RESET")
			return
		var default_section := SettingsStore.DEFAULTS.get(String(section), {}) as Dictionary
		if default_section.has(String(key)):
			settings.set_value(section, key, default_section[String(key)])
			_settings_message = (
				"%s RESTORED  //  APPLIES NEXT EVENT" % str(item.get(&"label", "SETTING"))
				if (
					(
						section == &"controls"
						and key in InputRouter.CONTROL_RESPONSE_KEYS
						and has_activity_control_response_override()
					)
					or (
						section == &"gameplay"
						and key == &"crash_support_mode"
						and has_activity_crash_support_override()
					)
				)
				else "%s RESTORED" % str(item.get(&"label", "SETTING"))
			)
	settings.capture_input_map(REBINDABLE_ACTIONS)
	settings.save_to_disk()
	_apply_settings(changed_binding_actions)


func _reset_all_settings() -> void:
	settings.reset_to_defaults()
	Profile.set_assist_preset(&"SPORT")
	for action: StringName in REBINDABLE_ACTIONS:
		_restore_default_binding(action, false)
	settings.capture_input_map(REBINDABLE_ACTIONS)
	settings.save_to_disk()
	_apply_settings(REBINDABLE_ACTIONS)
	_settings_message = (
		"ALL SETTINGS RESTORED  //  RIDE RESPONSE APPLIES NEXT EVENT"
		if has_activity_control_response_override()
		else "ALL SETTINGS AND INPUTS RESTORED"
	)


func _snapshot_default_bindings() -> void:
	if not _default_bindings.is_empty():
		return
	for action: StringName in REBINDABLE_ACTIONS:
		var copies: Array[InputEvent] = []
		for event: InputEvent in InputMap.action_get_events(action):
			copies.append(event.duplicate() as InputEvent)
		_default_bindings[action] = copies


func _merge_missing_default_bindings() -> void:
	## Preserve every saved binding and seed newly introduced actions only when
	## their defaults do not collide inside a context where both actions are live.
	## Intentional cross-screen reuse (for example Ride A and Garage A) stays legal.
	var saved := (settings.values.get("bindings", {}) as Dictionary).duplicate(true)
	var changed := false
	for action: StringName in REBINDABLE_ACTIONS:
		var key := String(action)
		if saved.has(key):
			continue
		var serialized: Array[Dictionary] = []
		for raw_event: Variant in _default_bindings.get(action, []):
			if not raw_event is InputEvent:
				continue
			var event := raw_event as InputEvent
			if not _saved_binding_has_context_conflict(action, event, saved):
				var encoded := SettingsStore.serialize_binding(event)
				if not encoded.is_empty():
					serialized.append(encoded)
		saved[key] = serialized
		changed = true
	# Replay originally shipped keyboard/touch-only. Add the new contextual A
	# default to existing keyboard-only maps, while leaving any rider-selected
	# gamepad binding exactly as authored.
	var replay_key := String(InputRouter.TOGGLE_REPLAY)
	var replay_slots: Variant = saved.get(replay_key, [])
	if replay_slots is Array:
		var exact_legacy_default := false
		if (replay_slots as Array).size() == 1 and (replay_slots as Array)[0] is Dictionary:
			var legacy_event := SettingsStore.deserialize_binding((replay_slots as Array)[0] as Dictionary)
			if legacy_event is InputEventKey:
				var legacy_key := legacy_event as InputEventKey
				var legacy_code := legacy_key.physical_keycode if legacy_key.physical_keycode != KEY_NONE else legacy_key.keycode
				exact_legacy_default = (
					legacy_code == KEY_V
					and not legacy_key.shift_pressed
					and not legacy_key.alt_pressed
					and not legacy_key.ctrl_pressed
					and not legacy_key.meta_pressed
				)
		if exact_legacy_default:
			var replay_button := InputEventJoypadButton.new()
			replay_button.button_index = JOY_BUTTON_A
			var encoded_replay_button := SettingsStore.serialize_binding(replay_button)
			if (
				not encoded_replay_button.is_empty()
				and not _saved_binding_has_context_conflict(InputRouter.TOGGLE_REPLAY, replay_button, saved)
			):
				var migrated_slots := (replay_slots as Array).duplicate(true)
				migrated_slots.append(encoded_replay_button)
				saved[replay_key] = migrated_slots
				changed = true
	# Photo mode originally shipped keyboard-only. Add the contextual stick-click
	# toggle only to the exact legacy P binding, preserving customized maps.
	var photo_key := String(InputRouter.TOGGLE_PHOTO_MODE)
	var photo_slots: Variant = saved.get(photo_key, [])
	if photo_slots is Array:
		var exact_legacy_photo_default := false
		if (photo_slots as Array).size() == 1 and (photo_slots as Array)[0] is Dictionary:
			var legacy_photo_event := SettingsStore.deserialize_binding((photo_slots as Array)[0] as Dictionary)
			if legacy_photo_event is InputEventKey:
				var legacy_photo_key := legacy_photo_event as InputEventKey
				var legacy_photo_code := legacy_photo_key.physical_keycode if legacy_photo_key.physical_keycode != KEY_NONE else legacy_photo_key.keycode
				exact_legacy_photo_default = (
					legacy_photo_code == KEY_P
					and not legacy_photo_key.shift_pressed
					and not legacy_photo_key.alt_pressed
					and not legacy_photo_key.ctrl_pressed
					and not legacy_photo_key.meta_pressed
				)
		if exact_legacy_photo_default:
			var photo_button := InputEventJoypadButton.new()
			photo_button.button_index = JOY_BUTTON_LEFT_STICK
			var encoded_photo_button := SettingsStore.serialize_binding(photo_button)
			if (
				not encoded_photo_button.is_empty()
				and not _saved_binding_has_context_conflict(InputRouter.TOGGLE_PHOTO_MODE, photo_button, saved)
			):
				var migrated_photo_slots := (photo_slots as Array).duplicate(true)
				migrated_photo_slots.append(encoded_photo_button)
				saved[photo_key] = migrated_photo_slots
				changed = true
	if changed:
		settings.values["bindings"] = saved
		settings.save_to_disk()


func _saved_binding_has_context_conflict(
	action: StringName,
	event: InputEvent,
	saved: Dictionary
) -> bool:
	var encoded := SettingsStore.serialize_binding(event)
	if encoded.is_empty():
		return false
	for raw_saved_action: Variant in saved.keys():
		var saved_action := StringName(str(raw_saved_action))
		if saved_action == action or not InputRouter.actions_share_context(action, saved_action):
			continue
		var slots: Variant = saved.get(raw_saved_action, [])
		if not slots is Array:
			continue
		for raw_binding: Variant in slots:
			if raw_binding is Dictionary and SettingsStore.bindings_conflict(
				encoded, raw_binding as Dictionary
			):
				return true
	return false


func _restore_default_binding(action: StringName, capture_after: bool = true) -> void:
	if action.is_empty() or not _default_bindings.has(action):
		return
	InputMap.action_erase_events(action)
	for raw_event: Variant in _default_bindings[action] as Array:
		if raw_event is InputEvent:
			InputMap.action_add_event(action, (raw_event as InputEvent).duplicate() as InputEvent)
	if capture_after:
		settings.capture_input_map(REBINDABLE_ACTIONS)


func _is_binding_capture_cancel(event: InputEvent) -> bool:
	if event is InputEventKey and (event as InputEventKey).pressed:
		return (event as InputEventKey).physical_keycode == KEY_ESCAPE or (event as InputEventKey).keycode == KEY_ESCAPE
	return event is InputEventJoypadButton and (event as InputEventJoypadButton).pressed and (event as InputEventJoypadButton).button_index == JOY_BUTTON_B


func _is_settings_safety_close(event: InputEvent) -> bool:
	return _is_binding_capture_cancel(event)


func _capturable_binding_event(event: InputEvent) -> InputEvent:
	var accepted := false
	if event is InputEventKey:
		accepted = (event as InputEventKey).pressed and not (event as InputEventKey).echo
	elif event is InputEventMouseButton:
		accepted = (event as InputEventMouseButton).pressed
	elif event is InputEventJoypadButton:
		accepted = (event as InputEventJoypadButton).pressed
	elif event is InputEventJoypadMotion:
		var motion := event as InputEventJoypadMotion
		accepted = (
			motion.axis_value >= 0.65
			if motion.axis in [JOY_AXIS_TRIGGER_LEFT, JOY_AXIS_TRIGGER_RIGHT]
			else absf(motion.axis_value) >= 0.65
		)
	if not accepted:
		return null
	var captured := event.duplicate() as InputEvent
	captured.device = -1
	if captured is InputEventKey:
		(captured as InputEventKey).pressed = false
	elif captured is InputEventMouseButton:
		(captured as InputEventMouseButton).pressed = false
	elif captured is InputEventJoypadButton:
		(captured as InputEventJoypadButton).pressed = false
	elif captured is InputEventJoypadMotion:
		(captured as InputEventJoypadMotion).axis_value = -1.0 if (captured as InputEventJoypadMotion).axis_value < 0.0 else 1.0
	return captured


func _commit_captured_binding(action: StringName, captured: InputEvent) -> void:
	var family := _binding_family(captured)
	var merged: Array[InputEvent] = []
	for existing: InputEvent in InputMap.action_get_events(action):
		if _binding_family(existing) != family:
			merged.append(existing.duplicate() as InputEvent)
	merged.append(captured)
	var conflict_actions := InputRouter.get_conflicting_actions(action, REBINDABLE_ACTIONS)
	var result := settings.set_bindings(action, merged, true, conflict_actions)
	if not bool(result.get("ok", false)):
		var conflicts: Array = result.get("conflicts", []) as Array
		var conflict_name := "ANOTHER ACTION"
		if not conflicts.is_empty() and conflicts[0] is Dictionary:
			conflict_name = _action_display_name(StringName((conflicts[0] as Dictionary).get("action", "")))
		_settings_message = "%s IS ALREADY ASSIGNED TO %s" % [_friendly_binding_text(captured), conflict_name]
		_capture_action = &""
		_refresh_settings_text()
		_emit_interface_feedback(&"DENIED", &"SETTINGS_BINDING")
		return
	InputMap.action_erase_events(action)
	for binding: InputEvent in merged:
		InputMap.action_add_event(action, binding)
	settings.save_to_disk()
	var changed_binding_actions: Array[StringName] = [action]
	_apply_settings(changed_binding_actions)
	_settings_message = "%s  //  %s" % [_action_display_name(action), _binding_text(action)]
	_capture_action = &""
	_refresh_settings_text()
	_emit_interface_feedback(&"CONFIRM", &"SETTINGS_BINDING")


func _emit_interface_feedback(kind: StringName, context: StringName) -> void:
	EventBus.interface_feedback_requested.emit(kind, context)


func _binding_family(event: InputEvent) -> StringName:
	if event is InputEventJoypadButton or event is InputEventJoypadMotion:
		return &"GAMEPAD"
	if event is InputEventMouseButton:
		return &"MOUSE"
	return &"KEYBOARD"


func _friendly_binding_text(event: InputEvent) -> String:
	return InputRouter.format_binding_event(event)


func _action_display_name(action: StringName) -> String:
	return String(action).replace("_", " ").to_upper()


func _format_challenge_remaining(ends_unix: int) -> String:
	var remaining := maxi(ends_unix - int(Time.get_unix_time_from_system()), 0)
	var hours := remaining / 3600
	var minutes := (remaining / 60) % 60
	return "%02dH %02dM" % [hours, minutes]


func _settings_panel_style() -> StyleBoxFlat:
	var style := StyleBoxFlat.new()
	style.bg_color = Color(0.012, 0.018, 0.024, 0.985)
	style.border_color = Color("ffb52d")
	style.set_border_width_all(3)
	style.set_corner_radius_all(10)
	style.shadow_color = Color(0.0, 0.0, 0.0, 0.65)
	style.shadow_size = 18
	return style


func _settings_row_style(selected: bool, pressed: bool = false) -> StyleBoxFlat:
	var style := StyleBoxFlat.new()
	style.bg_color = Color(0.12, 0.16, 0.19, 0.96) if selected else Color(0.035, 0.048, 0.058, 0.78)
	if pressed:
		style.bg_color = Color(0.18, 0.22, 0.24, 1.0)
	style.border_color = Color("ffb52d") if selected else Color(0.18, 0.24, 0.28, 0.8)
	style.set_border_width_all(2 if selected else 1)
	style.set_corner_radius_all(5)
	style.content_margin_left = 18.0
	style.content_margin_right = 18.0
	return style


func _settings_tab_style(active: bool) -> StyleBoxFlat:
	var style := StyleBoxFlat.new()
	style.bg_color = Color("ffb52d") if active else Color(0.04, 0.055, 0.065, 0.9)
	style.border_color = Color("ffb52d") if active else Color(0.22, 0.28, 0.32, 0.8)
	style.set_border_width_all(1)
	style.set_corner_radius_all(4)
	return style
