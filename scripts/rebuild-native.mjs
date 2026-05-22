/**
 * Rebuild better-sqlite3 for the Node.js binary running this script.
 * Avoids ABI mismatch when Cursor's Node (22) and system Node (24) differ.
 */
import { execSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const nodeDir = dirname(process.execPath);
const pathKey = process.platform === "win32" ? "Path" : "PATH";
const pathSep = process.platform === "win32" ? ";" : ":";

execSync("npm rebuild better-sqlite3", {
  cwd: root,
  stdio: "inherit",
  env: {
    ...process.env,
    [pathKey]: `${nodeDir}${pathSep}${process.env[pathKey] ?? ""}`,
  },
});
