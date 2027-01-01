import fs from "node:fs";
import path from "node:path";

const HIDDEN_BADGE = /<!--\s*badge:\s*(.+?)\s*-->/;
const HIDDEN_DESCRIPTION = /<!--\s*description:\s*(.+?)\s*-->/;
const GITHUB_BIO_REMINDER = /<!--\s*Also update the GitHub profile bio\.\s*-->/;

function readme(): string {
  return fs.readFileSync(path.join(process.cwd(), "README.md"), "utf-8");
}

function hiddenField(source: string, pattern: RegExp, name: string): string {
  const match = pattern.exec(source);
  if (!match) {
    throw new Error(`README.md must contain <!-- ${name}: ... -->`);
  }

  const text = match[1].replace(/\s+/g, " ").trim();
  if (!text) {
    throw new Error(`README.md hidden ${name} is empty`);
  }

  return text;
}

export function loadSiteDescription(): string {
  const source = readme();
  if (!GITHUB_BIO_REMINDER.test(source)) {
    throw new Error(
      "README.md must remind to also update the GitHub profile bio",
    );
  }

  return hiddenField(source, HIDDEN_DESCRIPTION, "description");
}

export function loadSiteBadge(): string {
  return hiddenField(readme(), HIDDEN_BADGE, "badge");
}
