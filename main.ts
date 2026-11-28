
// DompetKeluarga — entrypoint (Node 22, stdlib only).
// Copies app/ and screenshots/ from this repository into the output directory
// and writes /output/dossier.json with buildDossier from vendor/makefun-frontend.ts.
// Run twice it must write the same bytes; it takes no network and no arguments.
import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const HERE = dirname(fileURLToPath(import.meta.url));

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return resolve(fromEnv);
  return "/output";
}

function isPlainTree(path: string): boolean {
  // Every entry under app/ must be a plain file or directory: no symlinks.
  for (const name of readdirSync(path)) {
    const p = join(path, name);
    const st = lstatSync(p);
    if (st.isSymbolicLink()) throw new Error("refusing to ship a symlink: " + p);
    if (st.isDirectory()) isPlainTree(p);
  }
  return true;
}

function copyEntry(src: string, dst: string): void {
  isPlainTree(src);
  mkdirSync(dirname(dst), { recursive: true });
  cpSync(src, dst, { recursive: true, dereference: false });
}

function main(): void {
  const out = outputDir();
  const appSrc = join(HERE, "app");
  const shotsSrc = join(HERE, "screenshots");
  if (!existsSync(join(appSrc, "index.html"))) {
    throw new Error("app/index.html is missing from the repository");
  }
  mkdirSync(out, { recursive: true });
  // Clean only the CONTENTS of the output directory, never the directory
  // itself: on the grader /output is a bind mount, so removing the mount
  // point fails (EBUSY) and kills the run.
  for (const name of readdirSync(out)) {
    rmSync(join(out, name), { recursive: true, force: true });
  }
  copyEntry(appSrc, join(out, "app"));
  copyEntry(shotsSrc, join(out, "screenshots"));
  const dossier = buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(out, "dossier.json"), dossier);
  console.log("wrote " + join(out, "dossier.json") + " (" + dossier.length + " bytes)");
}

main();
