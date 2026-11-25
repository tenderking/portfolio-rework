export function parseBlogDate(dateStr?: string): number {
  if (!dateStr) return 0;
  const trimmed = dateStr.trim();

  // Match MM-DD-YYYY (used in existing frontmatter like "09-01-2026", "08-31-2026")
  const mdy = trimmed.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
  if (mdy) {
    const [, month, day, year] = mdy;
    return new Date(Number(year), Number(month) - 1, Number(day)).getTime();
  }

  // Match YYYY-MM-DD (ISO)
  const ymd = trimmed.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (ymd) {
    const [, year, month, day] = ymd;
    return new Date(Number(year), Number(month) - 1, Number(day)).getTime();
  }

  const parsed = Date.parse(trimmed);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function formatBlogDate(dateStr?: string): string {
  const ts = parseBlogDate(dateStr);
  if (!ts) return dateStr || "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(ts));
}

function extractTextFromMinimark(node: unknown): string {
  if (!node) return "";
  if (typeof node === "string") return node;
  if (Array.isArray(node)) {
    // Minimark nodes: [tag, props, ...children]
    if (typeof node[0] === "string" && typeof node[1] === "object" && !Array.isArray(node[1])) {
      return node.slice(2).map(extractTextFromMinimark).join(" ");
    }
    return node.map(extractTextFromMinimark).join(" ");
  }
  if (typeof node === "object") {
    const obj = node as Record<string, unknown>;
    if ("value" in obj) return extractTextFromMinimark(obj.value);
    if ("children" in obj) return extractTextFromMinimark(obj.children);
  }
  return "";
}

export function estimateReadingTime(post: { body?: unknown; description?: string }): number {
  const raw = extractTextFromMinimark(post.body) || post.description || "";
  const words = raw.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
