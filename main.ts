import { mkdirSync, writeFileSync } from "node:fs";

// Name the Final Boss — the whole entry is the name, nothing else.
// The boss is not a dark lord or a shadow king (the obvious answers).
// She is the dead channel itself: the static left broadcasting after the
// world ends, and the mother of it. Three words, sixteen characters,
// spoken aloud it carries scale ("Mother") and menace ("Static") without
// explaining anything — a glitch-age final encounter, not a fantasy blend.
const title = "Mother";
const link = "of";
const substance = "Static";
const name = [title, link, substance].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", name, "utf8");

// u-shino-name-the-final-boss-bba81f6d: second in-session edit; entry unchanged, output identical.
