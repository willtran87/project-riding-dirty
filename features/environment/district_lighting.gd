extends RefCounted
## Shared outdoor exposure, filmic grading, HDR glow, and panoramic horizon vistas.


static func values(track: StringName) -> Vector3:
	match track:
		&"PINE": return Vector3(0.44, 1.02, 0.18)
		&"MESA_MX": return Vector3(0.38, 1.30, 0.16)
		_: return Vector3(0.46, 1.28, 0.22)


static func apply(
	environment: Environment,
	sun: DirectionalLight3D,
	fill: DirectionalLight3D,
	track: StringName
) -> void:
	var balance := values(track)
	environment.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	environment.ambient_light_sky_contribution = 0.32
	environment.ambient_light_energy = balance.x
	environment.tonemap_white = 4.2
	environment.glow_enabled = true
	environment.glow_intensity = 0.46
	environment.glow_strength = 0.88
	environment.glow_bloom = 0.05
	environment.glow_blend_mode = Environment.GLOW_BLEND_MODE_SOFTLIGHT
	environment.glow_hdr_threshold = 0.88
	environment.glow_hdr_scale = 1.55
	environment.adjustment_enabled = true
	match track:
		&"PINE":
			environment.adjustment_brightness = 1.01
			environment.adjustment_contrast = 1.08
			environment.adjustment_saturation = 1.15
		&"MESA_MX":
			environment.adjustment_brightness = 1.02
			environment.adjustment_contrast = 1.09
			environment.adjustment_saturation = 1.16
		_:
			environment.adjustment_brightness = 1.02
			environment.adjustment_contrast = 1.08
			environment.adjustment_saturation = 1.14
	if environment.sky != null and environment.sky.sky_material is ProceduralSkyMaterial:
		var sky_mat := environment.sky.sky_material as ProceduralSkyMaterial
		sky_mat.sun_angle_max = 22.0
		sky_mat.sun_curve = 0.065
	sun.light_energy = balance.y
	sun.light_specular = 0.5
	sun.shadow_bias = 0.04
	sun.shadow_normal_bias = 1.35
	fill.light_energy = balance.z
	fill.light_specular = 0.0
	fill.shadow_enabled = false


static func build_horizon_vista(
	parent: Node3D,
	track: StringName,
	center: Vector3 = Vector3.ZERO
) -> MeshInstance3D:
	var inner_radius := 920.0
	var outer_radius := 1320.0
	var base_y := -18.0
	var inner_height := 115.0
	var outer_height := 210.0
	var mesa_profile := false
	var inner_low := Color("432922")
	var inner_high := Color("9a5c40")
	var outer_low := Color("59474c")
	var outer_high := Color("c68e6c")
	var seed_offset := 17.0
	match track:
		&"PINE":
			inner_radius = 780.0
			outer_radius = 1180.0
			base_y = -14.0
			inner_height = 128.0
			outer_height = 235.0
			inner_low = Color("1b3029")
			inner_high = Color("3c5d52")
			outer_low = Color("335059")
			outer_high = Color("7b9ba0")
			seed_offset = 43.0
		&"MESA_MX":
			inner_radius = 520.0
			outer_radius = 920.0
			base_y = -16.0
			inner_height = 96.0
			outer_height = 178.0
			mesa_profile = true
			inner_low = Color("491e1b")
			inner_high = Color("b64e33")
			outer_low = Color("5d3133")
			outer_high = Color("dc7d52")
			seed_offset = 89.0

	var segments := 96
	var vertices := PackedVector3Array()
	var colors := PackedColorArray()
	var indices := PackedInt32Array()
	# Outer ring draws behind inner ring in radius; combine both into 1 draw call.
	_append_vista_ring(
		vertices, colors, indices,
		segments, outer_radius, base_y, outer_height,
		outer_low, outer_high, mesa_profile, seed_offset + 19.0
	)
	_append_vista_ring(
		vertices, colors, indices,
		segments, inner_radius, base_y, inner_height,
		inner_low, inner_high, mesa_profile, seed_offset
	)
	var arrays: Array = []
	arrays.resize(Mesh.ARRAY_MAX)
	arrays[Mesh.ARRAY_VERTEX] = vertices
	arrays[Mesh.ARRAY_COLOR] = colors
	arrays[Mesh.ARRAY_INDEX] = indices
	var mesh := ArrayMesh.new()
	mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arrays)

	var material := StandardMaterial3D.new()
	material.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	material.vertex_color_use_as_albedo = true
	material.cull_mode = BaseMaterial3D.CULL_DISABLED
	mesh.surface_set_material(0, material)

	var instance := MeshInstance3D.new()
	instance.name = "HorizonVista"
	instance.mesh = mesh
	instance.position = center
	instance.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	parent.add_child(instance)
	return instance


static func _append_vista_ring(
	vertices: PackedVector3Array,
	colors: PackedColorArray,
	indices: PackedInt32Array,
	segments: int,
	radius: float,
	base_y: float,
	peak_scale: float,
	low_color: Color,
	high_color: Color,
	mesa_profile: bool,
	phase: float
) -> void:
	var base_index := vertices.size()
	for i: int in segments + 1:
		var angle := TAU * float(i) / float(segments)
		var dir := Vector3(cos(angle), 0.0, sin(angle))
		var ridge := (
			0.48
			+ 0.28 * sin(angle * 3.0 + phase)
			+ 0.18 * sin(angle * 7.0 - phase * 1.3)
			+ 0.11 * cos(angle * 13.0 + phase * 0.7)
		)
		ridge = clampf(ridge, 0.12, 1.0)
		if mesa_profile:
			# Carve flat-topped sandstone plateaus alternating with canyon saddles.
			var plateau := clampf((ridge - 0.28) * 1.65, 0.0, 1.0)
			ridge = minf(pow(plateau, 0.65), 0.78) + 0.14 * maxf(sin(angle * 11.0 + phase), 0.0)
		else:
			ridge = pow(ridge, 1.25)
		var top_y := base_y + ridge * peak_scale
		vertices.append(dir * radius + Vector3(0.0, base_y, 0.0))
		colors.append(low_color)
		vertices.append(dir * radius + Vector3(0.0, top_y, 0.0))
		colors.append(low_color.lerp(high_color, clampf(ridge * 1.15, 0.2, 1.0)))
	for i: int in segments:
		var b0 := base_index + i * 2
		var t0 := b0 + 1
		var b1 := b0 + 2
		var t1 := b0 + 3
		indices.append(b0)
		indices.append(t0)
		indices.append(b1)
		indices.append(b1)
		indices.append(t0)
		indices.append(t1)
