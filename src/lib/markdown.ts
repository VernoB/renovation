function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function inline(value: string) {
  return escapeHtml(value)
    .replace(/\[([^\]]+)\]\((\/[^)\s]+|https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

export function renderMarkdown(source: string) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const html: string[] = [];
  let list: "ul" | "ol" | null = null;

  const closeList = () => {
    if (list) { html.push(`</${list}>`); list = null; }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) { closeList(); continue; }
    if (line.startsWith("### ")) { closeList(); html.push(`<h3>${inline(line.slice(4))}</h3>`); continue; }
    if (line.startsWith("## ")) { closeList(); html.push(`<h2>${inline(line.slice(3))}</h2>`); continue; }
    if (line.startsWith("# ")) { closeList(); html.push(`<h2>${inline(line.slice(2))}</h2>`); continue; }
    if (/^[-*] /.test(line)) {
      if (list !== "ul") { closeList(); html.push("<ul>"); list = "ul"; }
      html.push(`<li>${inline(line.slice(2))}</li>`);
      continue;
    }
    if (/^\d+\. /.test(line)) {
      if (list !== "ol") { closeList(); html.push("<ol>"); list = "ol"; }
      html.push(`<li>${inline(line.replace(/^\d+\. /, ""))}</li>`);
      continue;
    }
    closeList();
    html.push(`<p>${inline(line)}</p>`);
  }
  closeList();
  return html.join("\n");
}

export function parseFrontmatter(raw: string) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {} as Record<string, unknown>, content: raw };
  const data: Record<string, unknown> = {};
  const lines = match[1].split("\n");
  let currentList: string | null = null;
  let currentFaq: Record<string, string> | null = null;
  const faqs: { question: string; answer: string }[] = [];

  const pushFaq = () => {
    if (currentFaq?.question && currentFaq.answer) faqs.push({ question: currentFaq.question, answer: currentFaq.answer });
    currentFaq = null;
  };

  for (const line of lines) {
    if (currentList === "faqs") {
      const item = line.match(/^\s+-\s+question:\s*(.*)$/);
      if (item) { pushFaq(); currentFaq = { question: unquote(item[1]), answer: "" }; continue; }
      const answer = line.match(/^\s+answer:\s*(.*)$/);
      if (answer && currentFaq) { currentFaq.answer = unquote(answer[1]); continue; }
    }
    if (currentList === "keywords") {
      const item = line.match(/^\s+-\s+(.*)$/);
      if (item) {
        const list = (data.keywords as string[]) ?? [];
        list.push(unquote(item[1]));
        data.keywords = list;
        continue;
      }
    }
    const pair = line.match(/^([A-Za-z][A-Za-z0-9_]*):\s*(.*)$/);
    if (!pair) continue;
    pushFaq();
    currentList = null;
    const [, key, value] = pair;
    if (key === "faqs" && !value) { currentList = "faqs"; data.faqs = faqs; continue; }
    if (key === "keywords" && !value) { currentList = "keywords"; data.keywords = []; continue; }
    if (key === "keywords" && value.startsWith("[")) {
      data.keywords = value.replace(/^\[/, "").replace(/\]$/, "").split(",").map((item) => unquote(item.trim())).filter(Boolean);
      continue;
    }
    data[key] = unquote(value);
  }
  pushFaq();
  if (faqs.length) data.faqs = faqs;
  return { data, content: match[2].trim() };
}

function unquote(value: string) {
  const trimmed = value.trim();
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) return trimmed.slice(1, -1);
  return trimmed;
}
