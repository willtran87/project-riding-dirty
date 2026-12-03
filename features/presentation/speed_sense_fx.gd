extends CanvasLayer
class_name SpeedSenseFx
## Lightweight GL-Compatibility screen-space speed streaks, Context Flow edge aura,
## and cinema framing rendered beneath HUD/UI layers with full accessibility gating.

const SHADER_CODE := """
shader_type canvas_item;

uniform float speed_intensity : hint_range(0.0, 1.0) = 0.0;
uniform float surge_intensity : hint_range(0.0, 1.0) = 0.0;
uniform float impact_pulse : hint_range(0.0, 1.0) = 0.0;
uniform float vignette_strength : hint_range(0.0, 0.5) = 0.13;
uniform float phase = 0.0;
uniform vec4 accent_color : source_color = vec4(0.34, 0.84, 1.0, 1.0);

float hash11(float p) {
	p = fract(p * 0.1031);
	p *= p + 33.33;
	p *= p + p;
	return fract(p);
}

void fragment() {
	vec2 centered = (UV - vec2(0.5)) * vec2(1.777, 1.0);
	float dist = length(centered);
	float edge_mask = smoothstep(0.56, 1.04, dist);

	// Subtle cinema edge framing that never touches center course readability.
	float vig = smoothstep(0.52, 1.08, dist) * vignette_strength;
	vec3 col = vec3(0.02, 0.025, 0.035) * vig;
	float alpha = vig;

	float streak_drive = clamp(speed_intensity * 0.72 + surge_intensity * 0.95, 0.0, 1.25);
	if (streak_drive > 0.01 && dist > 0.50) {
		float angle = atan(centered.y, centered.x);
		float sector = floor((angle + 3.14159265) * 26.0);
		float sector_frac = fract((angle + 3.14159265) * 26.0) - 0.5;
		float seed = hash11(sector + floor(phase * 14.0));
		float active = step(0.62 - streak_drive * 0.24, seed);
		float width = smoothstep(0.22, 0.0, abs(sector_frac));
		float radial_sweep = fract(dist * 1.8 - phase * 3.4 + seed * 3.7);
		float radial_env = smoothstep(0.0, 0.25, radial_sweep) * smoothstep(0.95, 0.35, radial_sweep);
		float streak = active * width * radial_env * edge_mask * streak_drive;
		vec3 streak_col = mix(vec3(1.0, 0.96, 0.88), accent_color.rgb, clamp(surge_intensity * 0.85 + 0.15, 0.0, 1.0));
		col += streak_col * streak * 0.52;
		alpha = max(alpha, streak * 0.44);
	}

	float aura = (surge_intensity * 0.30 + impact_pulse * 0.34) * smoothstep(0.60, 1.06, dist);
	if (aura > 0.004) {
		col += accent_color.rgb * aura;
		alpha = max(alpha, aura * 0.68);
	}

	COLOR = vec4(col, clamp(alpha, 0.0, 0.62));
}
"""

var _bike: DirtBikeController
var _camera: ChaseCamera
var _race_services: RaceServices
var _garage: GarageUi
var _rect: ColorRect
var _material: ShaderMaterial
var _phase: float = 0.0
var _speed_intensity: float = 0.0
var _surge_intensity: float = 0.0
var _impact_pulse: float = 0.0
var _accent_color: Color = Color("56d6ff")
var _active_riding: bool = false


func _ready() -> void:
	# Render above the 3D SubViewport/Window (layer 0) and strictly below RaceHud (layer 1).
	layer = 0
	if (
		&"--smoke-test" in OS.get_cmdline_user_args()
		or OS.has_feature("headless")
		or DisplayServer.get_name().to_lower() == "headless"
	):
		set_process(false)
		return
	var shader := Shader.new()
	shader.code = SHADER_CODE
	_material = ShaderMaterial.new()
	_material.shader = shader
	_rect = ColorRect.new()
	_rect.name = "SpeedSenseOverlay"
	_rect.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_rect.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_rect.material = _material
	_rect.visible = false
	add_child(_rect)


func initialize(
	bike: DirtBikeController,
	camera: ChaseCamera,
	race_services: RaceServices,
	garage: GarageUi
) -> void:
	_bike = bike
	_camera = camera
	_race_services = race_services
	_garage = garage
	if _bike != null:
		if not _bike.racecraft_event.is_connected(_on_racecraft_event):
			_bike.racecraft_event.connect(_on_racecraft_event)
		if not _bike.landed.is_connected(_on_bike_landed):
			_bike.landed.connect(_on_bike_landed)


func set_riding_active(active: bool) -> void:
	_active_riding = active
	if not active and _rect != null:
		_rect.visible = false
		_speed_intensity = 0.0
		_surge_intensity = 0.0
		_impact_pulse = 0.0


func _on_bike_landed(intensity: float) -> void:
	if intensity >= 0.28:
		_impact_pulse = maxf(_impact_pulse, clampf(intensity * 0.72, 0.0, 0.75))


func _on_racecraft_event(kind: StringName, _payload: Dictionary) -> void:
	match kind:
		&"FLOW_SURGE":
			_accent_color = Color("56d6ff")
			_surge_intensity = 1.0
		&"FLOW_RAIL":
			_accent_color = Color("3be3a8")
			_surge_intensity = maxf(_surge_intensity, 0.72)
		&"FLOW_COMPOSE":
			_accent_color = Color("ffb52d")
			_surge_intensity = maxf(_surge_intensity, 0.62)
		&"FLOW_BRACE":
			_accent_color = Color("6ca8ff")
			_surge_intensity = maxf(_surge_intensity, 0.65)
		&"SLIDE_EXIT", &"CLUTCH_POP", &"PUMP", &"PERFECT_DOWNSLOPE", &"WHIP":
			_accent_color = Color("ffb52d")
			_surge_intensity = maxf(_surge_intensity, 0.56)


func _process(delta: float) -> void:
	if _rect == null or _bike == null:
		return
	var suppressed := (
		not _active_riding
		or get_tree().paused
		or (_garage != null and _garage.is_open())
		or (_camera != null and _camera.is_reduced_motion_enabled())
		or _reduced_flashes_enabled()
	)
	if suppressed:
		_rect.visible = false
		return
	_rect.visible = true
	var safe_delta := clampf(delta, 0.0, 0.05)
	var top_speed := maxf(_bike.maximum_speed_mps, 24.0)
	var speed_ratio := clampf(_bike.get_speed_mps() / top_speed, 0.0, 1.25)
	var draft := clampf(float(_bike.get_racecraft_snapshot().get(&"draft_strength", 0.0)), 0.0, 1.0)
	var target_speed_fx := clampf(smoothstep(0.70, 1.06, speed_ratio) + draft * 0.32, 0.0, 1.0)
	if _bike.is_boosting():
		_accent_color = Color("56d6ff")
		_surge_intensity = maxf(_surge_intensity, 0.92)
	_speed_intensity = lerpf(_speed_intensity, target_speed_fx, 1.0 - exp(-8.5 * safe_delta))
	_surge_intensity = move_toward(_surge_intensity, 0.0, safe_delta * 1.45)
	_impact_pulse = move_toward(_impact_pulse, 0.0, safe_delta * 2.8)
	_phase = fposmod(_phase + safe_delta * (0.8 + speed_ratio * 1.6), 64.0)
	_material.set_shader_parameter(&"speed_intensity", _speed_intensity)
	_material.set_shader_parameter(&"surge_intensity", _surge_intensity)
	_material.set_shader_parameter(&"impact_pulse", _impact_pulse)
	_material.set_shader_parameter(&"phase", _phase)
	_material.set_shader_parameter(&"accent_color", _accent_color)


func _reduced_flashes_enabled() -> bool:
	if _race_services == null or _race_services.settings == null:
		return false
	return bool(_race_services.settings.get_value(&"interface", &"reduced_flashes", false))
