// Runs on Cloudflare just before each deploy: swaps in the newest released src folder, so "Retry build" or the app's
// Update button is all it takes to update. If anything looks off, the copy in this repository is deployed as it is.
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { UPSTREAM, VERSION } from "./src/version.js";

export async function update(dest = "src", current = VERSION) {
  const dir = mkdtempSync(join(tmpdir(), "bd-"));
  const r = await fetch(`https://codeload.github.com/${UPSTREAM}/tar.gz/refs/heads/main`, { signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error("download failed: " + r.status);
  writeFileSync(join(dir, "a.tgz"), Buffer.from(await r.arrayBuffer()));
  execFileSync("tar", ["-xzf", join(dir, "a.tgz"), "-C", dir, "--strip-components=1"]);
  const src = join(dir, "src"), v = Number((readFileSync(join(src, "version.js"), "utf8").match(/VERSION = (\d+)/) || [])[1]);
  if (!(v > current)) return "already on the newest version (" + current + ")";
  writeFileSync(join(dir, "package.json"), '{"type":"module"}');
  for (const f of ["worker.js", "page.js", "version.js"]) execFileSync(process.execPath, ["--check", join(src, f)]);
  cpSync(src, dest, { recursive: true });
  return "updated from version " + current + " to " + v;
}
if (process.env.WORKERS_CI) console.log("Brain Dump: " + (await update().catch((e) => "kept this copy's version. " + e.message)));
