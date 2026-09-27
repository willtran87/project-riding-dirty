extends RefCounted
## Pure result summaries. Live HUD and Profile are not dependencies.

static func custom_tour_results_text(snapshot: Dictionary) -> String:
	var standings_value: Variant = snapshot.get(&"standings", [])
	var standings: Array = standings_value if standings_value is Array else []
	var rows := PackedStringArray()
	for raw_entry: Variant in standings.slice(0, mini(standings.size(), 4)):
		if not raw_entry is Dictionary:
			continue
		var entry := raw_entry as Dictionary
		rows.append("P%d  %s  //  %d PTS  //  %d STARTS" % [
			int(entry.get(&"championship_position", rows.size() + 1)),
			str(entry.get(&"display_name", "RIDER")).to_upper(),
			int(entry.get(&"points", 0)),
			int(entry.get(&"starts", 0)),
		])
	var heading := "CUSTOM TOUR  //  ROUND %d / %d COMPLETE" % [
		int(snapshot.get(&"completed_rounds", 0)),
		int(snapshot.get(&"round_count", 0)),
	]
	if bool(snapshot.get(&"completed", false)):
		var champion := snapshot.get(&"champion", {}) as Dictionary
		var champion_name := str(champion.get(&"display_name", "")).to_upper()
		heading = (
			"CUSTOM TOUR COMPLETE  //  %s CHAMPION" % champion_name
			if not champion_name.is_empty()
			else "CUSTOM TOUR COMPLETE"
		)
	if rows.is_empty():
		return heading
	return "%s\n%s" % [heading, "\n".join(rows)]


static func local_duel_results_text(snapshot: Dictionary) -> String:
	var standings_value: Variant = snapshot.get(&"standings", [])
	var standings: Array = standings_value if standings_value is Array else []
	var rows := PackedStringArray()
	for raw_entry: Variant in standings:
		if not raw_entry is Dictionary:
			continue
		var entry := raw_entry as Dictionary
		var time_usec := int(entry.get(&"time_usec", -1))
		rows.append(
			"P%d  %s  //  %s  //  %d / %d RUNS"
			% [
				int(entry.get(&"position", rows.size() + 1)),
				str(entry.get(&"display_name", "RIDER")).to_upper(),
				_format_usec(int(entry.get(&"effective_time_usec", time_usec))) if time_usec > 0 else "NO TIME",
				int(entry.get(&"attempts_completed", 0)),
				int(snapshot.get(&"attempts_per_participant", 1)),
			]
		)
	var heading := "LOCAL DUEL COMPLETE" if bool(snapshot.get(&"completed", false)) else "LOCAL DUEL  //  RIDER HANDOFF"
	if rows.is_empty():
		return heading
	return "%s\n%s" % [heading, "\n".join(rows)]


static func _format_usec(time_usec: int) -> String:
	var total_msec := maxi(time_usec / 1000, 0)
	return "%02d:%02d.%03d" % [total_msec / 60000, (total_msec / 1000) % 60, total_msec % 1000]
