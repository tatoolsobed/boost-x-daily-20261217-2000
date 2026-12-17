// Boost X daily entry checker.
//
// Reads POSTS.json from the bot directory, validates that it lists
// between one and four distinct X post addresses, then copies the
// file unchanged into the output directory so downstream tooling sees
// exactly the bytes that were validated.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

// https://x.com/<handle>/status/<id> — twitter.com host also accepted.
const POST_ADDRESS =
  /^https:\/\/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)\/?$/;

function fail(reason: string): never {
  console.error(`main.ts: ${reason}`);
  process.exit(1);
}

function loadPosts(): string[] {
  let raw: string;
  try {
    raw = readFileSync(sourcePath, "utf8");
  } catch {
    fail(`cannot read ${sourcePath}`);
  }

  if (raw.trim().length === 0) {
    fail(`${sourcePath} is empty`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    fail(`${sourcePath} is not valid JSON`);
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail(`${sourcePath} must contain a JSON object`);
  }

  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail(`${sourcePath} must have a "posts" array`);
  }
  if (posts.length < 1 || posts.length > 4) {
    fail(`expected 1 to 4 posts, found ${posts.length}`);
  }
  for (const entry of posts) {
    if (typeof entry !== "string") {
      fail("every post entry must be a string address");
    }
  }
  return posts as string[];
}

function checkAddresses(posts: string[]): void {
  const seenIds = new Set<string>();
  for (const address of posts) {
    const match = POST_ADDRESS.exec(address);
    if (!match) {
      fail(`not a valid X post address: ${address}`);
    }
    const statusId = match[2];
    if (seenIds.has(statusId)) {
      fail(`duplicate status id ${statusId}`);
    }
    seenIds.add(statusId);
  }
}

const posts = loadPosts();
checkAddresses(posts);

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, targetPath);
} catch {
  fail(`cannot write ${targetPath}`);
}

console.log(`main.ts: validated ${posts.length} post(s), copied to ${targetPath}`);
