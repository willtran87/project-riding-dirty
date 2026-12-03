extends RefCounted
class_name ShaderWarmup
## Pre-compiles GL Compatibility / WebGL2 material and Transform Feedback shaders
## behind an opaque transition cover before revealing a newly streamed district.

static var _warmup_quad_mesh: ArrayMesh
static var _warmed_material_variants: Dictionary = {}
static var _warmed_particle_keys: Dictionary = {}


static func clear_cache() -> void:
	_warmup_quad_mesh = null
	_warmed_material_variants.clear()
	_warmed_particle_keys.clear()


static func should_warm_runtime(smoke_test_enabled: bool = false) -> bool:
	if smoke_test_enabled or &"--smoke-test" in OS.get_cmdline_user_args():
		return false
	var display_name := DisplayServer.get_name().to_lower()
	if display_name == "headless" or OS.has_feature("headless"):
		return false
	return RenderingServer.get_current_rendering_method() != "dummy"


static func warm_scene_for_camera(
	host: Node3D,
	camera: Camera3D,
	roots: Array[Node],
	smoke_test_enabled: bool = false
) -> Dictionary:
	if (
		host == null
		or not is_instance_valid(host)
		or not host.is_inside_tree()
		or camera == null
		or not is_instance_valid(camera)
		or not should_warm_runtime(smoke_test_enabled)
	):
		return {
			&"executed": false,
			&"material_count": 0,
			&"particle_count": 0,
			&"omni_light": false,
		}
	var built := build_warmup_rig(camera.global_transform, roots, true)
	var material_count := int(built.get(&"material_count", 0))
	var particle_count := int(built.get(&"particle_count", 0))
	var omni_light := bool(built.get(&"omni_light", false))
	var rig := built.get(&"rig") as Node3D
	if rig == null:
		return {
			&"executed": false,
			&"material_count": 0,
			&"particle_count": 0,
			&"omni_light": false,
		}
	if material_count == 0 and particle_count == 0:
		rig.free()
		return {
			&"executed": false,
			&"material_count": 0,
			&"particle_count": 0,
			&"omni_light": false,
		}
	host.add_child(rig)
	# Single-frame warmup when only incremental variants remain; two frames on
	# first cold warmup so particle Transform Feedback and shadow cascades settle.
	var tree := host.get_tree()
	var need_two_frames := particle_count > 0 or _warmed_material_variants.is_empty()
	for variant_key: String in built.get(&"material_keys", PackedStringArray()):
		_warmed_material_variants[variant_key] = true
	for particle_key: String in built.get(&"particle_keys", PackedStringArray()):
		_warmed_particle_keys[particle_key] = true
	await tree.process_frame
	if need_two_frames:
		await tree.process_frame
	if is_instance_valid(rig):
		if rig.get_parent() != null:
			rig.get_parent().remove_child(rig)
		rig.free()
	return {
		&"executed": true,
		&"material_count": material_count,
		&"particle_count": particle_count,
		&"omni_light": omni_light,
	}


static func build_warmup_rig(
	camera_transform: Transform3D,
	roots: Array[Node],
	skip_cached: bool = false
) -> Dictionary:
	var materials_by_variant: Dictionary = {}
	var particles_by_key: Dictionary = {}
	var has_omni_light := false
	for root: Node in roots:
		if root != null and is_instance_valid(root):
			if _collect_from_subtree(root, materials_by_variant, particles_by_key):
				has_omni_light = true

	var rig := Node3D.new()
	rig.name = "ShaderWarmupRig"
	# Place 1.1 m ahead of the camera along -Z so every micro-quad and particle
	# emitter lands inside the near/far planes without touching LevelRoot.
	rig.global_transform = camera_transform * Transform3D(Basis.IDENTITY, Vector3(0.0, 0.0, -1.1))

	var quad := _ensure_warmup_quad_mesh()
	var material_index := 0
	var opaque_shadow_assigned := false
	var warmed_mat_keys := PackedStringArray()
	var light_suffix := "|omni" if has_omni_light else "|dir"
	for variant_key_raw: Variant in materials_by_variant.keys():
		var variant_key := String(variant_key_raw) + light_suffix
		if skip_cached and _warmed_material_variants.has(variant_key):
			continue
		var material := materials_by_variant[variant_key_raw] as Material
		if material == null:
			continue
		var swatch := MeshInstance3D.new()
		swatch.name = "WarmMat%03d" % material_index
		swatch.mesh = quad
		swatch.material_override = material
		var col := (material_index % 12) - 6
		var row := (material_index / 12) - 4
		swatch.position = Vector3(float(col) * 0.008, float(row) * 0.008, 0.0)
		if _needs_dedicated_shadow_warmup(material, opaque_shadow_assigned):
			swatch.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON
			if material is StandardMaterial3D and (material as StandardMaterial3D).transparency == BaseMaterial3D.TRANSPARENCY_DISABLED:
				opaque_shadow_assigned = true
		else:
			swatch.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		rig.add_child(swatch)
		warmed_mat_keys.append(variant_key)
		material_index += 1

	var particle_index := 0
	var warmed_part_keys := PackedStringArray()
	for part_key_raw: Variant in particles_by_key.keys():
		var part_key := String(part_key_raw)
		if skip_cached and _warmed_particle_keys.has(part_key):
			continue
		var entry := particles_by_key[part_key_raw] as Dictionary
		var process_mat := entry.get(&"process_material") as Material
		var draw_mesh := entry.get(&"draw_pass_1") as Mesh
		if process_mat == null or draw_mesh == null:
			continue
		var emitter := GPUParticles3D.new()
		emitter.name = "WarmParticles%02d" % particle_index
		emitter.amount = 2
		emitter.lifetime = 0.12
		emitter.one_shot = true
		emitter.explosiveness = 1.0
		emitter.local_coords = true
		emitter.visibility_aabb = AABB(Vector3(-2.0, -2.0, -2.0), Vector3(4.0, 4.0, 4.0))
		emitter.process_material = process_mat
		emitter.draw_pass_1 = draw_mesh
		emitter.position = Vector3(float((particle_index % 6) - 3) * 0.015, -0.06, 0.0)
		emitter.emitting = true
		rig.add_child(emitter)
		warmed_part_keys.append(part_key)
		particle_index += 1

	if has_omni_light and material_index > 0:
		var omni := OmniLight3D.new()
		omni.name = "WarmOmniLight"
		omni.omni_range = 0.55
		omni.light_energy = 0.02
		omni.shadow_enabled = false
		omni.position = Vector3(0.0, 0.0, 0.08)
		rig.add_child(omni)

	return {
		&"rig": rig,
		&"material_count": material_index,
		&"particle_count": particle_index,
		&"omni_light": has_omni_light and material_index > 0,
		&"material_keys": warmed_mat_keys,
		&"particle_keys": warmed_part_keys,
	}


static func _needs_dedicated_shadow_warmup(material: Material, opaque_shadow_assigned: bool) -> bool:
	if material is ShaderMaterial:
		return true
	if material is StandardMaterial3D:
		var std := material as StandardMaterial3D
		if std.transparency == BaseMaterial3D.TRANSPARENCY_ALPHA or std.shading_mode == BaseMaterial3D.SHADING_MODE_UNSHADED:
			return false
		if std.transparency == BaseMaterial3D.TRANSPARENCY_DISABLED and std.billboard_mode == BaseMaterial3D.BILLBOARD_DISABLED:
			return not opaque_shadow_assigned
		return true
	return not opaque_shadow_assigned


static func _collect_from_subtree(
	node: Node,
	materials_by_variant: Dictionary,
	particles_by_key: Dictionary
) -> bool:
	var found_omni := node is OmniLight3D
	if node.has_method(&"get_warmup_materials"):
		var extra: Variant = node.call(&"get_warmup_materials")
		if extra is Array:
			for mat_value: Variant in extra:
				_register_material(mat_value as Material, materials_by_variant)

	if node is GeometryInstance3D:
		var geom := node as GeometryInstance3D
		_register_material(geom.material_override, materials_by_variant)
		_register_material(geom.material_overlay, materials_by_variant)

	if node is MeshInstance3D:
		var mesh_inst := node as MeshInstance3D
		if mesh_inst.mesh != null:
			_collect_mesh_materials(mesh_inst.mesh, materials_by_variant)
			for surface_idx: int in mesh_inst.get_surface_override_material_count():
				_register_material(mesh_inst.get_surface_override_material(surface_idx), materials_by_variant)
	elif node is MultiMeshInstance3D:
		var mm_inst := node as MultiMeshInstance3D
		if mm_inst.multimesh != null and mm_inst.multimesh.mesh != null:
			_collect_mesh_materials(mm_inst.multimesh.mesh, materials_by_variant)
	elif node is GPUParticles3D:
		var particles := node as GPUParticles3D
		var proc_mat := particles.process_material
		var draw_mesh := particles.draw_pass_1
		if draw_mesh != null:
			_collect_mesh_materials(draw_mesh, materials_by_variant)
		if proc_mat != null and draw_mesh != null:
			var key := _particle_variant_key(proc_mat, draw_mesh)
			if not particles_by_key.has(key):
				particles_by_key[key] = {
					&"process_material": proc_mat,
					&"draw_pass_1": draw_mesh,
				}

	for child: Node in node.get_children():
		if _collect_from_subtree(child, materials_by_variant, particles_by_key):
			found_omni = true
	return found_omni


static func _collect_mesh_materials(mesh: Mesh, materials_by_variant: Dictionary) -> void:
	for surface_idx: int in mesh.get_surface_count():
		_register_material(mesh.surface_get_material(surface_idx), materials_by_variant)


static func _register_material(material: Material, materials_by_variant: Dictionary) -> void:
	if material == null:
		return
	var key := _material_variant_key(material)
	if not materials_by_variant.has(key):
		materials_by_variant[key] = material
	if material.next_pass != null:
		_register_material(material.next_pass, materials_by_variant)


static func _material_variant_key(material: Material) -> String:
	if material is StandardMaterial3D:
		var std := material as StandardMaterial3D
		var flags := 0
		if std.vertex_color_use_as_albedo:
			flags |= 1 << 0
		if std.vertex_color_is_srgb:
			flags |= 1 << 1
		if std.no_depth_test:
			flags |= 1 << 2
		if std.albedo_texture != null:
			flags |= 1 << 3
		if std.metallic_texture != null:
			flags |= 1 << 4
		if std.roughness_texture != null:
			flags |= 1 << 5
		if std.emission_enabled:
			flags |= 1 << 6
		if std.emission_texture != null:
			flags |= 1 << 7
		if std.normal_enabled:
			flags |= 1 << 8
		if std.rim_enabled:
			flags |= 1 << 9
		if std.clearcoat_enabled:
			flags |= 1 << 10
		if std.ao_enabled:
			flags |= 1 << 11
		if std.detail_enabled:
			flags |= 1 << 12
		if std.uv1_triplanar:
			flags |= 1 << 13
		if std.uv2_triplanar:
			flags |= 1 << 14
		if std.billboard_keep_scale:
			flags |= 1 << 15
		if std.grow:
			flags |= 1 << 16
		if std.texture_repeat:
			flags |= 1 << 17
		return "std:%d:%d:%d:%d:%d:%d:%d:%d:%d:%d:%d" % [
			int(std.shading_mode),
			int(std.diffuse_mode),
			int(std.specular_mode),
			int(std.transparency),
			int(std.blend_mode),
			int(std.cull_mode),
			int(std.depth_draw_mode),
			int(std.billboard_mode),
			int(std.texture_filter),
			int(std.distance_fade_mode),
			flags,
		]
	if material is ShaderMaterial:
		var sm := material as ShaderMaterial
		return "shd:%d" % (sm.shader.get_instance_id() if sm.shader != null else sm.get_instance_id())
	return "mat:%s:%d" % [material.get_class(), material.get_instance_id()]


static func _particle_variant_key(proc_mat: Material, draw_mesh: Mesh) -> String:
	var draw_mat: Material = draw_mesh.surface_get_material(0) if draw_mesh.get_surface_count() > 0 else null
	var draw_key := _material_variant_key(draw_mat) if draw_mat != null else "none"
	if proc_mat is ParticleProcessMaterial:
		var ppm := proc_mat as ParticleProcessMaterial
		var flags := 0
		if ppm.color_ramp != null:
			flags |= 1 << 0
		if ppm.scale_curve != null:
			flags |= 1 << 1
		if ppm.alpha_curve != null:
			flags |= 1 << 2
		if ppm.turbulence_enabled:
			flags |= 1 << 3
		if ppm.attractor_interaction_enabled:
			flags |= 1 << 4
		if ppm.collision_mode != ParticleProcessMaterial.COLLISION_DISABLED:
			flags |= 1 << 5
		return "ppm:%d:%d:%s" % [ppm.emission_shape, flags, draw_key]
	return "part:%d:%s" % [proc_mat.get_instance_id(), draw_key]


static func _ensure_warmup_quad_mesh() -> ArrayMesh:
	if _warmup_quad_mesh != null:
		return _warmup_quad_mesh
	var half := 0.002
	var arrays: Array = []
	arrays.resize(Mesh.ARRAY_MAX)
	arrays[Mesh.ARRAY_VERTEX] = PackedVector3Array([
		Vector3(-half, -half, 0.0),
		Vector3(half, -half, 0.0),
		Vector3(half, half, 0.0),
		Vector3(-half, half, 0.0),
	])
	arrays[Mesh.ARRAY_NORMAL] = PackedVector3Array([
		Vector3.BACK, Vector3.BACK, Vector3.BACK, Vector3.BACK,
	])
	arrays[Mesh.ARRAY_TANGENT] = PackedFloat32Array([
		1.0, 0.0, 0.0, 1.0,
		1.0, 0.0, 0.0, 1.0,
		1.0, 0.0, 0.0, 1.0,
		1.0, 0.0, 0.0, 1.0,
	])
	arrays[Mesh.ARRAY_COLOR] = PackedColorArray([
		Color.WHITE, Color.WHITE, Color.WHITE, Color.WHITE,
	])
	arrays[Mesh.ARRAY_TEX_UV] = PackedVector2Array([
		Vector2(0.0, 1.0), Vector2(1.0, 1.0), Vector2(1.0, 0.0), Vector2(0.0, 0.0),
	])
	arrays[Mesh.ARRAY_INDEX] = PackedInt32Array([0, 1, 2, 0, 2, 3])
	_warmup_quad_mesh = ArrayMesh.new()
	_warmup_quad_mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arrays)
	return _warmup_quad_mesh
