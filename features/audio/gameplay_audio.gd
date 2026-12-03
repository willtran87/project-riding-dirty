extends Node
class_name GameplayAudio
## Pooled feedback cues and deterministic district/session adaptive music.

const MIX_RATE := 22_050
const VOICE_COUNT := 5
const FLOW_DENIED_CUE_COOLDOWN_USEC := 280_000
const FLOW_DENIED_CUE_START_HZ := 420.0
const FLOW_DENIED_CUE_END_HZ := 155.0
const FLOW_DENIED_CUE_DURATION := 0.16
const FLOW_DENIED_CUE_VOLUME_DB := -3.5
const INTERFACE_FEEDBACK_COOLDOWN_USEC := 32_000
const COMMENTARY_FEEDBACK_COOLDOWN_USEC := 520_000
const CROWD_FEEDBACK_COOLDOWN_USEC := 860_000
const RIDER_VOICE_FEEDBACK_COOLDOWN_USEC := 1_150_000
const CAPTION_PRIORITY_ALL: int = 1
const CAPTION_PRIORITY_IMPORTANT: int = 2
const MUSIC_BUS_NAME: StringName = &"Music"
const SFX_BUS_NAME: StringName = &"SFX"
const ENGINE_BUS_NAME: StringName = &"Engine"
const COMMENTARY_BUS_NAME: StringName = &"Commentary"
const CROWD_BUS_NAME: StringName = &"Crowd"
const INTERFACE_BUS_NAME: StringName = &"Interface"
const MUSIC_BEATS := 16.0
const MUSIC_SILENCE_DB := -80.0
const MUSIC_CROSSFADE_SECONDS := 0.72
const CLOSE_BATTLE_GAP_M := 8.5
const CLOSE_BATTLE_ENTER_SAMPLES := 3
const CLOSE_BATTLE_EXIT_SAMPLES := 5
const MAX_CACHED_ARRANGEMENTS := 6
const BAKED_QUARRY_STANDARD_BASE: AudioStreamWAV = preload("res://assets/generated/audio/music_quarry_standard_base.wav")
const BAKED_QUARRY_STANDARD_DRIVE: AudioStreamWAV = preload("res://assets/generated/audio/music_quarry_standard_drive.wav")
const BAKED_QUARRY_STANDARD_TENSION: AudioStreamWAV = preload("res://assets/generated/audio/music_quarry_standard_tension.wav")
const BAKED_QUARRY_STANDARD_RESULTS: AudioStreamWAV = preload("res://assets/generated/audio/music_quarry_standard_results.wav")

const STATE_GARAGE: StringName = &"GARAGE"
const STATE_STAGING: StringName = &"STAGING"
const STATE_RACING: StringName = &"RACING"
const STATE_FINAL_LAP: StringName = &"FINAL_LAP"
const STATE_CLOSE_BATTLE: StringName = &"CLOSE_BATTLE"
const STATE_RESULTS: StringName = &"RESULTS"

const INTERFACE_FEEDBACK_CONTRACT := {
	&"NAVIGATE": {
		&"cue": &"ui_navigate", &"start_hz": 620.0, &"end_hz": 760.0,
		&"duration": 0.055, &"amplitude": 0.18, &"harmonic": 0.10,
		&"pitch": 1.0, &"volume_db": -7.0,
	},
	&"CONFIRM": {
		&"cue": &"ui_confirm", &"start_hz": 470.0, &"end_hz": 920.0,
		&"duration": 0.105, &"amplitude": 0.24, &"harmonic": 0.18,
		&"pitch": 1.0, &"volume_db": -4.0,
	},
	&"CANCEL": {
		&"cue": &"ui_cancel", &"start_hz": 480.0, &"end_hz": 260.0,
		&"duration": 0.090, &"amplitude": 0.20, &"harmonic": 0.12,
		&"pitch": 1.0, &"volume_db": -5.5,
	},
	&"DENIED": {
		&"cue": &"ui_denied", &"start_hz": 230.0, &"end_hz": 125.0,
		&"duration": 0.135, &"amplitude": 0.22, &"harmonic": 0.08,
		&"pitch": 1.0, &"volume_db": -4.5,
	},
}
const COMMENTARY_FEEDBACK_CONTRACT := {
	&"POSITIVE": {
		&"cue": &"commentary_positive", &"start_hz": 360.0, &"end_hz": 690.0,
		&"duration": 0.17, &"amplitude": 0.24, &"harmonic": 0.30,
		&"pitch": 1.0, &"volume_db": -3.0,
	},
	&"WARNING": {
		&"cue": &"commentary_warning", &"start_hz": 470.0, &"end_hz": 245.0,
		&"duration": 0.22, &"amplitude": 0.24, &"harmonic": 0.18,
		&"pitch": 1.0, &"volume_db": -2.0,
	},
	&"MILESTONE": {
		&"cue": &"commentary_milestone", &"start_hz": 410.0, &"end_hz": 980.0,
		&"duration": 0.31, &"amplitude": 0.27, &"harmonic": 0.36,
		&"pitch": 1.0, &"volume_db": -1.0,
	},
}
const CROWD_FEEDBACK_CONTRACT := {
	&"CHEER": {
		&"cue": &"crowd_cheer", &"duration": 0.52, &"amplitude": 0.24,
		&"brightness": 0.56, &"rise_ratio": 0.22, &"volume_db": -1.5,
	},
	&"ROAR": {
		&"cue": &"crowd_roar", &"duration": 0.82, &"amplitude": 0.28,
		&"brightness": 0.68, &"rise_ratio": 0.16, &"volume_db": -0.5,
	},
	&"GASP": {
		&"cue": &"crowd_gasp", &"duration": 0.34, &"amplitude": 0.22,
		&"brightness": 0.42, &"rise_ratio": 0.05, &"volume_db": -3.0,
	},
}
const SPONSOR_FEEDBACK_CONTRACT := {
	&"DUSTLINE": {
		&"cue": &"sponsor_dustline", &"start_hz": 410.0, &"end_hz": 980.0,
		&"duration": 0.42, &"amplitude": 0.36, &"harmonic": 0.34,
		&"volume_db": 0.5,
	},
	&"WILDBRUSH": {
		&"cue": &"sponsor_wildbrush", &"start_hz": 285.0, &"end_hz": 720.0,
		&"duration": 0.50, &"amplitude": 0.35, &"harmonic": 0.46,
		&"volume_db": 0.0,
	},
	&"SUNDOWN": {
		&"cue": &"sponsor_sundown", &"start_hz": 650.0, &"end_hz": 1320.0,
		&"duration": 0.34, &"amplitude": 0.32, &"harmonic": 0.16,
		&"volume_db": -0.5,
	},
	&"GENERIC": {
		&"cue": &"contract", &"start_hz": 440.0, &"end_hz": 1180.0,
		&"duration": 0.48, &"amplitude": 0.38, &"harmonic": 0.30,
		&"volume_db": 1.0,
	},
}
const LANDING_PREDICTION_FEEDBACK_CONTRACT := {
	&"DANGER": {
		&"cue": &"landing_danger", &"start_hz": 520.0, &"end_hz": 170.0,
		&"duration": 0.18, &"amplitude": 0.25, &"harmonic": 0.14,
		&"pitch": 1.0, &"volume_db": -2.0,
	},
	&"RECOVERED": {
		&"cue": &"landing_recovered", &"start_hz": 330.0, &"end_hz": 690.0,
		&"duration": 0.14, &"amplitude": 0.22, &"harmonic": 0.20,
		&"pitch": 1.0, &"volume_db": -3.5,
	},
}
const RIDER_VOICE_PROFILES := {
	&"FOCUSED": {
		&"pitch": 1.0, &"volume_db": -4.0,
		&"description": "Neutral nonverbal effort voice.",
	},
	&"BRIGHT": {
		&"pitch": 1.18, &"volume_db": -4.5,
		&"description": "Higher-register nonverbal effort voice.",
	},
	&"GROUNDED": {
		&"pitch": 0.84, &"volume_db": -3.5,
		&"description": "Lower-register nonverbal effort voice.",
	},
}

const MUSIC_STEMS: Array[StringName] = [&"BASE", &"DRIVE", &"TENSION", &"RESULTS"]
const MUSIC_STATE_MIXES := {
	STATE_GARAGE: {&"BASE": -12.0, &"DRIVE": -16.0, &"TENSION": MUSIC_SILENCE_DB, &"RESULTS": MUSIC_SILENCE_DB},
	STATE_STAGING: {&"BASE": -15.0, &"DRIVE": -24.0, &"TENSION": -18.0, &"RESULTS": MUSIC_SILENCE_DB},
	STATE_RACING: {&"BASE": -10.5, &"DRIVE": -11.0, &"TENSION": -28.0, &"RESULTS": MUSIC_SILENCE_DB},
	STATE_FINAL_LAP: {&"BASE": -9.5, &"DRIVE": -4.0, &"TENSION": -6.0, &"RESULTS": MUSIC_SILENCE_DB},
	STATE_CLOSE_BATTLE: {&"BASE": -9.0, &"DRIVE": -3.0, &"TENSION": -2.5, &"RESULTS": MUSIC_SILENCE_DB},
	STATE_RESULTS: {&"BASE": -17.0, &"DRIVE": -22.0, &"TENSION": MUSIC_SILENCE_DB, &"RESULTS": -4.5},
}
const STATE_TRANSITION_SECONDS := {
	STATE_GARAGE: 0.70,
	STATE_STAGING: 0.55,
	STATE_RACING: 0.55,
	STATE_FINAL_LAP: 0.70,
	STATE_CLOSE_BATTLE: 0.35,
	STATE_RESULTS: 0.90,
}

# These arrangements deliberately differ in tempo, contour, harmony and drum
# placement. They are authored for this project and resolved deterministically.
const DISTRICT_ARRANGEMENTS := {
	&"QUARRY": {
		&"bpm": 143.0, &"transpose": 0, &"rhythm_seed": 19,
		&"bass": [38, -1, 38, 45, 38, -1, 41, 38, 36, -1, 43, 36, 36, 43, 41, -1, 34, -1, 41, 34, 34, 41, 38, -1, 33, -1, 40, 33, 36, 40, 45, -1],
		&"lead": [-1, 69, 74, 77, 76, 74, 69, 72, 67, 72, 76, 79, 76, 74, 72, 67, 65, 70, 74, 77, 74, 72, 70, 65, 64, 69, 73, 76, 73, 71, 69, -1],
		&"chord_roots": [50, 48, 46, 45],
		&"chord_qualities": [&"MINOR", &"MAJOR", &"MAJOR", &"MAJOR"],
	},
	&"PINE": {
		&"bpm": 132.0, &"transpose": 0, &"rhythm_seed": 37,
		&"bass": [36, -1, 36, -1, 43, -1, 40, 36, 34, -1, 41, -1, 34, 41, -1, 29, 31, -1, 38, 31, -1, 38, 41, -1, 33, -1, 40, -1, 36, 40, 43, -1],
		&"lead": [-1, 67, -1, 72, 74, -1, 72, 67, -1, 65, 69, -1, 72, 69, -1, 65, -1, 62, 67, 70, -1, 67, 65, 62, -1, 64, 69, -1, 73, 69, 67, -1],
		&"chord_roots": [48, 46, 43, 45],
		&"chord_qualities": [&"MINOR", &"MAJOR", &"MINOR", &"MAJOR"],
	},
	&"MESA_MX": {
		&"bpm": 154.0, &"transpose": 0, &"rhythm_seed": 71,
		&"bass": [40, 40, -1, 47, 40, -1, 43, 47, 38, -1, 45, 38, 38, 45, 47, -1, 36, 36, -1, 43, 36, 43, 40, -1, 35, -1, 42, 47, 42, 38, 47, -1],
		&"lead": [-1, 71, 76, 79, 83, 79, 76, 74, 69, 74, 78, 81, 78, 74, 71, 69, 67, 72, 76, 79, 76, 72, 71, 67, 66, 71, 75, 78, 75, 71, 78, -1],
		&"chord_roots": [52, 50, 48, 47],
		&"chord_qualities": [&"MINOR", &"MAJOR", &"MAJOR", &"MAJOR"],
	},
}
const VARIATION_MODIFIERS := {
	&"STANDARD": {&"bpm_add": 0.0, &"transpose_add": 0, &"seed_add": 0, &"drive_density": 1.0, &"tension_bias": 0.78},
	&"WEEKEND": {&"bpm_add": 3.0, &"transpose_add": 0, &"seed_add": 101, &"drive_density": 1.08, &"tension_bias": 0.96},
	&"FINALE": {&"bpm_add": 7.0, &"transpose_add": 2, &"seed_add": 151, &"drive_density": 1.18, &"tension_bias": 1.12},
	&"CHALLENGE": {&"bpm_add": 5.0, &"transpose_add": -1, &"seed_add": 211, &"drive_density": 1.12, &"tension_bias": 1.02},
}

static var _music_stream_cache: Dictionary[StringName, Dictionary] = {}
static var _music_cache_order: Array[StringName] = []

var _voices: Array[AudioStreamPlayer] = []
var _voice_index: int = 0
var _cues: Dictionary[StringName, AudioStreamWAV] = {}
var _last_racecraft_cue_usec: int = -1_000_000
var _last_flow_denied_cue_usec: int = -1_000_000
var _flow_denied_cue_count: int = 0
var _flow_denied_suppressed_count: int = 0
var _last_flow_denied_payload: Dictionary = {}
var _interface_feedback_count: int = 0
var _interface_feedback_suppressed_count: int = 0
var _last_interface_feedback_usec: int = -1_000_000
var _last_interface_feedback_kind: StringName = &""
var _last_interface_feedback_context: StringName = &""
var _commentary_feedback_count: int = 0
var _commentary_feedback_suppressed_count: int = 0
var _last_commentary_feedback_usec: int = -1_000_000
var _last_commentary_feedback_kind: StringName = &""
var _last_commentary_feedback_context: String = ""
var _last_integrity_audio_warning: StringName = &""
var _integrity_audio_transition_count: int = 0
var _crowd_feedback_count: int = 0
var _crowd_feedback_suppressed_count: int = 0
var _last_crowd_feedback_usec: int = -1_000_000
var _last_crowd_feedback_kind: StringName = &""
var _last_crowd_feedback_context: String = ""
var _music_banks: Array[Dictionary] = []
var _active_music_bank: int = 0
var _active_arrangement_hash: StringName = &""
var _music_transition_tween: Tween
var _stem_tween: Tween
var _current_arrangement: Dictionary = {}
var _current_activity: StringName = &"CIRCUIT"
var _current_track: StringName = &"QUARRY"
var _music_state: StringName = STATE_GARAGE
var _session_phase: StringName = &"WAITING"
var _flow_mix: float = 0.0
var _is_final_lap: bool = false
var _close_battle: bool = false
var _close_enter_samples: int = 0
var _close_exit_samples: int = 0
var _state_transition_count: int = 0
var _last_transition_seconds: float = 0.0
var _contract_cued: bool = false
var _sponsor_feedback_count: int = 0
var _last_sponsor_feedback_id: StringName = &""
var _last_sponsor_feedback_cue: StringName = &""
var _freestyle_feedback_count: int = 0
var _last_freestyle_feedback: Dictionary = {}
var _landing_prediction_feedback_count: int = 0
var _last_landing_prediction_kind: StringName = &""
var _last_landing_prediction_snapshot: Dictionary = {}
var _rider_voice_feedback_count: int = 0
var _rider_voice_feedback_suppressed_count: int = 0
var _last_rider_voice_usec: int = -2_000_000
var _last_rider_voice_id: StringName = &""
var _last_rider_voice_context: StringName = &""
var _last_rider_voice_pitch: float = 1.0
var _shut_down: bool = false
var _audio_enabled: bool = false
var _race_snapshot_source: Node
var _player_engine_audio: Node
var _music_prepare_thread: Thread
var _music_prepare_hash: StringName = &""
var _music_prepare_contract: Dictionary = {}
var _queued_prepare_contract: Dictionary = {}


func _ready() -> void:
	ensure_audio_buses()
	_connect_event_bus()
	if &"--smoke-test" in OS.get_cmdline_user_args() or AudioServer.get_driver_name() == "Dummy":
		return
	_audio_enabled = true
	for _index: int in VOICE_COUNT:
		var voice := AudioStreamPlayer.new()
		voice.bus = SFX_BUS_NAME
		voice.playback_type = AudioServer.PLAYBACK_TYPE_STREAM
		add_child(voice)
		_voices.append(voice)
	_build_cues()
	_build_music()


func initialize(bike: DirtBikeController, ride_director: RideDirector) -> void:
	if not _audio_enabled:
		return
	if not bike.flow_gained.is_connected(_on_flow_gained):
		bike.flow_gained.connect(_on_flow_gained)
	if not bike.boost_activated.is_connected(_on_boost_activated):
		bike.boost_activated.connect(_on_boost_activated)
	if not bike.landed.is_connected(_on_bike_landed):
		bike.landed.connect(_on_bike_landed)
	if not bike.landing_projection_event.is_connected(_on_landing_projection_event):
		bike.landing_projection_event.connect(_on_landing_projection_event)
	if not bike.trick_landed.is_connected(_on_bike_trick_landed):
		bike.trick_landed.connect(_on_bike_trick_landed)
	if not bike.automatic_recovery_requested.is_connected(_on_bike_recovery_requested):
		bike.automatic_recovery_requested.connect(_on_bike_recovery_requested)
	if not bike.racecraft_event.is_connected(_on_bike_racecraft_event):
		bike.racecraft_event.connect(_on_bike_racecraft_event)
	if not ride_director.line_updated.is_connected(_on_line_updated):
		ride_director.line_updated.connect(_on_line_updated)
	if not ride_director.route_discovered.is_connected(_on_route_discovered):
		ride_director.route_discovered.connect(_on_route_discovered)
	if not ride_director.contract_updated.is_connected(_on_contract_updated):
		ride_director.contract_updated.connect(_on_contract_updated)
	_player_engine_audio = bike.find_child("EngineAudio", true, false)
	configure_player_class(Profile.selected_bike_class)
	_connect_race_snapshot_source(bike)


func configure_player_class(class_id: StringName) -> void:
	if is_instance_valid(_player_engine_audio) and _player_engine_audio.has_method(&"configure_class"):
		_player_engine_audio.call(&"configure_class", class_id)


func begin_arrangement_prepare(activity: StringName, track_override: StringName = &"") -> void:
	if not _audio_enabled or _shut_down:
		return
	var contract := get_arrangement_contract(activity, track_override)
	var contract_hash := StringName(contract.get(&"contract_hash", &""))
	if _music_stream_cache.has(contract_hash):
		_queued_prepare_contract.clear()
		return
	if contract_hash == _music_prepare_hash:
		_queued_prepare_contract.clear()
		return
	# A completed worker must be joined before Thread can be safely replaced.
	if _music_prepare_thread != null and _music_prepare_thread.is_started():
		if _music_prepare_thread.is_alive():
			_queued_prepare_contract = contract.duplicate(true)
			return
		_finalize_prepared_arrangement()
		if _music_stream_cache.has(contract_hash) or contract_hash == _music_prepare_hash:
			return
	_start_prepare_worker(contract)


func _start_prepare_worker(contract: Dictionary) -> void:
	var contract_hash := StringName(contract.get(&"contract_hash", &""))
	if contract_hash.is_empty() or _music_stream_cache.has(contract_hash):
		return
	_music_prepare_hash = contract_hash
	_music_prepare_contract = contract.duplicate(true)
	_music_prepare_thread = Thread.new()
	var error := _music_prepare_thread.start(
		Callable(self, &"_render_prepared_arrangement").bind(_music_prepare_contract),
		Thread.PRIORITY_LOW
	)
	if error != OK:
		_music_prepare_thread = null
		_music_prepare_hash = &""
		_music_prepare_contract.clear()


func finish_arrangement_prepare(activity: StringName, track_override: StringName = &"") -> void:
	if not _audio_enabled or _shut_down:
		return
	var requested_hash := get_arrangement_hash(activity, track_override)
	if _music_stream_cache.has(requested_hash):
		return
	if _music_prepare_thread != null and _music_prepare_thread.is_started():
		_queued_prepare_contract.clear()
		_finalize_prepared_arrangement()


func _render_prepared_arrangement(contract: Dictionary) -> Dictionary:
	return _render_music_data_for_contract(contract)


func _finalize_prepared_arrangement() -> void:
	if _music_prepare_thread == null or not _music_prepare_thread.is_started():
		return
	var rendered_data: Variant = _music_prepare_thread.wait_to_finish()
	var completed_hash := _music_prepare_hash
	_music_prepare_thread = null
	_music_prepare_hash = &""
	_music_prepare_contract.clear()
	if rendered_data is Dictionary and not _music_stream_cache.has(completed_hash):
		var streams: Dictionary = {}
		var valid := true
		for stem: StringName in MUSIC_STEMS:
			var data: PackedByteArray = (rendered_data as Dictionary).get(stem, PackedByteArray())
			if data.is_empty():
				valid = false
				break
			streams[stem] = _music_stream_from_data(data)
		if valid:
			_cache_music_streams(completed_hash, streams)
	if not _shut_down and _audio_enabled and not _queued_prepare_contract.is_empty():
		var next_contract := _queued_prepare_contract
		_queued_prepare_contract = {}
		_start_prepare_worker(next_contract)


func get_audio_contract_snapshot() -> Dictionary:
	return {
		&"activity": _current_activity,
		&"track_id": _current_track,
		&"district": StringName(_current_arrangement.get(&"district", &"QUARRY")),
		&"variation": StringName(_current_arrangement.get(&"variation", &"STANDARD")),
		&"arrangement_hash": StringName(_current_arrangement.get(&"contract_hash", &"")),
		&"music_state": _music_state,
		&"session_phase": _session_phase,
		&"close_battle": _close_battle,
		&"final_lap": _is_final_lap,
		&"transition_count": _state_transition_count,
		&"last_transition_seconds": _last_transition_seconds,
		&"state_mix": _target_mix_for_state(_music_state),
	}


static func get_arrangement_contract(activity: StringName, track_override: StringName = &"") -> Dictionary:
	var district := _district_for(activity, track_override)
	var variation := _variation_for(activity)
	var base := (DISTRICT_ARRANGEMENTS[district] as Dictionary).duplicate(true)
	var modifier := (VARIATION_MODIFIERS[variation] as Dictionary).duplicate(true)
	base[&"district"] = district
	base[&"variation"] = variation
	base[&"activity"] = activity
	base[&"bpm"] = float(base.get(&"bpm", 143.0)) + float(modifier.get(&"bpm_add", 0.0))
	base[&"transpose"] = int(base.get(&"transpose", 0)) + int(modifier.get(&"transpose_add", 0))
	base[&"rhythm_seed"] = int(base.get(&"rhythm_seed", 0)) + int(modifier.get(&"seed_add", 0))
	base[&"drive_density"] = float(modifier.get(&"drive_density", 1.0))
	base[&"tension_bias"] = float(modifier.get(&"tension_bias", 0.8))
	base[&"identity"] = StringName("%s_%s" % [String(district), String(variation)])
	base[&"contract_hash"] = _arrangement_hash(base)
	return base


static func get_arrangement_hash(activity: StringName, track_override: StringName = &"") -> StringName:
	return StringName(get_arrangement_contract(activity, track_override).get(&"contract_hash", &""))


static func get_music_state_mix(state: StringName) -> Dictionary:
	return (MUSIC_STATE_MIXES.get(state, MUSIC_STATE_MIXES[STATE_RACING]) as Dictionary).duplicate(true)


static func get_bus_routing_contract() -> Dictionary:
	return {
		&"music": MUSIC_BUS_NAME,
		&"feedback": SFX_BUS_NAME,
		&"engine": ENGINE_BUS_NAME,
		&"commentary": COMMENTARY_BUS_NAME,
		&"crowd": CROWD_BUS_NAME,
		&"interface": INTERFACE_BUS_NAME,
	}


static func get_transition_contract() -> Dictionary:
	return {
		&"arrangement_crossfade_seconds": MUSIC_CROSSFADE_SECONDS,
		&"minimum_stem_transition_seconds": 0.35,
		&"close_battle_enter_samples": CLOSE_BATTLE_ENTER_SAMPLES,
		&"close_battle_exit_samples": CLOSE_BATTLE_EXIT_SAMPLES,
	}


static func get_flow_denied_audio_contract() -> Dictionary:
	return {
		&"cue": &"flow_denied",
		&"bus": SFX_BUS_NAME,
		&"start_hz": FLOW_DENIED_CUE_START_HZ,
		&"end_hz": FLOW_DENIED_CUE_END_HZ,
		&"duration": FLOW_DENIED_CUE_DURATION,
		&"volume_db": FLOW_DENIED_CUE_VOLUME_DB,
		&"cooldown_usec": FLOW_DENIED_CUE_COOLDOWN_USEC,
		&"pooled_voices": VOICE_COUNT,
	}


static func get_landing_prediction_audio_contract() -> Dictionary:
	return {
		&"bus": SFX_BUS_NAME,
		&"pooled_voices": VOICE_COUNT,
		&"kinds": LANDING_PREDICTION_FEEDBACK_CONTRACT.duplicate(true),
	}


static func get_rider_voice_audio_contract() -> Dictionary:
	return {
		&"bus": COMMENTARY_BUS_NAME,
		&"cue": &"rider_exertion",
		&"cooldown_usec": RIDER_VOICE_FEEDBACK_COOLDOWN_USEC,
		&"profiles": RIDER_VOICE_PROFILES.duplicate(true),
	}


func get_rider_voice_feedback_snapshot() -> Dictionary:
	return {
		&"count": _rider_voice_feedback_count,
		&"suppressed_count": _rider_voice_feedback_suppressed_count,
		&"last_voice_id": _last_rider_voice_id,
		&"last_context": _last_rider_voice_context,
		&"last_pitch": _last_rider_voice_pitch,
		&"cue_ready": _cues.has(&"rider_exertion"),
		&"contract": get_rider_voice_audio_contract(),
	}


static func get_interface_feedback_contract() -> Dictionary:
	return {
		&"bus": INTERFACE_BUS_NAME,
		&"cooldown_usec": INTERFACE_FEEDBACK_COOLDOWN_USEC,
		&"pooled_voices": VOICE_COUNT,
		&"kinds": INTERFACE_FEEDBACK_CONTRACT.duplicate(true),
	}


static func get_competition_feedback_contract() -> Dictionary:
	return {
		&"commentary_bus": COMMENTARY_BUS_NAME,
		&"crowd_bus": CROWD_BUS_NAME,
		&"commentary_cooldown_usec": COMMENTARY_FEEDBACK_COOLDOWN_USEC,
		&"crowd_cooldown_usec": CROWD_FEEDBACK_COOLDOWN_USEC,
		&"pooled_voices": VOICE_COUNT,
		&"commentary_kinds": COMMENTARY_FEEDBACK_CONTRACT.duplicate(true),
		&"crowd_kinds": CROWD_FEEDBACK_CONTRACT.duplicate(true),
	}


static func get_sponsor_feedback_contract() -> Dictionary:
	return {
		&"bus": COMMENTARY_BUS_NAME,
		&"pooled_voices": VOICE_COUNT,
		&"identities": SPONSOR_FEEDBACK_CONTRACT.duplicate(true),
	}


func get_sponsor_feedback_snapshot() -> Dictionary:
	var cue_ready: Dictionary[StringName, bool] = {}
	for raw_sponsor_id: Variant in SPONSOR_FEEDBACK_CONTRACT:
		var spec := SPONSOR_FEEDBACK_CONTRACT[raw_sponsor_id] as Dictionary
		var cue := StringName(spec.get(&"cue", &""))
		cue_ready[StringName(raw_sponsor_id)] = not cue.is_empty() and _cues.has(cue)
	return {
		&"count": _sponsor_feedback_count,
		&"last_sponsor_id": _last_sponsor_feedback_id,
		&"last_cue": _last_sponsor_feedback_cue,
		&"cue_ready": cue_ready,
		&"contract": get_sponsor_feedback_contract(),
	}


func get_racecraft_audio_feedback_snapshot() -> Dictionary:
	var landing_cues_ready: Dictionary[StringName, bool] = {}
	for raw_kind: Variant in LANDING_PREDICTION_FEEDBACK_CONTRACT:
		var spec := LANDING_PREDICTION_FEEDBACK_CONTRACT[raw_kind] as Dictionary
		var cue := StringName(spec.get(&"cue", &""))
		landing_cues_ready[StringName(raw_kind)] = not cue.is_empty() and _cues.has(cue)
	return {
		&"flow_denied_cue_count": _flow_denied_cue_count,
		&"flow_denied_suppressed_count": _flow_denied_suppressed_count,
		&"last_flow_denied_payload": _last_flow_denied_payload.duplicate(true),
		&"flow_denied_cue_ready": _cues.has(&"flow_denied"),
		&"freestyle_feedback_count": _freestyle_feedback_count,
		&"last_freestyle_feedback": _last_freestyle_feedback.duplicate(true),
		&"freestyle_cue_ready": _cues.has(&"racecraft"),
		&"landing_prediction_feedback_count": _landing_prediction_feedback_count,
		&"last_landing_prediction_kind": _last_landing_prediction_kind,
		&"last_landing_prediction_snapshot": _last_landing_prediction_snapshot.duplicate(true),
		&"landing_prediction_cues_ready": landing_cues_ready,
	}


func get_interface_feedback_snapshot() -> Dictionary:
	var cue_ready: Dictionary[StringName, bool] = {}
	for raw_kind: Variant in INTERFACE_FEEDBACK_CONTRACT:
		var spec := INTERFACE_FEEDBACK_CONTRACT[raw_kind] as Dictionary
		var cue := StringName(spec.get(&"cue", &""))
		cue_ready[StringName(raw_kind)] = not cue.is_empty() and _cues.has(cue)
	return {
		&"count": _interface_feedback_count,
		&"suppressed_count": _interface_feedback_suppressed_count,
		&"last_kind": _last_interface_feedback_kind,
		&"last_context": _last_interface_feedback_context,
		&"cue_ready": cue_ready,
		&"contract": get_interface_feedback_contract(),
	}


func get_competition_feedback_snapshot() -> Dictionary:
	var commentary_ready: Dictionary[StringName, bool] = {}
	for raw_kind: Variant in COMMENTARY_FEEDBACK_CONTRACT:
		var commentary_spec := COMMENTARY_FEEDBACK_CONTRACT[raw_kind] as Dictionary
		var commentary_cue := StringName(commentary_spec.get(&"cue", &""))
		commentary_ready[StringName(raw_kind)] = (
			not commentary_cue.is_empty() and _cues.has(commentary_cue)
		)
	var crowd_ready: Dictionary[StringName, bool] = {}
	for raw_kind: Variant in CROWD_FEEDBACK_CONTRACT:
		var crowd_spec := CROWD_FEEDBACK_CONTRACT[raw_kind] as Dictionary
		var crowd_cue := StringName(crowd_spec.get(&"cue", &""))
		crowd_ready[StringName(raw_kind)] = not crowd_cue.is_empty() and _cues.has(crowd_cue)
	return {
		&"commentary_count": _commentary_feedback_count,
		&"commentary_suppressed_count": _commentary_feedback_suppressed_count,
		&"last_commentary_kind": _last_commentary_feedback_kind,
		&"last_commentary_context": _last_commentary_feedback_context,
		&"integrity_transition_count": _integrity_audio_transition_count,
		&"last_integrity_warning": _last_integrity_audio_warning,
		&"crowd_count": _crowd_feedback_count,
		&"crowd_suppressed_count": _crowd_feedback_suppressed_count,
		&"last_crowd_kind": _last_crowd_feedback_kind,
		&"last_crowd_context": _last_crowd_feedback_context,
		&"commentary_ready": commentary_ready,
		&"crowd_ready": crowd_ready,
		&"contract": get_competition_feedback_contract(),
	}


func _exit_tree() -> void:
	shutdown()


func shutdown() -> void:
	if _shut_down:
		return
	_shut_down = true
	_audio_enabled = false
	if _music_prepare_thread != null and _music_prepare_thread.is_started():
		_music_prepare_thread.wait_to_finish()
	_music_prepare_thread = null
	_music_prepare_hash = &""
	_music_prepare_contract.clear()
	for voice: AudioStreamPlayer in _voices:
		voice.stop()
		voice.stream = null
		voice.queue_free()
	_voices.clear()
	if _music_transition_tween != null:
		_music_transition_tween.kill()
		_music_transition_tween = null
	if _stem_tween != null:
		_stem_tween.kill()
		_stem_tween = null
	for bank: Dictionary in _music_banks:
		for stem: StringName in MUSIC_STEMS:
			var player := bank.get(stem) as AudioStreamPlayer
			if player != null:
				player.stop()
				player.stream = null
				player.queue_free()
	_music_banks.clear()
	_cues.clear()


func _connect_event_bus() -> void:
	if not EventBus.interface_feedback_requested.is_connected(_on_interface_feedback_requested):
		EventBus.interface_feedback_requested.connect(_on_interface_feedback_requested)
	if not EventBus.rider_voice_preview_requested.is_connected(_on_rider_voice_preview_requested):
		EventBus.rider_voice_preview_requested.connect(_on_rider_voice_preview_requested)
	if not EventBus.race_countdown_changed.is_connected(_on_countdown_changed):
		EventBus.race_countdown_changed.connect(_on_countdown_changed)
	if not EventBus.checkpoint_passed.is_connected(_on_checkpoint_passed):
		EventBus.checkpoint_passed.connect(_on_checkpoint_passed)
	if not EventBus.race_finished.is_connected(_on_race_finished):
		EventBus.race_finished.connect(_on_race_finished)
	if not EventBus.race_results_ready.is_connected(_on_race_results_ready):
		EventBus.race_results_ready.connect(_on_race_results_ready)
	if not EventBus.race_reset.is_connected(_on_race_reset):
		EventBus.race_reset.connect(_on_race_reset)
	if not EventBus.race_started.is_connected(_on_race_started):
		EventBus.race_started.connect(_on_race_started)
	if not EventBus.activity_prepared.is_connected(_on_activity_prepared):
		EventBus.activity_prepared.connect(_on_activity_prepared)
	if not EventBus.activity_completed.is_connected(_on_activity_completed):
		EventBus.activity_completed.connect(_on_activity_completed)
	if not EventBus.activity_started.is_connected(_on_activity_started):
		EventBus.activity_started.connect(_on_activity_started)
	if not EventBus.freestyle_trick_scored.is_connected(_on_freestyle_trick_scored):
		EventBus.freestyle_trick_scored.connect(_on_freestyle_trick_scored)


func _connect_race_snapshot_source(bike: Node) -> void:
	var parent := bike.get_parent()
	if parent == null:
		return
	var source := parent.find_child("RaceController", true, false)
	if source == null:
		return
	_race_snapshot_source = source
	_connect_source_signal(source, &"session_updated", Callable(self, &"_on_session_updated"))
	_connect_source_signal(source, &"field_updated", Callable(self, &"_on_field_updated"))
	_connect_source_signal(source, &"lap_completed", Callable(self, &"_on_lap_completed"))
	_connect_source_signal(source, &"race_moment", Callable(self, &"_on_race_moment"))
	_connect_source_signal(source, &"integrity_updated", Callable(self, &"_on_integrity_updated"))
	_connect_source_signal(source, &"results_ready", Callable(self, &"_on_source_results_ready"))


func _connect_source_signal(source: Node, signal_name: StringName, callable: Callable) -> void:
	if source.has_signal(signal_name) and not source.is_connected(signal_name, callable):
		source.connect(signal_name, callable)


func _build_cues() -> void:
	for raw_kind: Variant in INTERFACE_FEEDBACK_CONTRACT:
		var spec := INTERFACE_FEEDBACK_CONTRACT[raw_kind] as Dictionary
		_cues[StringName(spec.get(&"cue", &""))] = _make_sweep(
			float(spec.get(&"start_hz", 440.0)),
			float(spec.get(&"end_hz", 440.0)),
			float(spec.get(&"duration", 0.08)),
			float(spec.get(&"amplitude", 0.2)),
			float(spec.get(&"harmonic", 0.1))
		)
	for raw_sponsor_id: Variant in SPONSOR_FEEDBACK_CONTRACT:
		var sponsor_spec := SPONSOR_FEEDBACK_CONTRACT[raw_sponsor_id] as Dictionary
		_cues[StringName(sponsor_spec.get(&"cue", &"contract"))] = _make_sweep(
			float(sponsor_spec.get(&"start_hz", 440.0)),
			float(sponsor_spec.get(&"end_hz", 1180.0)),
			float(sponsor_spec.get(&"duration", 0.48)),
			float(sponsor_spec.get(&"amplitude", 0.38)),
			float(sponsor_spec.get(&"harmonic", 0.30))
		)
	for raw_kind: Variant in COMMENTARY_FEEDBACK_CONTRACT:
		var commentary_spec := COMMENTARY_FEEDBACK_CONTRACT[raw_kind] as Dictionary
		_cues[StringName(commentary_spec.get(&"cue", &""))] = _make_sweep(
			float(commentary_spec.get(&"start_hz", 440.0)),
			float(commentary_spec.get(&"end_hz", 660.0)),
			float(commentary_spec.get(&"duration", 0.20)),
			float(commentary_spec.get(&"amplitude", 0.24)),
			float(commentary_spec.get(&"harmonic", 0.24))
		)
	for raw_kind: Variant in CROWD_FEEDBACK_CONTRACT:
		var crowd_spec := CROWD_FEEDBACK_CONTRACT[raw_kind] as Dictionary
		_cues[StringName(crowd_spec.get(&"cue", &""))] = _make_crowd_swell(
			float(crowd_spec.get(&"duration", 0.5)),
			float(crowd_spec.get(&"amplitude", 0.24)),
			float(crowd_spec.get(&"brightness", 0.55)),
			float(crowd_spec.get(&"rise_ratio", 0.2))
		)
	for raw_kind: Variant in LANDING_PREDICTION_FEEDBACK_CONTRACT:
		var landing_spec := LANDING_PREDICTION_FEEDBACK_CONTRACT[raw_kind] as Dictionary
		_cues[StringName(landing_spec.get(&"cue", &""))] = _make_sweep(
			float(landing_spec.get(&"start_hz", 420.0)),
			float(landing_spec.get(&"end_hz", 240.0)),
			float(landing_spec.get(&"duration", 0.16)),
			float(landing_spec.get(&"amplitude", 0.22)),
			float(landing_spec.get(&"harmonic", 0.16))
		)
	_cues[&"count"] = _make_sweep(390.0, 390.0, 0.09, 0.34, 0.12)
	_cues[&"go"] = _make_sweep(520.0, 880.0, 0.20, 0.38, 0.18)
	_cues[&"gate"] = _make_sweep(660.0, 920.0, 0.13, 0.32, 0.16)
	_cues[&"flow"] = _make_sweep(540.0, 760.0, 0.16, 0.30, 0.22)
	_cues[&"boost"] = _make_sweep(145.0, 510.0, 0.34, 0.42, 0.34)
	_cues[&"finish"] = _make_sweep(430.0, 860.0, 0.42, 0.38, 0.28)
	_cues[&"route"] = _make_sweep(310.0, 980.0, 0.30, 0.36, 0.25)
	_cues[&"contract"] = _make_sweep(440.0, 1180.0, 0.48, 0.38, 0.30)
	_cues[&"landing"] = _make_sweep(118.0, 48.0, 0.24, 0.46, 0.42)
	_cues[&"racecraft"] = _make_sweep(185.0, 640.0, 0.18, 0.32, 0.28)
	# A short voiced effort contour. Its profile-specific pitch is selected at
	# playback, so identity previews and riding reactions use one pooled sample.
	_cues[&"rider_exertion"] = _make_sweep(172.0, 122.0, 0.23, 0.22, 0.68)
	# A brief descending, lower-level refusal cue. It is deliberately unlike the
	# rising racecraft success sound so an unaffordable press cannot read as a win.
	_cues[&"flow_denied"] = _make_sweep(
		FLOW_DENIED_CUE_START_HZ,
		FLOW_DENIED_CUE_END_HZ,
		FLOW_DENIED_CUE_DURATION,
		0.24,
		0.16
	)


func _make_sweep(start_hz: float, end_hz: float, duration: float, amplitude: float, harmonic: float) -> AudioStreamWAV:
	var sample_count := maxi(int(duration * MIX_RATE), 1)
	var data := PackedByteArray()
	data.resize(sample_count * 2)
	var phase := 0.0
	var inv_count := 1.0 / float(sample_count)
	var inv_mix := 1.0 / float(MIX_RATE)
	var hz_span := end_hz - start_hz
	var inv_attack := 1.0 / 0.055
	var amp_scale := amplitude * 32767.0
	for sample_index: int in sample_count:
		var progress := float(sample_index) * inv_count
		var frequency := start_hz + hz_span * (progress * progress)
		phase += frequency * inv_mix
		phase -= float(int(phase))
		var attack := minf(progress * inv_attack, 1.0)
		var rem := 1.0 - progress
		var envelope := attack * rem * sqrt(rem)
		var theta := phase * TAU
		var wave := sin(theta) + sin(theta * 2.0) * harmonic
		data.encode_s16(sample_index * 2, clampi(int(wave * envelope * amp_scale), -32768, 32767))
	var wave_stream := AudioStreamWAV.new()
	wave_stream.format = AudioStreamWAV.FORMAT_16_BITS
	wave_stream.mix_rate = MIX_RATE
	wave_stream.stereo = false
	wave_stream.data = data
	return wave_stream


func _make_crowd_swell(
	duration: float,
	amplitude: float,
	brightness: float,
	rise_ratio: float
) -> AudioStreamWAV:
	## Deterministic, band-shaped noise reads as a human swell without shipping a
	## repeated stock cheer. Each semantic reaction has its own envelope/timbre.
	var sample_count := maxi(int(duration * MIX_RATE), 1)
	var data := PackedByteArray()
	data.resize(sample_count * 2)
	var seed := 0x4d595df4
	var filtered_noise := 0.0
	var low_noise := 0.0
	var inv_count := 1.0 / float(sample_count)
	var clamped_bright := clampf(brightness, 0.08, 0.92)
	var inv_rise := 1.0 / maxf(rise_ratio, 0.01)
	var amp_scale := amplitude * 32767.0
	var inv_noise_norm := 1.0 / float(0x3fffffff)
	var pulse_omega := TAU * 7.0 * inv_count
	for sample_index: int in sample_count:
		var progress := float(sample_index) * inv_count
		seed = int((seed * 1_103_515_245 + 12_345) & 0x7fffffff)
		var white := float(seed) * inv_noise_norm - 1.0
		filtered_noise += (white - filtered_noise) * clamped_bright
		low_noise += (white - low_noise) * 0.045
		var attack := minf(progress * inv_rise, 1.0)
		var rem := maxf(1.0 - progress, 0.0)
		var release := sqrt(rem * sqrt(rem))
		var pulse := 0.82 + sin(float(sample_index) * pulse_omega) * 0.08
		var crowd_wave := filtered_noise * 0.68 + low_noise * 0.52
		data.encode_s16(
			sample_index * 2,
			clampi(int(crowd_wave * attack * release * pulse * amp_scale), -32768, 32767)
		)
	var wave_stream := AudioStreamWAV.new()
	wave_stream.format = AudioStreamWAV.FORMAT_16_BITS
	wave_stream.mix_rate = MIX_RATE
	wave_stream.stereo = false
	wave_stream.data = data
	return wave_stream


func _build_music() -> void:
	for bank_index: int in 2:
		var bank: Dictionary = {}
		for stem: StringName in MUSIC_STEMS:
			var player := AudioStreamPlayer.new()
			player.name = "Music%s_%s" % ["A" if bank_index == 0 else "B", String(stem)]
			player.bus = MUSIC_BUS_NAME
			player.playback_type = AudioServer.PLAYBACK_TYPE_STREAM
			player.volume_db = MUSIC_SILENCE_DB
			add_child(player)
			bank[stem] = player
		_music_banks.append(bank)
	var garage_contract := get_arrangement_contract(&"CIRCUIT", &"QUARRY")
	var garage_hash := StringName(garage_contract.get(&"contract_hash", &""))
	_cache_music_streams(garage_hash, {
		&"BASE": _configure_baked_music_loop(BAKED_QUARRY_STANDARD_BASE),
		&"DRIVE": _configure_baked_music_loop(BAKED_QUARRY_STANDARD_DRIVE),
		&"TENSION": _configure_baked_music_loop(BAKED_QUARRY_STANDARD_TENSION),
		&"RESULTS": _configure_baked_music_loop(BAKED_QUARRY_STANDARD_RESULTS),
	})
	_select_arrangement(&"CIRCUIT", &"QUARRY", true)


static func _configure_baked_music_loop(source: AudioStreamWAV) -> AudioStreamWAV:
	var stream := source.duplicate() as AudioStreamWAV
	stream.loop_mode = AudioStreamWAV.LOOP_FORWARD
	stream.loop_begin = 0
	stream.loop_end = roundi(stream.get_length() * float(stream.mix_rate))
	return stream


func _select_arrangement(activity: StringName, track_override: StringName = &"", immediate: bool = false) -> void:
	var contract := get_arrangement_contract(activity, track_override)
	var new_hash := StringName(contract.get(&"contract_hash", &""))
	var previous_hash := _active_arrangement_hash
	_current_activity = activity
	_current_track = StringName(contract.get(&"district", &"QUARRY"))
	_current_arrangement = contract
	_active_arrangement_hash = new_hash
	if not _audio_enabled or _music_banks.is_empty() or previous_hash == new_hash:
		return
	if immediate or previous_hash.is_empty():
		_assign_bank_streams(_active_music_bank, contract)
		_start_bank(_active_music_bank)
		_apply_stem_mix(true)
		return
	if _music_transition_tween != null:
		_music_transition_tween.kill()
	if _stem_tween != null:
		_stem_tween.kill()
		_stem_tween = null
	var old_bank := _active_music_bank
	var next_bank := 1 - old_bank
	_stop_bank(next_bank)
	_assign_bank_streams(next_bank, contract)
	_set_bank_silence(next_bank)
	_start_bank(next_bank)
	_active_music_bank = next_bank
	var target_mix := _target_mix_for_state(_music_state)
	_music_transition_tween = create_tween().set_parallel(true)
	for stem: StringName in MUSIC_STEMS:
		var old_player := _music_banks[old_bank].get(stem) as AudioStreamPlayer
		var new_player := _music_banks[next_bank].get(stem) as AudioStreamPlayer
		_music_transition_tween.tween_property(old_player, "volume_db", MUSIC_SILENCE_DB, MUSIC_CROSSFADE_SECONDS).set_trans(Tween.TRANS_SINE).set_ease(Tween.EASE_IN_OUT)
		_music_transition_tween.tween_property(new_player, "volume_db", float(target_mix.get(stem, MUSIC_SILENCE_DB)), MUSIC_CROSSFADE_SECONDS).set_trans(Tween.TRANS_SINE).set_ease(Tween.EASE_IN_OUT)
	_music_transition_tween.chain().tween_callback(Callable(self, &"_finish_arrangement_crossfade").bind(old_bank))


func _assign_bank_streams(bank_index: int, contract: Dictionary) -> void:
	var streams := _streams_for_contract(contract)
	for stem: StringName in MUSIC_STEMS:
		var player := _music_banks[bank_index].get(stem) as AudioStreamPlayer
		player.stream = streams.get(stem) as AudioStreamWAV


func _start_bank(bank_index: int) -> void:
	for stem: StringName in MUSIC_STEMS:
		var player := _music_banks[bank_index].get(stem) as AudioStreamPlayer
		if player.stream != null and not player.playing:
			player.play()


func _stop_bank(bank_index: int) -> void:
	if bank_index < 0 or bank_index >= _music_banks.size():
		return
	for stem: StringName in MUSIC_STEMS:
		var player := _music_banks[bank_index].get(stem) as AudioStreamPlayer
		player.stop()


func _set_bank_silence(bank_index: int) -> void:
	for stem: StringName in MUSIC_STEMS:
		var player := _music_banks[bank_index].get(stem) as AudioStreamPlayer
		player.volume_db = MUSIC_SILENCE_DB


func _finish_arrangement_crossfade(old_bank: int) -> void:
	if old_bank != _active_music_bank:
		_stop_bank(old_bank)
		_set_bank_silence(old_bank)
	_music_transition_tween = null
	_apply_stem_mix(false)


static func _streams_for_contract(contract: Dictionary) -> Dictionary:
	var contract_hash := StringName(contract.get(&"contract_hash", &""))
	if _music_stream_cache.has(contract_hash):
		return _music_stream_cache[contract_hash]
	var streams: Dictionary = {}
	for stem: StringName in MUSIC_STEMS:
		streams[stem] = _make_music_loop(stem, contract)
	_cache_music_streams(contract_hash, streams)
	return streams


static func _cache_music_streams(contract_hash: StringName, streams: Dictionary) -> void:
	if contract_hash.is_empty() or _music_stream_cache.has(contract_hash):
		return
	while _music_cache_order.size() >= MAX_CACHED_ARRANGEMENTS:
		var expired: StringName = _music_cache_order.pop_front()
		_music_stream_cache.erase(expired)
	_music_stream_cache[contract_hash] = streams
	_music_cache_order.append(contract_hash)


static func _render_music_data_for_contract(contract: Dictionary) -> Dictionary:
	var rendered_data: Dictionary = {}
	for stem: StringName in MUSIC_STEMS:
		rendered_data[stem] = _make_music_loop_data(stem, contract)
	return rendered_data


static func build_baked_arrangement(
	activity: StringName,
	track_override: StringName = &""
) -> Dictionary:
	## Build-time entry point used by the audio asset baker. Keeping synthesis in
	## one authority guarantees the baked garage mix matches adaptive race mixes.
	var contract := get_arrangement_contract(activity, track_override)
	var streams: Dictionary = {}
	for stem: StringName in MUSIC_STEMS:
		streams[stem] = _make_music_loop(stem, contract)
	return {
		&"contract": contract,
		&"streams": streams,
	}


static func _make_music_loop(layer: StringName, contract: Dictionary) -> AudioStreamWAV:
	return _music_stream_from_data(_make_music_loop_data(layer, contract))


static func _make_music_loop_data(layer: StringName, contract: Dictionary) -> PackedByteArray:
	var seconds_per_beat := 60.0 / float(contract.get(&"bpm", 143.0))
	var sample_count := int(MUSIC_BEATS * seconds_per_beat * MIX_RATE)
	match layer:
		&"BASE":
			return _make_base_loop_data(sample_count, seconds_per_beat, contract)
		&"DRIVE":
			return _make_drive_loop_data(sample_count, seconds_per_beat, contract)
		&"TENSION":
			return _make_tension_loop_data(sample_count, seconds_per_beat, contract)
		&"RESULTS":
			return _make_results_loop_data(sample_count, seconds_per_beat, contract)
	var empty := PackedByteArray()
	empty.resize(sample_count * 2)
	return empty


static func _make_base_loop_data(sample_count: int, seconds_per_beat: float, contract: Dictionary) -> PackedByteArray:
	var data := PackedByteArray()
	data.resize(sample_count * 2)
	var pattern: Array = contract.get(&"bass", []) as Array
	var pattern_size := maxi(pattern.size(), 1)
	var transpose := int(contract.get(&"transpose", 0))
	var half_beat_sec := seconds_per_beat * 0.5
	var bass_omega := PackedFloat32Array()
	bass_omega.resize(pattern_size)
	for idx: int in pattern.size():
		var note := int(pattern[idx])
		bass_omega[idx] = _midi_to_hz(note + transpose) * half_beat_sec * TAU if note >= 0 else -1.0
	var district := StringName(contract.get(&"district", &"QUARRY"))
	var kick_mask := (1 << 0) | (1 << 3) | (1 << 4) | (1 << 7)
	if district == &"PINE":
		kick_mask = (1 << 0) | (1 << 4) | (1 << 6)
	elif district == &"MESA_MX":
		kick_mask = (1 << 0) | (1 << 2) | (1 << 3) | (1 << 5) | (1 << 7)
	var rhythm_seed := int(contract.get(&"rhythm_seed", 0))
	var bass_env_lut := PackedFloat32Array()
	bass_env_lut.resize(512)
	for idx: int in 512:
		var p := float(idx) / 512.0
		bass_env_lut[idx] = minf(p * 18.0, 1.0) * pow(1.0 - p, 0.32) * 0.34
	var kick_lut := PackedFloat32Array()
	kick_lut.resize(1024)
	for idx: int in 1024:
		var p := float(idx) / 1024.0
		var kt := p * half_beat_sec
		var kp := 42.0 * kt + 5.0 * (1.0 - exp(-kt * 18.0))
		kick_lut[idx] = sin(kp * TAU) * exp(-p * 7.0) * 0.50
	var snare_tone_lut := PackedFloat32Array()
	var snare_env_lut := PackedFloat32Array()
	snare_tone_lut.resize(1024)
	snare_env_lut.resize(1024)
	var snare_omega := seconds_per_beat * 142.0 * TAU
	for idx: int in 1024:
		var p := float(idx) / 1024.0
		snare_tone_lut[idx] = sin(p * snare_omega) * 0.48
		snare_env_lut[idx] = exp(-p * 13.0) * 0.17
	var hat_env_lut := PackedFloat32Array()
	hat_env_lut.resize(256)
	for idx: int in 256:
		hat_env_lut[idx] = exp(-(float(idx) / 256.0) * 24.0)
	var beats_per_sample := 1.0 / (float(MIX_RATE) * seconds_per_beat)
	var inv_chip := 1.0 / 32767.5
	for sample_index: int in sample_count:
		var beat := float(sample_index) * beats_per_sample
		var b2 := beat * 2.0
		var b2_i := int(b2)
		var half_phase := b2 - float(b2_i)
		var omega := bass_omega[b2_i % pattern_size]
		var bass := 0.0
		if omega > 0.0:
			var theta := half_phase * omega
			var fundamental := sin(theta)
			var f_clip := fundamental * 1.8
			var f_clip2 := f_clip * f_clip
			var soft_fund := f_clip * (27.0 + f_clip2) / (27.0 + 9.0 * f_clip2)
			bass = (fundamental * 0.56 + sin(theta * 0.5) * 0.30 + soft_fund * 0.14) * bass_env_lut[int(half_phase * 511.0)]
		var eighth_index := b2_i & 7
		var kick := kick_lut[int(half_phase * 1023.0)] if ((kick_mask >> eighth_index) & 1) != 0 else 0.0
		var b_i := int(beat)
		var snare := 0.0
		if (b_i & 1) == 1:
			var beat_phase := beat - float(b_i)
			var s_idx := int(beat_phase * 1023.0)
			var n_seed := ((sample_index + rhythm_seed) * 1103515245 + 12345) & 0x7fffffff
			var noise := float(n_seed & 65535) * inv_chip - 1.0
			snare = (noise * 0.52 + snare_tone_lut[s_idx]) * snare_env_lut[s_idx]
		var b4 := beat * 4.0
		var quarter_phase := b4 - float(int(b4))
		var h_seed := ((int(sample_index / 3) + rhythm_seed) * 1103515245 + 12345) & 0x7fffffff
		var hat_noise := float(h_seed & 65535) * inv_chip - 1.0
		var hat := hat_noise * hat_env_lut[int(quarter_phase * 255.0)] * (0.028 if (eighth_index & 1) == 0 else 0.018)
		var x := (bass + kick + snare + hat) * 1.18
		var x2 := x * x
		var soft := clampf(x * (27.0 + x2) / (27.0 + 9.0 * x2), -1.0, 1.0)
		data.encode_s16(sample_index * 2, clampi(int(soft * 32767.0), -32768, 32767))
	return data


static func _make_drive_loop_data(sample_count: int, seconds_per_beat: float, contract: Dictionary) -> PackedByteArray:
	var data := PackedByteArray()
	data.resize(sample_count * 2)
	var pattern: Array = contract.get(&"lead", []) as Array
	var pattern_size := maxi(pattern.size(), 1)
	var transpose := int(contract.get(&"transpose", 0))
	var half_beat_sec := seconds_per_beat * 0.5
	var quarter_beat_sec := seconds_per_beat * 0.25
	var lead_cycles := PackedFloat32Array()
	lead_cycles.resize(pattern_size)
	for idx: int in pattern.size():
		var note := int(pattern[idx])
		lead_cycles[idx] = _midi_to_hz(note - 12 + transpose) * half_beat_sec if note >= 0 else -1.0
	var roots: Array = contract.get(&"chord_roots", []) as Array
	var qualities: Array = contract.get(&"chord_qualities", []) as Array
	var bar_count := maxi(roots.size(), 1)
	var arp_cycles := PackedFloat32Array()
	arp_cycles.resize(bar_count * 16)
	for bar_idx: int in bar_count:
		var root_note := int(roots[bar_idx]) if bar_idx < roots.size() else 48
		var third := 3 if (bar_idx < qualities.size() and StringName(qualities[bar_idx]) == &"MINOR") else 4
		var chord_offsets := [0, third, 7, 12]
		for step: int in 16:
			var arp_note := root_note + int(chord_offsets[(step + bar_idx) & 3]) + transpose
			arp_cycles[bar_idx * 16 + step] = _midi_to_hz(arp_note) * quarter_beat_sec
	var drive_scale := 0.028 * float(contract.get(&"drive_density", 1.0))
	var lead_env_lut := PackedFloat32Array()
	var lead_vib_lut := PackedFloat32Array()
	lead_env_lut.resize(512)
	lead_vib_lut.resize(512)
	var vib_omega := half_beat_sec * 6.1 * TAU
	for idx: int in 512:
		var p := float(idx) / 512.0
		lead_env_lut[idx] = minf(p * 24.0, 1.0) * pow(1.0 - p, 0.6) * 0.23
		lead_vib_lut[idx] = sin(p * vib_omega) * 0.0035
	var arp_env_lut := PackedFloat32Array()
	arp_env_lut.resize(256)
	for idx: int in 256:
		var rem := 1.0 - float(idx) / 256.0
		arp_env_lut[idx] = rem * sqrt(rem) * drive_scale
	var beats_per_sample := 1.0 / (float(MIX_RATE) * seconds_per_beat)
	for sample_index: int in sample_count:
		var beat := float(sample_index) * beats_per_sample
		var b2 := beat * 2.0
		var b2_i := int(b2)
		var half_phase := b2 - float(b2_i)
		var l_cycles := lead_cycles[b2_i % pattern_size]
		var lead := 0.0
		if l_cycles > 0.0:
			var l_idx := int(half_phase * 511.0)
			var phase := half_phase * l_cycles + lead_vib_lut[l_idx]
			var frac := phase - floorf(phase)
			var tri := 1.0 - 4.0 * absf(frac - 0.5)
			var pls := 1.0 if frac < 0.5 else -1.0
			lead = (sin(frac * TAU) * 0.62 + tri * 0.28 + pls * 0.10) * lead_env_lut[l_idx]
		var b4 := beat * 4.0
		var b4_i := int(b4)
		var sixteenth_phase := b4 - float(b4_i)
		var bar_index := int(beat * 0.25) % bar_count
		var a_phase := sixteenth_phase * arp_cycles[bar_index * 16 + (b4_i & 15)]
		var a_frac := a_phase - float(int(a_phase))
		var a_tri := 1.0 - 4.0 * absf(a_frac - 0.5)
		var arp := (a_tri * 0.8 + sin(a_frac * TAU) * 0.2) * arp_env_lut[int(sixteenth_phase * 255.0)]
		var x := (lead + arp) * 1.18
		var x2 := x * x
		var soft := clampf(x * (27.0 + x2) / (27.0 + 9.0 * x2), -1.0, 1.0)
		data.encode_s16(sample_index * 2, clampi(int(soft * 32767.0), -32768, 32767))
	return data


static func _make_tension_loop_data(sample_count: int, seconds_per_beat: float, contract: Dictionary) -> PackedByteArray:
	var data := PackedByteArray()
	data.resize(sample_count * 2)
	var roots: Array = contract.get(&"chord_roots", []) as Array
	var bar_count := maxi(roots.size(), 1)
	var transpose := int(contract.get(&"transpose", 0))
	var rhythm_seed := int(contract.get(&"rhythm_seed", 0))
	var seed_offset := rhythm_seed * 13
	var quarter_beat_sec := seconds_per_beat * 0.25
	var tension_bias := float(contract.get(&"tension_bias", 0.8))
	var offsets := [12, 19, 15, 22]
	var step_cycles := PackedFloat32Array()
	step_cycles.resize(bar_count * 16)
	for bar_idx: int in bar_count:
		var root_note := int(roots[bar_idx]) if bar_idx < roots.size() else 48
		for step: int in 16:
			var note := root_note + int(offsets[posmod(step + rhythm_seed, 4)]) + transpose
			step_cycles[bar_idx * 16 + step] = _midi_to_hz(note) * quarter_beat_sec
	var pulse_env_lut := PackedFloat32Array()
	var tick_env_lut := PackedFloat32Array()
	pulse_env_lut.resize(256)
	tick_env_lut.resize(256)
	for idx: int in 256:
		var p := float(idx) / 256.0
		pulse_env_lut[idx] = pow(1.0 - p, 1.1) * 0.052 * tension_bias
		tick_env_lut[idx] = exp(-p * 18.0) * 0.018 * tension_bias
	var beats_per_sample := 1.0 / (float(MIX_RATE) * seconds_per_beat)
	var inv_chip := 1.0 / 32767.5
	for sample_index: int in sample_count:
		var beat := float(sample_index) * beats_per_sample
		var b4 := beat * 4.0
		var b4_i := int(b4)
		var step_phase := b4 - float(b4_i)
		var bar_index := int(beat * 0.25) % bar_count
		var cyc := step_phase * step_cycles[bar_index * 16 + (b4_i & 15)]
		var frac := cyc - float(int(cyc))
		var env_idx := int(step_phase * 255.0)
		var pulse_wave := (1.0 if frac < 0.34 else -1.0) * pulse_env_lut[env_idx]
		var n_seed := ((sample_index + seed_offset) * 1103515245 + 12345) & 0x7fffffff
		var noise := float(n_seed & 65535) * inv_chip - 1.0
		var x := (pulse_wave + noise * tick_env_lut[env_idx]) * 1.18
		var x2 := x * x
		var soft := clampf(x * (27.0 + x2) / (27.0 + 9.0 * x2), -1.0, 1.0)
		data.encode_s16(sample_index * 2, clampi(int(soft * 32767.0), -32768, 32767))
	return data


static func _make_results_loop_data(sample_count: int, seconds_per_beat: float, contract: Dictionary) -> PackedByteArray:
	var data := PackedByteArray()
	data.resize(sample_count * 2)
	var roots: Array = contract.get(&"chord_roots", []) as Array
	var qualities: Array = contract.get(&"chord_qualities", []) as Array
	var bar_count := maxi(roots.size(), 1)
	var transpose := int(contract.get(&"transpose", 0))
	var bar_sec := seconds_per_beat * 4.0
	var two_beat_sec := seconds_per_beat * 2.0
	var root_omega := PackedFloat32Array()
	var third_omega := PackedFloat32Array()
	var fifth_omega := PackedFloat32Array()
	var resolve_omega := PackedFloat32Array()
	root_omega.resize(bar_count)
	third_omega.resize(bar_count)
	fifth_omega.resize(bar_count)
	resolve_omega.resize(bar_count)
	for bar_idx: int in bar_count:
		var r_note := (int(roots[bar_idx]) if bar_idx < roots.size() else 48) + transpose
		var third := 3 if (bar_idx < qualities.size() and StringName(qualities[bar_idx]) == &"MINOR") else 4
		root_omega[bar_idx] = _midi_to_hz(r_note) * bar_sec * TAU
		third_omega[bar_idx] = _midi_to_hz(r_note + third) * bar_sec * TAU
		fifth_omega[bar_idx] = _midi_to_hz(r_note + 7) * bar_sec * TAU
		var res_note := r_note + (12 if bar_idx == bar_count - 1 else 7)
		resolve_omega[bar_idx] = _midi_to_hz(res_note) * two_beat_sec * TAU
	var pad_env_lut := PackedFloat32Array()
	var res_env_lut := PackedFloat32Array()
	pad_env_lut.resize(1024)
	res_env_lut.resize(1024)
	for idx: int in 1024:
		var p := float(idx) / 1024.0
		pad_env_lut[idx] = minf(p * 12.0, 1.0) * pow(1.0 - p, 0.42) * 0.12
		res_env_lut[idx] = minf(p * 10.0, 1.0) * pow(1.0 - p, 1.2) * 0.045
	var beats_per_sample := 1.0 / (float(MIX_RATE) * seconds_per_beat)
	for sample_index: int in sample_count:
		var beat := float(sample_index) * beats_per_sample
		var bar_pos := beat * 0.25
		var bar_i := int(bar_pos)
		var bar_index := bar_i % bar_count
		var bar_phase := bar_pos - float(bar_i)
		var pad := (
			sin(bar_phase * root_omega[bar_index]) * 0.48
			+ sin(bar_phase * third_omega[bar_index]) * 0.28
			+ sin(bar_phase * fifth_omega[bar_index]) * 0.24
		) * pad_env_lut[int(bar_phase * 1023.0)]
		var half_pos := beat * 0.5
		var half_phase := half_pos - float(int(half_pos))
		var resolve := sin(half_phase * resolve_omega[bar_index]) * res_env_lut[int(half_phase * 1023.0)]
		var x := (pad + resolve) * 1.18
		var x2 := x * x
		var soft := clampf(x * (27.0 + x2) / (27.0 + 9.0 * x2), -1.0, 1.0)
		data.encode_s16(sample_index * 2, clampi(int(soft * 32767.0), -32768, 32767))
	return data


static func _music_stream_from_data(data: PackedByteArray) -> AudioStreamWAV:
	var stream := AudioStreamWAV.new()
	stream.format = AudioStreamWAV.FORMAT_16_BITS
	stream.mix_rate = MIX_RATE
	stream.stereo = false
	stream.loop_mode = AudioStreamWAV.LOOP_FORWARD
	stream.loop_begin = 0
	stream.loop_end = data.size() / 2
	stream.data = data
	return stream


static func _render_base_layer(beat: float, seconds_per_beat: float, sample_index: int, contract: Dictionary) -> float:
	var pattern: Array = contract.get(&"bass", []) as Array
	var half_step := posmod(int(floor(beat * 2.0)), pattern.size())
	var half_phase := fmod(beat * 2.0, 1.0)
	var bass_note := int(pattern[half_step])
	var transpose := int(contract.get(&"transpose", 0))
	var bass := 0.0
	if bass_note >= 0:
		var bass_hz := _midi_to_hz(bass_note + transpose)
		var bass_time := half_phase * seconds_per_beat * 0.5
		var envelope := minf(half_phase * 18.0, 1.0) * pow(1.0 - half_phase, 0.32)
		var fundamental := sin(bass_time * bass_hz * TAU)
		bass = (fundamental * 0.56 + sin(bass_time * bass_hz * 0.5 * TAU) * 0.30 + tanh(fundamental * 1.8) * 0.14) * envelope * 0.34
	var district := StringName(contract.get(&"district", &"QUARRY"))
	var kick_steps := [0, 3, 4, 7]
	if district == &"PINE":
		kick_steps = [0, 4, 6]
	elif district == &"MESA_MX":
		kick_steps = [0, 2, 3, 5, 7]
	var eighth_index := posmod(int(floor(beat * 2.0)), 8)
	var eighth_phase := fmod(beat * 2.0, 1.0)
	var kick := 0.0
	if eighth_index in kick_steps:
		var kick_time := eighth_phase * seconds_per_beat * 0.5
		var kick_phase := 42.0 * kick_time + 5.0 * (1.0 - exp(-kick_time * 18.0))
		kick = sin(kick_phase * TAU) * exp(-eighth_phase * 7.0) * 0.50
	var beat_index := posmod(int(floor(beat)), 4)
	var beat_phase := fmod(beat, 1.0)
	var snare := 0.0
	if beat_index in [1, 3]:
		snare = (_chip_noise(sample_index + int(contract.get(&"rhythm_seed", 0))) * 0.52 + sin(beat_phase * seconds_per_beat * 142.0 * TAU) * 0.48) * exp(-beat_phase * 13.0) * 0.17
	var quarter_phase := fmod(beat * 4.0, 1.0)
	var hat := _chip_noise(sample_index / 3 + int(contract.get(&"rhythm_seed", 0))) * exp(-quarter_phase * 24.0) * (0.028 if eighth_index % 2 == 0 else 0.018)
	return bass + kick + snare + hat


static func _render_drive_layer(beat: float, seconds_per_beat: float, contract: Dictionary) -> float:
	var pattern: Array = contract.get(&"lead", []) as Array
	var half_step := posmod(int(floor(beat * 2.0)), pattern.size())
	var half_phase := fmod(beat * 2.0, 1.0)
	var lead_note := int(pattern[half_step])
	var transpose := int(contract.get(&"transpose", 0))
	var lead := 0.0
	if lead_note >= 0:
		var lead_hz := _midi_to_hz(lead_note - 12 + transpose)
		var lead_time := half_phase * seconds_per_beat * 0.5
		var envelope := minf(half_phase * 24.0, 1.0) * pow(1.0 - half_phase, 0.6)
		var phase := lead_time * lead_hz + sin(lead_time * 6.1 * TAU) * 0.0035
		lead = (sin(phase * TAU) * 0.62 + _triangle(phase) * 0.28 + _pulse(phase, 0.5) * 0.10) * envelope * 0.23
	var roots: Array = contract.get(&"chord_roots", []) as Array
	var qualities: Array = contract.get(&"chord_qualities", []) as Array
	var sixteenth_step := posmod(int(floor(beat * 4.0)), 16)
	var sixteenth_phase := fmod(beat * 4.0, 1.0)
	var bar_index := posmod(int(floor(beat / 4.0)), roots.size())
	var third := 3 if StringName(qualities[bar_index]) == &"MINOR" else 4
	var offsets := [0, third, 7, 12]
	var arp_note := int(roots[bar_index]) + int(offsets[posmod(sixteenth_step + bar_index, offsets.size())]) + transpose
	var arp_time := sixteenth_phase * seconds_per_beat * 0.25
	var arp := (_triangle(arp_time * _midi_to_hz(arp_note)) * 0.8 + sin(arp_time * _midi_to_hz(arp_note) * TAU) * 0.2) * pow(1.0 - sixteenth_phase, 1.5) * 0.028 * float(contract.get(&"drive_density", 1.0))
	return lead + arp


static func _render_tension_layer(beat: float, seconds_per_beat: float, sample_index: int, contract: Dictionary) -> float:
	var roots: Array = contract.get(&"chord_roots", []) as Array
	var bar_index := posmod(int(floor(beat / 4.0)), roots.size())
	var transpose := int(contract.get(&"transpose", 0))
	var step := posmod(int(floor(beat * 4.0)), 16)
	var step_phase := fmod(beat * 4.0, 1.0)
	var offsets := [12, 19, 15, 22]
	var note := int(roots[bar_index]) + int(offsets[posmod(step + int(contract.get(&"rhythm_seed", 0)), offsets.size())]) + transpose
	var local_time := step_phase * seconds_per_beat * 0.25
	var pulse_wave := _pulse(local_time * _midi_to_hz(note), 0.34) * pow(1.0 - step_phase, 1.1) * 0.052
	var noise_tick := _chip_noise(sample_index + int(contract.get(&"rhythm_seed", 0)) * 13) * exp(-step_phase * 18.0) * 0.018
	return (pulse_wave + noise_tick) * float(contract.get(&"tension_bias", 0.8))


static func _render_results_layer(beat: float, seconds_per_beat: float, contract: Dictionary) -> float:
	var roots: Array = contract.get(&"chord_roots", []) as Array
	var qualities: Array = contract.get(&"chord_qualities", []) as Array
	var bar_index := posmod(int(floor(beat / 4.0)), roots.size())
	var bar_phase := fmod(beat / 4.0, 1.0)
	var transpose := int(contract.get(&"transpose", 0))
	var root := int(roots[bar_index]) + transpose
	var third := 3 if StringName(qualities[bar_index]) == &"MINOR" else 4
	var bar_time := bar_phase * seconds_per_beat * 4.0
	var envelope := minf(bar_phase * 12.0, 1.0) * pow(1.0 - bar_phase, 0.42)
	var pad := (sin(bar_time * _midi_to_hz(root) * TAU) * 0.48 + sin(bar_time * _midi_to_hz(root + third) * TAU) * 0.28 + sin(bar_time * _midi_to_hz(root + 7) * TAU) * 0.24) * envelope * 0.12
	var half_phase := fmod(beat * 0.5, 1.0)
	var resolve_note := root + (12 if bar_index == roots.size() - 1 else 7)
	var resolve := sin(half_phase * seconds_per_beat * 2.0 * _midi_to_hz(resolve_note) * TAU) * minf(half_phase * 10.0, 1.0) * pow(1.0 - half_phase, 1.2) * 0.045
	return pad + resolve


static func _midi_to_hz(note: int) -> float:
	return 440.0 * pow(2.0, (float(note) - 69.0) / 12.0)


static func _pulse(phase: float, duty: float) -> float:
	return 1.0 if fmod(phase, 1.0) < duty else -1.0


static func _triangle(phase: float) -> float:
	return 1.0 - 4.0 * absf(fmod(phase, 1.0) - 0.5)


static func _chip_noise(seed: int) -> float:
	var value := posmod(seed * 1103515245 + 12345, 2147483647)
	return float(value & 65535) / 32767.5 - 1.0


static func _district_for(activity: StringName, track_override: StringName) -> StringName:
	var track := track_override
	if track.is_empty() and RaceEventCatalog.has_event(activity):
		track = RaceEventCatalog.get_track_id(activity)
	if track == &"PINE":
		return &"PINE"
	if track == &"MESA_MX":
		return &"MESA_MX"
	return &"QUARRY"


static func _variation_for(activity: StringName) -> StringName:
	if RaceEventCatalog.is_challenge_event(activity):
		return &"CHALLENGE"
	if activity == &"MESA_MX":
		return &"FINALE"
	if RaceEventCatalog.is_weekend_event(activity):
		return &"WEEKEND"
	return &"STANDARD"


static func _arrangement_hash(contract: Dictionary) -> StringName:
	var canonical := "%s|%s|%.3f|%d|%d|%.3f|%.3f|%s|%s|%s|%s" % [
		String(contract.get(&"district", &"QUARRY")),
		String(contract.get(&"variation", &"STANDARD")),
		float(contract.get(&"bpm", 143.0)),
		int(contract.get(&"transpose", 0)),
		int(contract.get(&"rhythm_seed", 0)),
		float(contract.get(&"drive_density", 1.0)),
		float(contract.get(&"tension_bias", 0.8)),
		str(contract.get(&"bass", [])),
		str(contract.get(&"lead", [])),
		str(contract.get(&"chord_roots", [])),
		str(contract.get(&"chord_qualities", [])),
	]
	return StringName("%08x" % (canonical.hash() & 0x7fffffff))


func _set_music_state(state: StringName, force: bool = false) -> void:
	var normalized := state if MUSIC_STATE_MIXES.has(state) else STATE_RACING
	var changed := normalized != _music_state
	if not changed and not force:
		return
	_music_state = normalized
	_last_transition_seconds = float(STATE_TRANSITION_SECONDS.get(normalized, 0.55))
	if changed:
		_state_transition_count += 1
	_apply_stem_mix(false)


func _apply_stem_mix(immediate: bool) -> void:
	if not _audio_enabled or _music_banks.is_empty():
		return
	if _music_transition_tween != null and _music_transition_tween.is_running():
		return
	if _stem_tween != null:
		_stem_tween.kill()
		_stem_tween = null
	var target_mix := _target_mix_for_state(_music_state)
	if immediate:
		for stem: StringName in MUSIC_STEMS:
			var immediate_player := _music_banks[_active_music_bank].get(stem) as AudioStreamPlayer
			immediate_player.volume_db = float(target_mix.get(stem, MUSIC_SILENCE_DB))
		return
	_stem_tween = create_tween().set_parallel(true)
	var transition_seconds := float(STATE_TRANSITION_SECONDS.get(_music_state, 0.55))
	for stem: StringName in MUSIC_STEMS:
		var player := _music_banks[_active_music_bank].get(stem) as AudioStreamPlayer
		_stem_tween.tween_property(player, "volume_db", float(target_mix.get(stem, MUSIC_SILENCE_DB)), transition_seconds).set_trans(Tween.TRANS_SINE).set_ease(Tween.EASE_IN_OUT)


func _target_mix_for_state(state: StringName) -> Dictionary:
	var mix := get_music_state_mix(state)
	if state == STATE_RACING:
		mix[&"DRIVE"] = lerpf(-11.0, -4.0, _flow_mix)
	return mix


func _refresh_competition_state() -> void:
	if _session_phase in [&"RESULTS", &"FINISHING"]:
		_set_music_state(STATE_RESULTS)
	elif _session_phase in [&"STAGING", &"COUNTDOWN", &"WAITING"]:
		_set_music_state(STATE_STAGING)
	elif _session_phase == &"RACING":
		if _close_battle:
			_set_music_state(STATE_CLOSE_BATTLE)
		elif _is_final_lap:
			_set_music_state(STATE_FINAL_LAP)
		else:
			_set_music_state(STATE_RACING)


func _on_session_updated(snapshot: Dictionary) -> void:
	var activity := StringName(snapshot.get(&"event_id", _current_activity))
	var track_id := StringName(snapshot.get(&"track_id", _current_track))
	_select_arrangement(activity, track_id)
	_session_phase = StringName(snapshot.get(&"phase", &"WAITING"))
	var current_lap := maxi(int(snapshot.get(&"current_lap", 1)), 1)
	var total_laps := maxi(int(snapshot.get(&"total_laps", 1)), 1)
	var checkpoint := maxi(int(snapshot.get(&"current_checkpoint", 0)), 0)
	var checkpoint_count := maxi(int(snapshot.get(&"checkpoint_count", 0)), 0)
	_is_final_lap = total_laps > 1 and current_lap >= total_laps
	if total_laps == 1 and checkpoint_count > 0:
		_is_final_lap = float(checkpoint) / float(checkpoint_count) >= 0.72
	_refresh_competition_state()


func _on_field_updated(_position: int, total: int, gap_ahead: float, gap_behind: float) -> void:
	if total <= 1 or _session_phase != &"RACING":
		_close_battle = false
		_close_enter_samples = 0
		_close_exit_samples = 0
		_refresh_competition_state()
		return
	var close_sample := (gap_ahead >= 0.0 and gap_ahead <= CLOSE_BATTLE_GAP_M) or (gap_behind >= 0.0 and gap_behind <= CLOSE_BATTLE_GAP_M)
	if close_sample:
		_close_enter_samples += 1
		_close_exit_samples = 0
		if _close_enter_samples >= CLOSE_BATTLE_ENTER_SAMPLES:
			_close_battle = true
	else:
		_close_enter_samples = 0
		_close_exit_samples += 1
		if _close_exit_samples >= CLOSE_BATTLE_EXIT_SAMPLES:
			_close_battle = false
	_refresh_competition_state()


func _on_lap_completed(lap: int, total_laps: int, _lap_usec: int, _best_lap_usec: int) -> void:
	if total_laps > 1 and lap >= total_laps - 1:
		_is_final_lap = true
	_refresh_competition_state()


func _on_source_results_ready(_result: Dictionary) -> void:
	_session_phase = &"RESULTS"
	_set_music_state(STATE_RESULTS)


func _play(
	cue: StringName,
	pitch: float = 1.0,
	volume_db: float = 0.0,
	bus: StringName = SFX_BUS_NAME
) -> void:
	if _voices.is_empty() or not _cues.has(cue):
		return
	var voice := _voices[_voice_index]
	# Voices stay pooled, but every playback claims its semantic mixer route so
	# a prior UI cue cannot leak into gameplay effects (or vice versa).
	voice.bus = bus
	if not _audio_enabled:
		return
	_voice_index = (_voice_index + 1) % _voices.size()
	voice.stream = _cues[cue]
	voice.pitch_scale = pitch
	voice.volume_db = volume_db
	voice.play()


func _request_audio_caption(source: StringName, text: String, priority: int) -> void:
	if text.is_empty():
		return
	EventBus.audio_caption_requested.emit(
		source,
		text,
		clampi(priority, CAPTION_PRIORITY_ALL, CAPTION_PRIORITY_IMPORTANT)
	)


static func _caption_context(value: Variant) -> String:
	var caption := str(value).strip_edges().replace("_", " ").replace("\n", " ").to_upper()
	while caption.contains("  "):
		caption = caption.replace("  ", " ")
	return caption.left(88)


func _on_interface_feedback_requested(kind: StringName, context: StringName) -> void:
	var normalized_kind := StringName(String(kind).to_upper())
	if not INTERFACE_FEEDBACK_CONTRACT.has(normalized_kind):
		return
	var now := Time.get_ticks_usec()
	if (
		normalized_kind == _last_interface_feedback_kind
		and now - _last_interface_feedback_usec < INTERFACE_FEEDBACK_COOLDOWN_USEC
	):
		_interface_feedback_suppressed_count += 1
		return
	_last_interface_feedback_usec = now
	_last_interface_feedback_kind = normalized_kind
	_last_interface_feedback_context = context
	_interface_feedback_count += 1
	var spec := INTERFACE_FEEDBACK_CONTRACT[normalized_kind] as Dictionary
	_play(
		StringName(spec.get(&"cue", &"")),
		float(spec.get(&"pitch", 1.0)),
		float(spec.get(&"volume_db", 0.0)),
		INTERFACE_BUS_NAME
	)
	# Routine navigation already has an exact visible selection/receipt. Repeating
	# it in the caption layer adds no audio-only meaning and can cover the control
	# being edited. Denials carry information that may otherwise be audio-only.
	if normalized_kind == &"DENIED":
		_request_audio_caption(
			&"INTERFACE",
			"ACTION UNAVAILABLE  //  %s" % _caption_context(context),
			CAPTION_PRIORITY_IMPORTANT
		)


func _on_rider_voice_preview_requested(voice_id: StringName) -> void:
	_play_rider_voice(&"PREVIEW", voice_id, true)


func _play_rider_voice(
	context: StringName,
	requested_voice: StringName = &"",
	force: bool = false
) -> void:
	var voice_id := requested_voice
	if not RIDER_VOICE_PROFILES.has(voice_id):
		voice_id = StringName(Profile.get_rider_cosmetics().get(&"voice", &"FOCUSED"))
	if not RIDER_VOICE_PROFILES.has(voice_id):
		voice_id = &"FOCUSED"
	var now := Time.get_ticks_usec()
	if not force and now - _last_rider_voice_usec < RIDER_VOICE_FEEDBACK_COOLDOWN_USEC:
		_rider_voice_feedback_suppressed_count += 1
		return
	var spec := RIDER_VOICE_PROFILES[voice_id] as Dictionary
	_last_rider_voice_usec = now
	_last_rider_voice_id = voice_id
	_last_rider_voice_context = context
	_last_rider_voice_pitch = float(spec.get(&"pitch", 1.0))
	_rider_voice_feedback_count += 1
	_play(
		&"rider_exertion",
		_last_rider_voice_pitch,
		float(spec.get(&"volume_db", -4.0)),
		COMMENTARY_BUS_NAME
	)
	_request_audio_caption(
		&"RIDER",
		"%s  //  %s VOICE" % [_caption_context(context), String(voice_id).replace("_", " ")],
		(
			CAPTION_PRIORITY_IMPORTANT
			if context in [&"HEAVY_LANDING", &"FINISH"]
			else CAPTION_PRIORITY_ALL
		)
	)


func _play_commentary_feedback(kind: StringName, context: String) -> void:
	if not COMMENTARY_FEEDBACK_CONTRACT.has(kind):
		return
	var now := Time.get_ticks_usec()
	if now - _last_commentary_feedback_usec < COMMENTARY_FEEDBACK_COOLDOWN_USEC:
		_commentary_feedback_suppressed_count += 1
		return
	_last_commentary_feedback_usec = now
	_last_commentary_feedback_kind = kind
	_last_commentary_feedback_context = context
	_commentary_feedback_count += 1
	var spec := COMMENTARY_FEEDBACK_CONTRACT[kind] as Dictionary
	_play(
		StringName(spec.get(&"cue", &"")),
		float(spec.get(&"pitch", 1.0)),
		float(spec.get(&"volume_db", 0.0)),
		COMMENTARY_BUS_NAME
	)
	_request_audio_caption(&"COMMENTARY", _caption_context(context), CAPTION_PRIORITY_IMPORTANT)


func _play_crowd_feedback(kind: StringName, context: String) -> void:
	if not CROWD_FEEDBACK_CONTRACT.has(kind):
		return
	var now := Time.get_ticks_usec()
	if now - _last_crowd_feedback_usec < CROWD_FEEDBACK_COOLDOWN_USEC:
		_crowd_feedback_suppressed_count += 1
		return
	_last_crowd_feedback_usec = now
	_last_crowd_feedback_kind = kind
	_last_crowd_feedback_context = context
	_crowd_feedback_count += 1
	var spec := CROWD_FEEDBACK_CONTRACT[kind] as Dictionary
	_play(
		StringName(spec.get(&"cue", &"")),
		1.0,
		float(spec.get(&"volume_db", 0.0)),
		CROWD_BUS_NAME
	)


func _on_race_moment(label: String, points: int, positive: bool) -> void:
	var commentary_kind := _commentary_kind_for_race_moment(label, points, positive)
	if not commentary_kind.is_empty():
		_play_commentary_feedback(commentary_kind, label)
	var crowd_kind := _crowd_kind_for_race_moment(label, points, positive)
	if not crowd_kind.is_empty():
		_play_crowd_feedback(crowd_kind, label)


func _on_integrity_updated(snapshot: Dictionary) -> void:
	var warning := StringName(str(snapshot.get(&"warning", &"")).to_upper())
	if warning in [&"", &"NONE", &"CLEAR"]:
		warning = &""
	if warning == _last_integrity_audio_warning:
		return
	if warning.is_empty():
		var previous_warning := _last_integrity_audio_warning
		_last_integrity_audio_warning = &""
		if not previous_warning.is_empty():
			_integrity_audio_transition_count += 1
			_play_commentary_feedback(&"POSITIVE", "COURSE CLEAR")
		return
	var warning_text := ""
	match warning:
		&"WRONG_WAY": warning_text = "WRONG WAY  //  TURN AROUND"
		&"OFF_COURSE": warning_text = "OFF COURSE  //  RETURN TO THE RIBBON"
		&"CUT", &"CUT_DETECTED": warning_text = "COURSE CUT  //  PENALTY APPLIED"
		&"STUCK": warning_text = "BIKE STUCK  //  RESET AVAILABLE"
		&"MANUAL_RESET": warning_text = "RESET  //  PENALTY APPLIED"
		_: return
	_last_integrity_audio_warning = warning
	_integrity_audio_transition_count += 1
	_play_commentary_feedback(&"WARNING", warning_text)


static func _commentary_kind_for_race_moment(
	label: String,
	points: int,
	positive: bool
) -> StringName:
	var normalized := label.to_upper()
	if (
		normalized.contains("POSITION LOST")
		or normalized.contains("RIVAL FLOW")
		or normalized.contains("ELIMINATED")
		or normalized.contains("PENALTY")
		or normalized.contains("WRONG WAY")
		or normalized.contains("RECOVERY")
	):
		return &"WARNING"
	if (
		normalized.contains("HOLESHOT")
		or normalized.contains("OVERTAKE")
		or normalized.contains("DRAFT SLINGSHOT")
		or normalized.contains("BAR-TO-BAR")
		or normalized.contains("AIRTIME")
	):
		return &"MILESTONE"
	if points > 0 or positive:
		return &"POSITIVE"
	return &""


static func _crowd_kind_for_race_moment(
	label: String,
	points: int,
	positive: bool
) -> StringName:
	var normalized := label.to_upper()
	if normalized.contains("HOLESHOT"):
		return &"ROAR"
	if (
		normalized.contains("POSITION LOST")
		or normalized.contains("ELIMINATED")
		or normalized.contains("CRASH")
		or normalized.contains("RECOVERY")
	):
		return &"GASP"
	if (
		normalized.contains("OVERTAKE")
		or normalized.contains("DRAFT SLINGSHOT")
		or normalized.contains("BAR-TO-BAR")
		or normalized.contains("AIRTIME")
		or points > 0
		or positive
	):
		return &"CHEER"
	return &""


func _on_activity_prepared(activity: StringName) -> void:
	_contract_cued = false
	_flow_mix = 0.0
	_close_battle = false
	_close_enter_samples = 0
	_close_exit_samples = 0
	_is_final_lap = false
	_session_phase = &"STAGING"
	_set_music_state(STATE_STAGING, true)
	_select_arrangement(activity)
	var runtime_class := Profile.selected_bike_class
	if RaceEventCatalog.is_challenge_event(activity):
		var challenge_session := RaceEventCatalog.get_session_config(activity)
		if challenge_session != null:
			runtime_class = challenge_session.bike_class
	configure_player_class(runtime_class)


func _on_countdown_changed(value: int) -> void:
	_session_phase = &"COUNTDOWN"
	_set_music_state(STATE_RACING if value == 0 else STATE_STAGING)
	_play(&"go" if value == 0 else &"count", 1.0 + float(3 - value) * 0.04)
	_request_audio_caption(
		&"RACE CONTROL",
		"GO" if value == 0 else str(maxi(value, 0)),
		CAPTION_PRIORITY_IMPORTANT
	)


func _on_checkpoint_passed(index: int, total: int, _split_usec: int) -> void:
	if total > 0 and float(index + 1) / float(total) >= 0.72:
		_is_final_lap = true
		_refresh_competition_state()
	_play(&"gate")
	_request_audio_caption(
		&"RACE CONTROL",
		"GATE %02d / %02d" % [index + 1, maxi(total, 0)],
		CAPTION_PRIORITY_ALL
	)


func _on_race_reset() -> void:
	_last_integrity_audio_warning = &""
	_session_phase = &"STAGING"
	_close_battle = false
	_is_final_lap = false
	_set_music_state(STATE_STAGING)


func _on_race_started() -> void:
	_session_phase = &"RACING"
	_set_music_state(STATE_RACING)


func _on_race_finished(_time_usec: int, medal: StringName, is_new_best: bool) -> void:
	_session_phase = &"FINISHING"
	_set_music_state(STATE_RESULTS)
	var finish_context := "NEW BEST" if is_new_best else "FINISH %s" % String(medal)
	_play_commentary_feedback(&"MILESTONE", finish_context)
	_play_crowd_feedback(&"ROAR", finish_context)
	_play_rider_voice(&"FINISH")


func _on_race_results_ready(_result: Dictionary) -> void:
	_session_phase = &"RESULTS"
	_set_music_state(STATE_RESULTS)


func _on_activity_completed(summary: Dictionary) -> void:
	_session_phase = &"RESULTS"
	_set_music_state(STATE_RESULTS)
	# The physical activity still ends when persistence is unavailable, but the
	# celebratory finish cue belongs only to a durable or already-settled result.
	if bool(summary.get(&"accepted", false)) or bool(summary.get(&"duplicate", false)):
		var activity_context := "ACTIVITY COMPLETE"
		_play_commentary_feedback(&"MILESTONE", activity_context)
		_play_crowd_feedback(&"ROAR", activity_context)


func _on_activity_started(activity: StringName) -> void:
	_contract_cued = false
	_select_arrangement(activity)
	_session_phase = &"RACING"
	_set_music_state(STATE_RACING)
	if _audio_enabled and not _music_banks.is_empty():
		_start_bank(_active_music_bank)


func _on_flow_gained(amount: float) -> void:
	_play(&"flow", lerpf(0.92, 1.12, clampf(amount / 45.0, 0.0, 1.0)), -1.5)


func _on_boost_activated(_flow_remaining: float) -> void:
	_play(&"boost", 1.0, 1.5)
	_play_rider_voice(&"BOOST")


func _on_bike_racecraft_event(kind: StringName, payload: Dictionary) -> void:
	if kind == &"FLOW_DENIED":
		_on_flow_denied(payload)
		return
	if kind in [&"LANDING", &"SLIDE_EXIT"]:
		return
	var now := Time.get_ticks_usec()
	var high_priority := kind in [&"DRAFT_SLINGSHOT", &"BRACE_SAVE", &"COMPOSE_SAVE", &"SKILL_LINE"]
	if not high_priority and now - _last_racecraft_cue_usec < 180_000:
		return
	_last_racecraft_cue_usec = now
	var pitch := 1.0
	match kind:
		&"DAB", &"FLOW_BRACE": pitch = 0.78
		&"PUMP", &"RUT_RAIL": pitch = 0.94
		&"CLUTCH_POP", &"CONTROLLED_SLIDE": pitch = 1.08
		&"WHEELIE": pitch = 1.14
		&"STOPPIE": pitch = 1.24
		&"FLOW_RAIL", &"DRAFT_SLINGSHOT": pitch = 1.18
		&"FLOW_COMPOSE", &"COMPOSE_SAVE": pitch = 1.28
		&"SKILL_LINE": pitch = 1.36 if StringName(payload.get(&"outcome", &"")) == &"MASTERED" else 1.12
	_play(&"racecraft", pitch, 0.5 if high_priority else -1.5)


func _on_flow_denied(payload: Dictionary) -> void:
	var now := Time.get_ticks_usec()
	if now - _last_flow_denied_cue_usec < FLOW_DENIED_CUE_COOLDOWN_USEC:
		_flow_denied_suppressed_count += 1
		return
	_last_flow_denied_cue_usec = now
	_flow_denied_cue_count += 1
	_last_flow_denied_payload = payload.duplicate(true)
	var required := maxf(float(payload.get(&"required", 0.0)), 0.0)
	var available := maxf(float(payload.get(&"available", 0.0)), 0.0)
	var shortage_ratio := clampf((required - available) / maxf(required, 1.0), 0.0, 1.0)
	_play(&"flow_denied", lerpf(1.04, 0.90, shortage_ratio), FLOW_DENIED_CUE_VOLUME_DB)
	_request_audio_caption(
		&"BIKE",
		"FLOW NOT READY  //  %s NEEDS %.0f" % [_caption_context(payload.get(&"technique", &"SURGE")), required],
		CAPTION_PRIORITY_IMPORTANT
	)


func _on_landing_projection_event(kind: StringName, snapshot: Dictionary) -> void:
	if not LANDING_PREDICTION_FEEDBACK_CONTRACT.has(kind):
		return
	_landing_prediction_feedback_count += 1
	_last_landing_prediction_kind = kind
	_last_landing_prediction_snapshot = snapshot.duplicate(true)
	var spec := LANDING_PREDICTION_FEEDBACK_CONTRACT[kind] as Dictionary
	_play(
		StringName(spec.get(&"cue", &"landing_danger")),
		float(spec.get(&"pitch", 1.0)),
		float(spec.get(&"volume_db", -3.0))
	)
	_request_audio_caption(
		&"LANDING",
		_caption_context(str(snapshot.get(&"text", snapshot.get(&"instruction", kind)))),
		CAPTION_PRIORITY_IMPORTANT
	)


func _on_bike_landed(intensity: float) -> void:
	var weight := clampf(intensity, 0.0, 1.0)
	_play(&"landing", lerpf(1.12, 0.72, weight), lerpf(-7.0, 1.5, weight))
	if weight >= 0.68:
		_play_rider_voice(&"HEAVY_LANDING")


func _on_bike_trick_landed(
	airtime: float,
	_rotation_amount: float,
	landing_intensity: float,
	clean: bool
) -> void:
	if airtime < 0.35:
		return
	# Freestyle waits for the authoritative classification receipt so the cue can
	# distinguish an ambitious clean trick from a late return. Other activities
	# retain the immediate physical landing response.
	if _current_activity == &"FREESTYLE":
		return
	var context := "CLEAN TRICK" if clean else "TRICK RECOVERY"
	if clean and landing_intensity <= 0.65:
		_play_commentary_feedback(&"POSITIVE", context)
		_play_crowd_feedback(&"CHEER", context)
		_play_rider_voice(&"CLEAN_TRICK")
	else:
		_play_commentary_feedback(&"WARNING", context)
		_play_crowd_feedback(&"GASP", context)


func _on_freestyle_trick_scored(result: Dictionary) -> void:
	if result.is_empty():
		return
	_freestyle_feedback_count += 1
	_last_freestyle_feedback = result.duplicate(true)
	var clean := bool(result.get(&"clean", false))
	var points := maxi(int(result.get(&"awarded_points", 0)), 0)
	var family_count := (result.get(&"families", []) as Array).size()
	var pitch := clampf(0.82 + float(family_count) * 0.12 + float(points) / 9000.0, 0.78, 1.42)
	var context := "%s // %s" % [
		str(result.get(&"trick_name", "TRICK")),
		str(result.get(&"landing_label", "ROUGH")),
	]
	_play(&"racecraft", pitch if clean else 0.72, 0.8 if clean else -2.0)
	if clean:
		var commentary_kind: StringName = &"MILESTONE" if points >= 2200 else &"POSITIVE"
		var crowd_kind: StringName = &"ROAR" if points >= 2200 else &"CHEER"
		_play_commentary_feedback(commentary_kind, context)
		_play_crowd_feedback(crowd_kind, context)
	else:
		_play_commentary_feedback(&"WARNING", context)
		_play_crowd_feedback(&"GASP", context)


func _on_bike_recovery_requested(reason: StringName) -> void:
	var context := "CRASH RECOVERY // %s" % String(reason).replace("_", " ")
	_play_commentary_feedback(&"WARNING", context)
	_play_crowd_feedback(&"GASP", context)


func _on_line_updated(_label: String, chain: int, _multiplier: float, _score: int, _time_left: float) -> void:
	_flow_mix = clampf(float(chain) / 6.0, 0.0, 1.0)
	if _music_state == STATE_RACING:
		_set_music_state(STATE_RACING, true)
	if chain >= 3:
		_play(&"flow", 0.9 + float(mini(chain, 8)) * 0.045, -5.0)


func _on_route_discovered(title: String) -> void:
	_play(&"route", 1.0, 0.5)
	_request_audio_caption(&"ROUTE", _caption_context(title), CAPTION_PRIORITY_ALL)


func _on_contract_updated(
	title: String,
	_current: int,
	_target: int,
	completed: bool,
	_cash_reward: int,
	_reputation_reward: int
) -> void:
	if completed and not _contract_cued:
		_contract_cued = true
		var sponsor_id := _sponsor_id_from_contract_title(title)
		var spec := SPONSOR_FEEDBACK_CONTRACT.get(
			sponsor_id, SPONSOR_FEEDBACK_CONTRACT[&"GENERIC"]
		) as Dictionary
		var cue := StringName(spec.get(&"cue", &"contract"))
		_sponsor_feedback_count += 1
		_last_sponsor_feedback_id = sponsor_id
		_last_sponsor_feedback_cue = cue
		_play(cue, 1.0, float(spec.get(&"volume_db", 1.0)), COMMENTARY_BUS_NAME)
		_play_crowd_feedback(&"CHEER", title)


static func _sponsor_id_from_contract_title(title: String) -> StringName:
	var normalized := title.to_upper()
	if normalized.contains("DUSTLINE WORKS"):
		return &"DUSTLINE"
	if normalized.contains("WILDBRUSH OUTPOST"):
		return &"WILDBRUSH"
	if normalized.contains("SUNDOWN STATIC"):
		return &"SUNDOWN"
	return &"GENERIC"


static func ensure_audio_buses() -> Dictionary:
	## Establish the complete runtime mixer before settings are applied. Keeping
	## Engine/contact and semantic UI layers stay off SFX so every player-facing
	## category controls only the sound sources named by its label.
	var sfx_index := _ensure_named_bus(SFX_BUS_NAME)
	var engine_index := _ensure_named_bus(ENGINE_BUS_NAME)
	var commentary_index := _ensure_named_bus(COMMENTARY_BUS_NAME)
	var crowd_index := _ensure_named_bus(CROWD_BUS_NAME)
	var interface_index := _ensure_named_bus(INTERFACE_BUS_NAME)
	var music_was_missing := AudioServer.get_bus_index(MUSIC_BUS_NAME) < 0
	var music_index := _ensure_named_bus(MUSIC_BUS_NAME)
	if music_was_missing and music_index >= 0:
		var low_pass := AudioEffectLowPassFilter.new()
		low_pass.cutoff_hz = 6200.0
		low_pass.resonance = 0.18
		AudioServer.add_bus_effect(music_index, low_pass)
	# Sidechain compression preserves settings and releases naturally when speech
	# stops. Installing by resource name keeps scene reloads strictly idempotent.
	var has_ducker := false
	for effect_index: int in AudioServer.get_bus_effect_count(music_index):
		if AudioServer.get_bus_effect(music_index, effect_index).resource_name == "CommentaryClarity":
			has_ducker = true
	if not has_ducker:
		var ducker := AudioEffectCompressor.new()
		ducker.resource_name = "CommentaryClarity"
		ducker.sidechain = COMMENTARY_BUS_NAME
		ducker.threshold = -26.0
		ducker.ratio = 2.5
		ducker.attack_us = 15000.0
		ducker.release_ms = 300.0
		ducker.gain = 0.0
		AudioServer.add_bus_effect(music_index, ducker)
	return {
		&"music": music_index,
		&"feedback": sfx_index,
		&"engine": engine_index,
		&"commentary": commentary_index,
		&"crowd": crowd_index,
		&"interface": interface_index,
	}


static func _ensure_named_bus(bus_name: StringName) -> int:
	var bus_index := AudioServer.get_bus_index(bus_name)
	if bus_index >= 0:
		return bus_index
	AudioServer.add_bus()
	bus_index = AudioServer.bus_count - 1
	AudioServer.set_bus_name(bus_index, bus_name)
	return bus_index
