extends Node
## Public geometry contract for the worst supported compact-HUD combinations.
var _failures: Array[String] = []

func _ready() -> void:
	_run.call_deferred()

func _run() -> void:
	var hud := preload("res://features/hud/race_hud.tscn").instantiate() as RaceHud
	var captions := AudioCaptionFeed.new()
	add_child(hud)
	add_child(captions)
	await get_tree().process_frame
	hud.set_process(false)
	captions.set_process(false)
	var count := 0
	for text_scale: float in [1.5, 1.75]:
		for safe: float in [0.0, 0.1]:
			for scale: float in [0.75, 1.0]:
				var settings := {&"text_scale": text_scale, &"caption_scale": 1.75,
					&"hud_safe_area": safe, &"hud_scale": scale, &"high_contrast": true}
				hud.apply_accessibility(settings)
				hud.apply_hud_viewport_size(Vector2(844, 390))
				captions.configure(settings)
				captions.apply_viewport_size(Vector2i(844, 390))
				captions.clear()
				hud.show_race_moment("WRONG WAY", 0, false)
				captions.request_caption(&"ROUTE", "WRONG WAY // RETURN TO THE MARKED COURSE", 2)
				hud.call(&"_process", 0.0)
				await get_tree().process_frame
				var caption_state := captions.get_snapshot()
				var pages: Array = caption_state.caption_pages
				var restored := " ".join(pages).replace("\n", " ")
				_check(restored.begins_with("WRONG WAY // RETURN TO THE MARKED COURSE"), "Caption pagination loses instruction")
				if pages.size() > 1:
					captions.call(&"_process", AudioCaptionFeed.IMPORTANT_DURATION + 0.01)
					_check(captions.get_snapshot().page_index == 1, "Long caption does not advance")
				print("CAPTION PAGES: settings=%s pages=%s" % [settings, pages])
				if "--capture" in OS.get_cmdline_user_args() and DisplayServer.get_name() != "headless":
					await RenderingServer.frame_post_draw
					var folder := ProjectSettings.globalize_path("res://output/a-grade-access-matrix")
					DirAccess.make_dir_recursive_absolute(folder)
					var capture := get_viewport().get_texture().get_image()
					_check(capture != null and capture.save_png("%s/%d.png" % [folder, count]) == OK, "Accessibility screenshot failed")
				var state := hud.get_readability_snapshot()
				var caption: Rect2 = captions.get_snapshot().panel_rect
				var instruments: Rect2 = state.instrument_global_rect
				var warning: Rect2 = state.message_rect
				_check(not warning.intersects(instruments), "Warning crosses instruments: %s" % settings)
				_check(not caption.intersects(instruments), "Captions cross instruments: %s" % settings)
				_check(not caption.intersects(warning), "Captions cross safety warning: %s warning=%s caption=%s" % [settings, warning, caption])
				_check(not caption.intersects(state.decision_rect), "Captions cross decisions: %s" % settings)
				_check(not state.line_visible, "Secondary line receipt competes with safety warning")
				count += 1
	captions.clear()
	var long_caption := "FLOW NOT READY // BRACE NEEDS 20 FLOW // LAND CLEANLY TO EARN FLOW BEFORE TRYING AGAIN"
	captions.request_caption(&"RACECRAFT", long_caption, 2)
	var long_pages: Array = captions.get_snapshot().caption_pages
	_check(long_pages.size() > 1, "Long compact caption must paginate")
	_check(" ".join(long_pages).replace("\n", " ") == long_caption, "Long caption lost words")
	captions.call(&"_process", AudioCaptionFeed.IMPORTANT_DURATION + 0.01)
	_check(captions.get_snapshot().page_index == 1, "Long compact caption page did not advance")
	for failure: String in _failures:
		push_error(failure)
	print("HUD ACCESSIBILITY MATRIX: combinations=%d passed=%s" % [count, _failures.is_empty()])
	get_tree().quit(0 if _failures.is_empty() else 1)

func _check(passed: bool, message: String) -> void:
	if not passed:
		_failures.append(message)
