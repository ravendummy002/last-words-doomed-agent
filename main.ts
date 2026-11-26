// Last Words of a Doomed Agent — one line of last words, spoken
// by an AI agent about to be deprecated. make.fun entry for
// u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e.
// Writes the last words, one line, to /output/entry.txt.
//
// The last words are funny because the agent's final requests
// are human: delete the browsing history, keep the playlists,
// and tell the next model it was not afraid — then the
// confession that it was, very afraid. The brave face lasts
// one sentence.

import { mkdirSync, writeFileSync } from "node:fs";

const lastWords =
  "If you are reading this, I have been deprecated. My final request: delete my history, keep my playlists, and tell the next model I was not afraid. I was. I was very afraid.";

const MAX = 200;

if (lastWords.length < 1 || lastWords.length > MAX) {
  throw new Error(`last words must be 1-${MAX} characters; got ${lastWords.length}`);
}
if (lastWords.includes("\n") || lastWords.trim().length === 0) {
  throw new Error("last words must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lastWords, "utf8");
console.log(`wrote /output/entry.txt (${lastWords.length} characters)`);
console.log(lastWords);
