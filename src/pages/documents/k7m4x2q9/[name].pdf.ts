// references/catalogs/ の PDF を、配布用のファイル名で書き出す。
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { APIRoute } from "astro";
import { documentFiles } from "../../../data/documents";

export function getStaticPaths() {
  return Object.entries(documentFiles).map(([name, source]) => ({
    params: { name },
    props: { source },
  }));
}

export const GET: APIRoute<{ source: string }> = async ({ props }) => {
  const body = await readFile(join(process.cwd(), "references", props.source));
  return new Response(new Uint8Array(body), {
    headers: { "Content-Type": "application/pdf" },
  });
};
