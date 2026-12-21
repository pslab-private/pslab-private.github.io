import assert from "node:assert/strict";
import { test } from "node:test";
import {
  readFile,
  writeFile,
  mkdir,
  mkdtemp,
  rm,
  readdir,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { openPost, parseLink } from "../src/utils/unlisted.mjs";

test("only the complete share link opens both languages and media", async t => {
  const root = await mkdtemp(join(tmpdir(), "post-share-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const folder = join(root, ".unlisted", "demo");
  await mkdir(join(folder, "media"), { recursive: true });
  const md = lang => `---
title: ${lang} example
description: Test
pubDatetime: 2026-01-01
draft: false
unlisted: true
---

## ${lang} sample

<video src="/media/demo/movie.mp4"></video>`;
  const pack = () =>
    execFileSync(process.execPath, [resolve("scripts/unlisted.mjs"), "demo"], {
      cwd: root,
      stdio: "pipe",
    });
  for (const lang of ["ko", "en"])
    await writeFile(join(folder, lang + ".md"), md(lang));
  await writeFile(join(folder, "media", "movie.mp4"), "test video");
  const output = pack();
  const link = await readFile(join(folder, "link.txt"), "utf8");
  const { id, key } = parseLink(new URL(link).hash);
  const dir = join(root, "public", "unlisted");
  assert.deepEqual(await readdir(dir), [id + ".bin"]);
  const file = join(dir, id + ".bin");
  const bytes = await readFile(file);
  assert(!output.includes(new URL(link).hash));
  assert(!bytes.includes("example") && !bytes.includes("test video"));
  const post = await openPost(new Uint8Array(bytes).buffer, key);
  assert.match(post.ko.html, /ko sample/);
  assert.match(post.en.html, /en sample/);
  assert.equal(
    post.media["/media/demo/movie.mp4"],
    "data:video/mp4;base64,dGVzdCB2aWRlbw=="
  );
  assert.throws(() => parseLink("#" + id));
  await assert.rejects(
    openPost(new Uint8Array(bytes).buffer, new Uint8Array(32))
  );
  pack();
  assert.equal(await readFile(join(folder, "link.txt"), "utf8"), link);
  assert.notDeepEqual(await readFile(file), bytes);
  await writeFile(
    join(folder, "ko.md"),
    md("ko").replace("draft: false", "draft: true")
  );
  assert.throws(pack, /draft: false/);
});
