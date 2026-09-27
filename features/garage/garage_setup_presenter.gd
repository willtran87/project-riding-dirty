extends RefCounted
## Pure setup descriptions and runtime comparisons; no profile or UI ownership.

static func setup_data(setup: StringName) -> Dictionary:
	match setup:
		&"TRAIL":
			return {&"name": "TRAIL KIT", &"tagline": "STEADY, SURE-FOOTED, HARD TO RATTLE", &"description": "Forgiving grip trades straight-line speed for calmer line control.", &"power": 5.0, &"grip": 9.0, &"suspension": 7.0, &"speed": 5.0}
		&"ATTACK":
			return {&"name": "ATTACK KIT", &"tagline": "POWER FIRST. CONSEQUENCES LATER.", &"description": "Hard drive and top speed trade lateral grip for expert pace.", &"power": 9.0, &"grip": 5.0, &"suspension": 7.0, &"speed": 10.0}
		_:
			return {&"name": "BALANCED", &"tagline": "THE BASELINE THAT NEVER MAKES EXCUSES", &"description": "Predictable power and grip make every Quarry line readable.", &"power": 7.0, &"grip": 7.0, &"suspension": 7.0, &"speed": 7.0}


static func runtime_delta_percent(selected: Dictionary, baseline: Dictionary, key: StringName) -> int:
	var reference := float(baseline.get(key, 0.0))
	if is_zero_approx(reference):
		return 0
	return roundi((float(selected.get(key, reference)) / reference - 1.0) * 100.0)


static func format_setup_comparison(setup: StringName, deltas: Dictionary) -> String:
	if setup == &"BALANCED":
		return "REFERENCE KIT  //  NEUTRAL DRIVE, GRIP, AND SPEED"
	var metrics := [
		["DRIVE", int(deltas.get(&"drive_percent", 0))],
		["GRIP", int(deltas.get(&"grip_percent", 0))],
		["SPEED", int(deltas.get(&"speed_percent", 0))],
	]
	var tokens := PackedStringArray(["VS BALANCED"])
	for metric: Array in metrics:
		var amount := int(metric[1])
		tokens.append("%s %s%d%%" % [str(metric[0]), "+" if amount > 0 else "", amount])
	return "  //  ".join(tokens)


static func format_setup_decision(
	equipped_setup: StringName,
	selected_setup: StringName,
	recommended_setup: StringName,
	recommended_tune: StringName,
	active_tune: StringName
) -> String:
	if equipped_setup == selected_setup and equipped_setup == recommended_setup and active_tune == recommended_tune:
		return "EQUIPPED + EVENT PLAN  //  %s KIT + %s TUNE" % [
			String(equipped_setup).replace("_", " "),
			String(active_tune).replace("_", " "),
		]
	return "EQUIPPED %s  //  VIEWING %s  //  EVENT %s + %s" % [
		String(equipped_setup).replace("_", " "),
		String(selected_setup).replace("_", " "),
		String(recommended_setup).replace("_", " "),
		String(recommended_tune).replace("_", " "),
	]


static func runtime_deltas(candidate: Dictionary, reference: Dictionary) -> Dictionary:
	return {
		&"drive_percent": runtime_delta_percent(candidate, reference, &"engine_force"),
		&"grip_percent": runtime_delta_percent(candidate, reference, &"lateral_grip"),
		&"suspension_percent": runtime_delta_percent(candidate, reference, &"spring_stiffness"),
		&"speed_percent": runtime_delta_percent(candidate, reference, &"maximum_speed_mps"),
		&"preload_percent": runtime_delta_percent(candidate, reference, &"preload_impulse"),
		&"braking_percent": runtime_delta_percent(candidate, reference, &"brake_force"),
	}


static func setup_decision_metrics(equipped: Dictionary, selected: Dictionary, recommended: Dictionary) -> Dictionary:
	return {
		&"POWER": metric_row(equipped, selected, recommended, &"engine_force", 850.0, 1750.0),
		&"GRIP": metric_row(equipped, selected, recommended, &"lateral_grip", 450.0, 850.0),
		&"SUSPENSION": metric_row(equipped, selected, recommended, &"spring_stiffness", 16_000.0, 24_000.0),
		&"TOP SPEED": metric_row(equipped, selected, recommended, &"maximum_speed_mps", 23.0, 43.0),
	}


static func metric_row(
	equipped: Dictionary, selected: Dictionary, recommended: Dictionary,
	key: StringName, minimum: float, maximum: float
) -> Dictionary:
	return {
		&"equipped": clampf(inverse_lerp(minimum, maximum, float(equipped.get(key, minimum))) * 10.0, 0.0, 10.0),
		&"selected": clampf(inverse_lerp(minimum, maximum, float(selected.get(key, minimum))) * 10.0, 0.0, 10.0),
		&"recommended": clampf(inverse_lerp(minimum, maximum, float(recommended.get(key, minimum))) * 10.0, 0.0, 10.0),
	}
