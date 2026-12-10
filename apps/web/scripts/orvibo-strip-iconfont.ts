import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.join(process.cwd(), "src/styles/orvibo");

async function stripBaseCss(filePath: string) {
  let css = await readFile(filePath, "utf8");

  css = css.replaceAll(/@font-face\{font-family:iconfont[^}]+\}[^@]*/g, "");
  css = css.replaceAll(/\.iconfont\{[^}]+\}/g, "");
  css = css.replaceAll(/\.icon-youjiantou:before\{[^}]+\}/g, "");
  css = css.replaceAll(".iconfont,", "");

  await writeFile(filePath, css, "utf8");
}

async function stripIndexCss(filePath: string) {
  let css = await readFile(filePath, "utf8");
  css = css.replaceAll(/\.icon-youjiantou\{[^}]+\}/g, "");
  await writeFile(filePath, css, "utf8");
}

async function main() {
  await stripBaseCss(path.join(ROOT, "base.css"));
  await stripIndexCss(path.join(ROOT, "index_2020.css"));
  console.log(
    "Removed iconfont @font-face and .icon-youjiantou rules from Orvibo CSS.",
  );
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
