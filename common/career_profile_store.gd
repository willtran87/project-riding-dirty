extends RefCounted
## Owns storage and recovery feedback, never progression or schema migration.
const ATOMIC_STORE := preload("res://common/atomic_config_store.gd")

static func save_profile(path: String, web_key: String, data: Dictionary, enabled: bool) -> bool:
	if not enabled:
		return true
	var token := SaveLifecycle.begin_save(&"CAREER", "CAREER PROGRESS", true)
	var result: Dictionary
	if OS.has_feature("web"):
		result = {&"ok": WebPlatform.save_json(web_key, data), &"error": "browser_write_failed"}
	else:
		result = ATOMIC_STORE.save_section(path, &"profile", data)
	var succeeded := bool(result.get("ok", false))
	var error := "" if succeeded else str(result.get("error", "unknown_error"))
	SaveLifecycle.finish_save(token, succeeded, error)
	if not succeeded:
		push_warning("Unable to save rider profile: %s" % error)
	return succeeded


static func load_profile(path: String, web_key: String, repair_allowed: bool) -> Dictionary:
	var result: Dictionary
	if OS.has_feature("web"):
		result = WebPlatform.load_json_result(web_key)
		var value: Variant = result.get(&"value", null)
		if not value is Dictionary:
			return {}
		result["data"] = value
	else:
		result = ATOMIC_STORE.load_section(path, &"profile", repair_allowed)
		if not bool(result.get("ok", false)):
			return {}
	if str(result.get("source", "")) == "backup":
		SaveLifecycle.report_recovered(&"CAREER", "CAREER PROGRESS", bool(result.get("repaired", false)))
	return result.get("data", {}) as Dictionary
