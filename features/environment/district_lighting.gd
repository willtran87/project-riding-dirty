extends RefCounted
## Shared outdoor exposure balance for builders and weather transitions.
static func values(track: StringName) -> Vector3:
	match track:
		&"PINE": return Vector3(0.44, 1.02, 0.18)
		&"MESA_MX": return Vector3(0.38, 1.30, 0.16)
		_: return Vector3(0.46, 1.28, 0.22)

static func apply(environment: Environment, sun: DirectionalLight3D, fill: DirectionalLight3D, track: StringName) -> void:
	var balance := values(track)
	environment.ambient_light_energy = balance.x
	sun.light_energy = balance.y
	sun.light_specular = 0.5
	fill.light_energy = balance.z
	fill.light_specular = 0.0
	fill.shadow_enabled = false
