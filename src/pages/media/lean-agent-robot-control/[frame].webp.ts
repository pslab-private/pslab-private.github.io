import type { APIRoute } from "astro";
import { getEntry } from "astro:content";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { postFilter } from "@/utils/postFilter";

// Unlike public/ files, these figures follow the draft and scheduling rules.
export async function getStaticPaths() {
  const slug = "lean-agent-robot-control";
  const article = await getEntry("posts", slug);
  if (!article || !postFilter(article)) return [];

  const folder = join("src", "assets", "images", slug);
  return (await readdir(folder))
    .filter(file => /^(?:s(?:0[1-9]|1[0-9]|2[0-4])|f01|g0[12]|p0[124-9]|a0[1-4]|r01)\.webp$/.test(file))
    .map(file => ({
      params: { frame: file.slice(0, -5) },
      props: { path: join(folder, file) },
    }));
}

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await readFile(props.path)), {
    headers: { "Content-Type": "image/webp" },
  });
