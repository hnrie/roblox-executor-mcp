import fs from "fs";
import path from "path";
import type { IncomingMessage, ServerResponse } from "http";
import { WS_PORT } from "../../../config.js";
import { assetsDir } from "../../paths.js";

const htmlPath = path.join(assetsDir, "dashboard", "index.html");

let htmlPromise: Promise<string> | null = null;

function loadHtml(): Promise<string> {
  if (htmlPromise !== null) return htmlPromise;
  htmlPromise = fs.promises.readFile(htmlPath, "utf-8").then((raw) => {
    return raw.replace(/\{\{WS_PORT\}\}/g, String(WS_PORT));
  }).catch(err => {
    htmlPromise = null;
    throw err;
  });
  return htmlPromise;
}

export async function GET(_req: IncomingMessage, res: ServerResponse): Promise<void> {
  const html = await loadHtml();
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
}
