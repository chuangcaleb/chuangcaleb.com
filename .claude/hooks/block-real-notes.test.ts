import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";

const hook = fileURLToPath(new URL("block-real-notes.mjs", import.meta.url));

function isBlocked(tool: string, input: Record<string, string>, cwd = "/repo") {
	const { status, stderr } = spawnSync("node", [hook], {
		input: JSON.stringify({ tool_name: tool, tool_input: input, cwd }),
		encoding: "utf8",
	});
	expect([0, 2], stderr).toContain(status);
	return status === 2;
}

it.each([
	["Read", { file_path: "/repo/src/content/obsidian-note/A.md" }],
	[
		"Read",
		{ file_path: "/repo/.claude/worktrees/x/src/content/obsidian-note/A.md" },
	],
	["Grep", { pattern: "x", path: "src/content/obsidian-note" }],
	["Glob", { pattern: "src/content/obsidian-note/*.md" }],
	["Bash", { command: "cat src/content/obsidian-note/A.md" }],
	["Bash", { command: "N=src/content/obsidian-note; head $N/*.md" }],
	["Bash", { command: "cd src/content && cd obsidian-note && cat A.md" }],
	["Bash", { command: "grep -rn story ." }],
	["Bash", { command: "grep story --recursive src" }],
	["Bash", { command: "rg -uu story" }],
	["Bash", { command: 'find . -name "*.md" | xargs cat' }],
])("blocks %s %j", (tool, input) => {
	expect(isBlocked(tool, input)).toBe(true);
});

it("blocks commands run from inside the notes folder", () => {
	expect(
		isBlocked(
			"Bash",
			{ command: "cat A.md" },
			"/repo/src/content/obsidian-note",
		),
	).toBe(true);
});

it.each([
	["Read", { file_path: "/repo/src/content/sample-notes/Lighthouse.md" }],
	[
		"Write",
		{
			file_path: "/repo/AGENTS.md",
			content: "Never read src/content/obsidian-note/",
		},
	],
	["Grep", { pattern: "obsidian-note", path: "src" }],
	["Bash", { command: "cat src/content/sample-notes/Lighthouse.md" }],
	["Bash", { command: "git grep -rn story" }],
	["Bash", { command: "rg story" }],
	["Bash", { command: "ls | grep story" }],
	["Bash", { command: "pnpm build:nosetup" }],
])("allows %s %j", (tool, input) => {
	expect(isBlocked(tool, input)).toBe(false);
});
