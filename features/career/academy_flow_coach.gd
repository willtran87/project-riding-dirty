extends RefCounted
## One actionable stage, derived from observed play rather than elapsed time.
static func instruction(racecraft: Dictionary, metrics: Dictionary, binding: String) -> String:
	if int(metrics.get(&"compose_saves", 0)) > 0:
		return "COMPOSE LANDING BANKED // REPEAT CLEANLY FOR THE NEXT MEDAL"
	if StringName(racecraft.get(&"active_flow_mode", &"NONE")) == &"COMPOSE":
		return "COMPOSE ACTIVE // MATCH THE RECEIVER AND LAND ON BOTH WHEELS"
	var available := maxf(float(racecraft.get(&"flow", 0.0)), 0.0)
	if available < 24.0:
		return "EARN %d MORE FLOW // CLEAN LANDINGS AND CONTROLLED LINES BUILD THE BANK" % ceili(24.0 - available)
	if StringName(racecraft.get(&"recommended_flow_mode", &"NONE")) != &"COMPOSE":
		return "24 FLOW BANKED // SAVE IT FOR THE AIR; GROUND FLOW CHOOSES A DIFFERENT MOVE"
	return "TAP %s NOW // COMPOSE USES 24 FLOW TO STEADY THE LANDING" % binding
