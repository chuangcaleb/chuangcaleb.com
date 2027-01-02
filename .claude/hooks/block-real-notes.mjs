import path from "node:path";
import process from "node:process";
import { text } from "node:stream/consumers";

const NOTES = "src/content/obsidian-note";
const NOTES_BY_NAME = /obsidian-note(?:\/|$)/v;
const RECURSIVE_GREP =
	/\bgrep\s(?:[^\n&;\|]*\s)?(?:-[A-Za-z]*[Rr]|--(?:dereference-)?recursive)/v;
const UNIGNORED_RG =
	/\brg\s(?:[^\n&;\|]*\s)?(?:-[A-Za-z]*u|--no-ignore|--unrestricted)/v;
const FIND_THEN_READ = /\bfind\s[\s\S]*(?:-exec|-ok|\bxargs\b)/v;
const GIT_GREP = /\bgit\s+grep\b/gv;

function touchesNotes({ tool_name: tool, tool_input: input = {}, cwd = "" }) {
	if (NOTES_BY_NAME.test(cwd)) {
		return true;
	}

	if (tool === "Bash") {
		const command = (input.command ?? "").replaceAll(GIT_GREP, "git-search");
		const sweeps = [RECURSIVE_GREP, UNIGNORED_RG, FIND_THEN_READ].some(
			(pattern) => pattern.test(command),
		);
		return (
			command.includes(NOTES) ||
			/\bcd\s[^\n&;\|]*obsidian-note/v.test(command) ||
			sweeps
		);
	}

	return [
		input.file_path,
		input.notebook_path,
		input.path,
		input.glob,
		tool === "Glob" ? input.pattern : undefined,
	]
		.filter((value) => typeof value === "string")
		.some(
			(value) =>
				NOTES_BY_NAME.test(value) || path.resolve(cwd, value).includes(NOTES),
		);
}

if (touchesNotes(JSON.parse(await text(process.stdin)))) {
	console.error(
		"Blocked: this could read the author's real notes. Use `src/content/sample-notes/` instead. To search the repo, use `git grep` or plain `rg`, which skip them.",
	);
	process.exitCode = 2;
}
