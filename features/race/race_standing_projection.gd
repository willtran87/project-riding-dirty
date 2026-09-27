extends RefCounted
## Classification is the shared display authority. Pace estimates remain available to
## simulation/AI, but must not contradict official ordering on the HUD.
static func player_position(classification: Array, fallback: int) -> int:
	for index: int in classification.size():
		var racer: Dictionary = classification[index]
		if bool(racer.get(&"is_player", false)) or StringName(racer.get(&"rider_id", &"")) == &"PLAYER":
			return int(racer.get(&"position", index + 1))
	return fallback
