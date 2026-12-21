import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import {
  createMarkdownProcessor,
  parseFrontmatter,
} from "@astrojs/markdown-remark";
import { rehypeTableWrapper } from "../src/utils/rehypeTableWrapper.js";
import { parseLink } from "../src/utils/unlisted.mjs";

const types = {
  webp: "image/webp",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  mp4: "video/mp4",
  webm: "video/webm",
};

async function readPost(folder, locale, processor, media) {
  const source = await readFile(join(folder, locale + ".md"), "utf8");
  const { frontmatter: data, content } = parseFrontmatter(source);
  if (
    data.unlisted !== true ||
    data.draft !== false ||
    !data.title ||
    !data.description
  ) {
    throw new Error(
      locale + ".md needs unlisted: true, draft: false, title and description"
    );
  }
  const { code } = await processor.render(content);
  for (const [, url] of code.matchAll(/\s(?:src|poster)=["']([^"']+)["']/gi)) {
    if (Object.hasOwn(media, url)) continue;
    const name = url.split("/").at(-1);
    const type = types[name.split(".").at(-1).toLowerCase()];
    if (
      !type ||
      !/^[a-z\d][a-z\d_.-]*$/i.test(name) ||
      url !== "/media/" + slug + "/" + name
    ) {
      throw new Error("Use /media/<slug>/<file> for unlisted images and video");
    }
    const file = await readFile(join(folder, "media", name));
    media[url] = "data:" + type + ";base64," + file.toString("base64");
  }
  return {
    title: data.title,
    description: data.description,
    date: new Date(data.pubDatetime).toISOString(),
    html: code,
  };
}

const slug = process.argv[2];
if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
  throw new Error("Usage: pnpm unlisted <slug>");
const folder = join(".unlisted", slug);
const processor = await createMarkdownProcessor({
  rehypePlugins: [rehypeTableWrapper],
});
const media = {};
const ko = await readPost(folder, "ko", processor, media);
const en = await readPost(folder, "en", processor, media);
if (ko.date !== en.date) throw new Error("Translation dates must match");
const linkPath = join(folder, "link.txt");
const link = new URL("/unlisted/", "https://notes.pslab.ai/");
try {
  link.hash = new URL(await readFile(linkPath, "utf8")).hash;
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  link.hash =
    randomBytes(16).toString("hex") + "." + randomBytes(32).toString("hex");
  await writeFile(linkPath, link.href + "\n", { flag: "wx", mode: 0o600 });
}
const { id, key } = parseLink(link.hash);
const secret = await crypto.subtle.importKey("raw", key, "AES-GCM", false, [
  "encrypt",
]);
// Keep the link stable on edits, with a new nonce for each publication.
const iv = randomBytes(12);
const bytes = await crypto.subtle.encrypt(
  { name: "AES-GCM", iv },
  secret,
  new TextEncoder().encode(JSON.stringify({ ko, en, media }))
);
const out = join("public", "unlisted");
await mkdir(out, { recursive: true });
await writeFile(
  join(out, id + ".bin"),
  Buffer.concat([iv, new Uint8Array(bytes)])
);
process.stdout.write(
  "미등록 파일을 생성했습니다. 링크는 로컬 " + linkPath + "에서 확인하세요.\n"
);
