// SPDX-License-Identifier: MIT
// Authored entry program for the make.fun GoBull quote bounty,
// written from scratch on 28 December 2026.
//
// The scored artifact is POST.json: it names one public quote post on
// X from @pumamentari that answers the GoBull.ai waitlist post, carries
// the @GoBull_AI mention plus the play code makefun-cobweb-recipe-engine,
// and has gobull-waitlist.png attached. This program validates that
// file's shape and copies it byte-for-byte into the output directory,
// so whoever grades the entry reads exactly what was committed.
// Standard library only; no network, no clock, no randomness, so
// repeated runs produce identical bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_NAME =
  "u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

let raw: Buffer;
try {
  raw = readFileSync(join(botDir, "POST.json"));
} catch (cause) {
  throw new Error(
    `cannot read POST.json in bot directory ${botDir}: ${String(cause)}`,
  );
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch (cause) {
  throw new Error(`POST.json is not valid JSON: ${String(cause)}`);
}

const url: unknown =
  parsed !== null && typeof parsed === "object"
    ? (parsed as { url?: unknown }).url
    : undefined;

const addressPattern =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

if (typeof url !== "string" || !addressPattern.test(url)) {
  throw new Error(`POST.json url is not an X post address: ${String(url)}`);
}

const id: string = url.slice(url.lastIndexOf("/") + 1);
if (!/^[0-9]{15,25}$/.test(id) || id.startsWith("0")) {
  throw new Error(
    `POST.json url status id must be 15-25 digits without a leading zero, got: ${id}`,
  );
}
const handle: string = url.split("/")[3].toLowerCase();
if (handle !== "pumamentari") {
  throw new Error(
    `POST.json url must name a post by @pumamentari, got handle: @${handle}`,
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POST.json"), raw);
console.log(`${ENTRY_NAME}: wrote quote post ${id} for @${handle}`);
