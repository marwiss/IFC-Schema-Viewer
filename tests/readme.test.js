// This file was generated with the assistance of an AI coding tool.
// SPDX-License-Identifier: AGPL-3.0-or-later

// README.md against the code: the schemas, counts, relations, sources and libraries it names, its links and commands.

import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { RELATIONS } from "../src/graph/elements.js";
import { SCHEMAS } from "../src/sources.js";
import { STRUCTURES } from "../src/structures.js";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const read = (path) => readFileSync(join(ROOT, path), "utf8");
const README = read("README.md");
const FLAT = README.replace(/\s+/g, " ");

test("the README has the schemas, structures and templates there are", () => {
  for (const { label } of SCHEMAS.filter((s) => s.id !== "IFC5")) assert.ok(FLAT.includes(label), label);
  assert.ok(FLAT.includes(`: ${STRUCTURES.length} of IFC's structures`), `${STRUCTURES.length} structures`);
  // The network tests count the templates in the pinned files.
  const counts = /const counts = \{ IFC2X3: (\d+), IFC4: (\d+), IFC4X3: (\d+) \}/.exec(read("tests/network/pinned.test.js"));
  assert.ok(counts && FLAT.includes(`${counts[1]}, ${counts[2]} and ${counts[3]} templates`), "templates");
});

test("the README names every relation of the graph", () => {
  const row = /\*\*Relations\*\* can be switched on and off: (.*?)\. Depth 2/.exec(FLAT);
  assert.ok(row, "the line about relations");
  for (const relation of RELATIONS.filter((r) => r !== "ifc5" && r !== "pset")) assert.ok(new RegExp(`\\b${relation}\\b`).test(row[1]), relation);
  assert.ok(FLAT.includes("(the `pset` relation)"), "pset");
});

test("the README's sources are the pinned ones", () => {
  const pinned = [...read("src/sources.js").matchAll(/githubusercontent\.com\/([\w.-]+\/[\w.-]+)\/([0-9a-f]{40})\//g)];
  assert.ok(pinned.length >= 3);
  for (const [, repository, commit] of pinned) {
    const said = [...FLAT.matchAll(new RegExp(`${repository.replace(/\./g, "\\.")}\\)? at ([0-9a-f]{7})`, "gi"))].map((m) => m[1]);
    const byName = [...FLAT.matchAll(new RegExp(`${repository.split("/")[1]}\\]?(?:\\([^)]*\\))? at ([0-9a-f]{7})`, "gi"))].map((m) => m[1]);
    const all = [...said, ...byName];
    assert.ok(all.length, repository);
    for (const sha of all) assert.equal(sha, commit.slice(0, 7), repository);
  }
});

test("the README's links, files and commands exist", () => {
  for (const [, path] of README.matchAll(/\]\((?!https?:|#)([^)]+)\)/g)) assert.ok(existsSync(join(ROOT, path)), path);
  for (const [, path] of README.matchAll(/`((?:src|css|tools|tests|vendor)\/[\w./-]+)`/g)) assert.ok(existsSync(join(ROOT, path)), path);
  for (const [, path] of README.matchAll(/node --test "([\w/]+)\/\*\.test\.js"/g)) assert.ok(existsSync(join(ROOT, path)), path);
  assert.ok(README.includes("AGPL-3.0-or-later") && read("LICENSE").includes("AFFERO GENERAL PUBLIC LICENSE"), "licence");
});
