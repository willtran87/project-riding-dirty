extends RefCounted
## Semantic priority for the primary race-message lane. No queues: stale
## tactical advice is discarded rather than replayed after the moment passed.
const RECEIPT := 10
const CONTEXT := 20
const FLOW := 40
const RIVAL := 60
const SAFETY := 80

static func priority(text: String, positive: bool) -> int:
	var cue := text.to_upper()
	if cue.contains("WRONG WAY") or cue.contains("OFF COURSE") or cue.contains("RESET") or cue.contains("DAMAGE"):
		return SAFETY
	if cue.contains("RIVAL") or cue.contains("ATTACK") or cue.contains("POSITION LOST"):
		return RIVAL
	if cue.contains("NEED") and cue.contains("FLOW"):
		return FLOW
	return RECEIPT if positive else CONTEXT

static func accepts(current: String, current_positive: bool, remaining: float, incoming: String, positive: bool) -> bool:
	return remaining <= 0.0 or current.is_empty() or priority(incoming, positive) >= priority(current, current_positive)
