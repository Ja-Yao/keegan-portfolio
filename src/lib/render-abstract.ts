import katex from "katex";

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatTextSegment(segment: string): string {
  return escapeHtml(segment)
    .replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\s*\n\s*/g, " ");
}

export function renderAbstractToHtml(raw: string): string {
  const normalized = raw.replace(/^[ \t]+/gm, "").trim();
  if (!normalized) return "";

  const paragraphs = normalized.split(/\n\s*\n+/);
  return paragraphs
    .map((para) => {
      const parts: string[] = [];
      let lastIndex = 0;
      const mathRegex = /\$([^$\n]+?)\$/g;

      for (const match of para.matchAll(mathRegex)) {
        const index = match.index;
        if (index > lastIndex) {
          parts.push(formatTextSegment(para.slice(lastIndex, index)));
        }
        parts.push(
          katex.renderToString(match[1], {
            throwOnError: false,
            strict: "ignore",
          })
        );
        lastIndex = index + match[0].length;
      }

      if (lastIndex < para.length) {
        parts.push(formatTextSegment(para.slice(lastIndex)));
      }

      return `<p>${parts.join("").trim()}</p>`;
    })
    .join("");
}
