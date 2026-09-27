extends Node3D
## Matched 2560x1600 reference captures; not a performance benchmark.
const DISTRICTS := {
	&"QUARRY": "res://levels/quarry/quarry.tscn",
	&"PINE": "res://levels/pine_ridge/pine_ridge.tscn",
	&"MESA_MX": "res://levels/mesa_mx/mesa_mx.tscn",
}
const WEATHER := [&"CLEAR", &"WET", &"MIST", &"NIGHT", &"DUSK", &"WINDY"]

func _ready() -> void:
	_run.call_deferred()

func _run() -> void:
	Profile.persistence_enabled = false
	var folder := ProjectSettings.globalize_path("res://output/a-grade-weather-matrix")
	DirAccess.make_dir_recursive_absolute(folder)
	for district: StringName in DISTRICTS:
		var viewport := SubViewport.new()
		viewport.size = Vector2i(2560, 1600)
		viewport.own_world_3d = true
		viewport.render_target_update_mode = SubViewport.UPDATE_ALWAYS
		add_child(viewport)
		var level := (load(DISTRICTS[district]) as PackedScene).instantiate() as Node3D
		# Catalog routes are district-local; production scenes carry world offsets.
		level.position = Vector3.ZERO
		viewport.add_child(level)
		var atmosphere := AtmosphereDirector.new()
		level.add_child(atmosphere)
		atmosphere.bind_environment(level)
		atmosphere.set_process(false)
		var camera := Camera3D.new()
		camera.fov = 78.0
		camera.far = 700.0
		viewport.add_child(camera)
		camera.current = true
		for frame: int in 6:
			await get_tree().physics_frame
		var route := CourseCatalog.get_local_riding_points(district)
		var index := roundi(float(route.size() - 1) * 0.12)
		var space := level.get_world_3d().direct_space_state
		camera.position = _surface(space, route[index]) + Vector3.UP * 2.45
		camera.look_at(_surface(space, route[mini(index + 24, route.size() - 1)]) + Vector3.UP * 0.85)
		atmosphere.position = camera.position + Vector3.UP * 6.0
		for weather: StringName in WEATHER:
			atmosphere.configure_session(weather, district)
			atmosphere.call(&"_process", 30.0)
			for frame: int in 8:
				await get_tree().process_frame
			await RenderingServer.frame_post_draw
			var capture := viewport.get_texture().get_image()
			if capture == null or capture.get_size() != viewport.size or capture.save_png("%s/%s-%s.png" % [folder, district, weather]) != OK:
				push_error("District weather capture failed")
				get_tree().quit(1)
				return
			print("DISTRICT WEATHER CAPTURE %s %s %s" % [district, weather, atmosphere.get_snapshot()])
		viewport.queue_free()
		await get_tree().process_frame
	print("DISTRICT WEATHER CAPTURES: 18 matched views at 2560x1600")
	get_tree().quit()

func _surface(space: PhysicsDirectSpaceState3D, point: Vector3) -> Vector3:
	var query := PhysicsRayQueryParameters3D.create(point + Vector3.UP * 20.0, point + Vector3.DOWN * 20.0, 2)
	return space.intersect_ray(query).get(&"position", point)
