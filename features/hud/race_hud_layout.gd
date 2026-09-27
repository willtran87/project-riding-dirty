extends RefCounted
## Capture original anchors once; resize/settings changes never compound.
var _original: Dictionary = {}
const COMPACT := {
	&"instruments": [Vector2.ONE, Rect2(-500, -305, 475, 280), 0],
	&"speed": [Vector2.ONE, Rect2(-480, -302, 280, 90), 80],
	&"units": [Vector2.ONE, Rect2(-177, -261, 140, 42), 30],
	&"gear": [Vector2.ONE, Rect2(-480, -218, 430, 38), 28],
	&"speed_bar": [Vector2.ONE, Rect2(-480, -178, 430, 7), 0],
	&"flow": [Vector2.ONE, Rect2(-480, -162, 430, 42), 30],
	&"flow_bar": [Vector2.ONE, Rect2(-480, -112, 430, 12), 0],
	&"flow_hint": [Vector2.ONE, Rect2(-480, -98, 430, 68), 26],
	&"field": [Vector2.ZERO, Rect2(24, 104, 950, 42), 32],
	&"message": [Vector2(0.5, 0.5), Rect2(-560, -120, 1120, 100), 34],
	&"integrity": [Vector2(0.5, 0.5), Rect2(-560, -120, 1120, 100), 34],
	&"decision": [Vector2(0, 1), Rect2(24, -125, 1010, 98), 30],
	&"line": [Vector2(0.5, 1), Rect2(-600, -405, 1000, 48), 34],
	&"line_score": [Vector2(0.5, 1), Rect2(-600, -355, 1000, 40), 28],
	&"map": [Vector2(1, 0), Rect2(-245, 120, 220, 165), 0],
	&"timer": [Vector2.ZERO, Rect2(24, 14, 470, 78), 54],
	&"reward": [Vector2.ZERO, Rect2(24, 166, 1080, 72), 28],
	&"checkpoint": [Vector2(1, 0), Rect2(-360, 22, 330, 42), 32],
	&"gate": [Vector2(0.5, 0.5), Rect2(-610, -230, 1220, 100), 34],
}

func apply(controls: Dictionary, compact: bool, text_scale: float) -> void:
	for key: StringName in controls:
		var control := controls[key] as Control
		if control == null or not COMPACT.has(key):
			continue
		if not _original.has(key):
			_original[key] = [Vector4(control.anchor_left, control.anchor_top, control.anchor_right, control.anchor_bottom),
				Vector4(control.offset_left, control.offset_top, control.offset_right, control.offset_bottom),
				int(control.get_meta(&"accessibility_base_font_size", 0))]
		var spec: Array = _original[key]
		var anchors: Vector4 = spec[0]
		var offsets: Vector4 = spec[1]
		var font: int = spec[2]
		if compact:
			var layout: Array = COMPACT[key]
			var anchor: Vector2 = layout[0]
			var rect: Rect2 = layout[1]
			# Keep stacked instrument rows separate when accessible type grows.
			# The bottom margin stays fixed; extra height extends upward.
			if key in [&"instruments", &"speed", &"units", &"gear", &"speed_bar", &"flow", &"flow_bar", &"flow_hint"]:
				var grow := maxf(text_scale, 1.0)
				rect.position.y = (rect.position.y + 25.0) * grow - 25.0
				rect.size.y *= grow
			if text_scale > 1.25:
				var canvas := (control.get_parent() as Control).size
				var left_width := maxf(canvas.x - 550.0, 500.0)
				match key:
					&"field":
						rect = Rect2(24, 138, left_width, 80)
					&"message", &"integrity", &"gate":
						anchor = Vector2.ZERO
						rect = Rect2(24, 230, left_width, 155)
					&"decision":
						rect = Rect2(24, -150, left_width, 125)
					&"line", &"line_score":
						anchor = Vector2(0, 1)
						rect = Rect2(24, -410 if key == &"line" else -345, left_width, 65)
					&"map":
						rect = Rect2(-240, 100, 216, maxf(minf(165.0, canvas.y - 305.0 * text_scale - 115.0), 55.0))
			anchors = Vector4(anchor.x, anchor.y, anchor.x, anchor.y)
			offsets = Vector4(rect.position.x, rect.position.y, rect.end.x, rect.end.y)
			font = layout[2]
		control.anchor_left = anchors.x
		control.anchor_top = anchors.y
		control.anchor_right = anchors.z
		control.anchor_bottom = anchors.w
		control.offset_left = offsets.x
		control.offset_top = offsets.y
		control.offset_right = offsets.z
		control.offset_bottom = offsets.w
		if control is Label and font > 0:
			control.add_theme_font_size_override(&"font_size", roundi(font * text_scale))
			if key == &"flow_hint":
				control.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART if compact else TextServer.AUTOWRAP_OFF
