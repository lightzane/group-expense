import guide from "./content-guide.md?raw";
import { CONTENT_TEMPLATE, TEMPLATE_LINES } from "./content-template";

const fence = (text: string) => "```text\n" + text + "\n```";

const fillPlaceholders = (markdown: string) =>
  markdown.replace(/\{\{(\w+)\}\}/g, (match, key: string) => {
    const line = TEMPLATE_LINES[key as keyof typeof TEMPLATE_LINES];
    if (!line) throw new Error(`Unknown placeholder ${match} in content-guide.md`);
    return line;
  });

export const CONTENT_TEMPLATE_MARKDOWN = fence(CONTENT_TEMPLATE);
export const CONTENT_RULES_MARKDOWN = fillPlaceholders(guide);
