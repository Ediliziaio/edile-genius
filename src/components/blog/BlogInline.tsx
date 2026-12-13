import { Fragment, type ReactNode } from "react";

// The editorial content mixes Markdown and legacy HTML anchors. Produce React
// nodes in both the static build and the browser; never inject raw markup.
const tokenPattern = /<a\b([^<>]*)>([^<>]*)<\/a>|\[([^\[\]\n]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)|\*\*([^*\n]+)\*\*|<(strong|em)>([^<>]*)<\/\6>|<br\s*\/?>|\n/gi;
const boldClass = "font-semibold text-foreground";
const anchorClass = "font-medium text-primary underline decoration-primary/60 underline-offset-4 break-words hover:decoration-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

function approvedLink(input: string): string | undefined {
  const value = input.trim();
  if (!value || /[\s\\\u0000-\u001f]/.test(value)) return;
  if (/^\/(?!\/)/.test(value) || /^#[^#]/.test(value)) return value;
  if (!/^https?:\/\//i.test(value)) return;
  try {
    const url = new URL(value);
    return url.hostname && !url.username && !url.password ? value : undefined;
  } catch {
    return;
  }
}

function attribute(attrs: string | undefined, name: "href" | "target"): string | undefined {
  const value = attrs?.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i"));
  return (value?.[1] ?? value?.[2])?.replace(/&amp;/g, "&");
}

export default function BlogInline({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let end = 0;
  for (const match of text.matchAll(tokenPattern)) {
    const index = match.index ?? 0;
    if (index > end) nodes.push(text.slice(end, index));
    if (match[2] !== undefined || match[3] !== undefined) {
      const label = match[2] ?? match[3];
      const url = approvedLink((match[4] ?? attribute(match[1], "href")) || "");
      const newTab = attribute(match[1], "target") === "_blank";
      nodes.push(url ? <a key={index} href={url} className={anchorClass} target={newTab ? "_blank" : undefined} rel={newTab ? "noopener noreferrer" : undefined}>{label}</a> : <Fragment key={index}>{label}</Fragment>);
    } else if (match[5] !== undefined || match[6]?.toLowerCase() === "strong") {
      nodes.push(<strong key={index} className={boldClass}>{match[5] ?? match[7]}</strong>);
    } else if (match[6]?.toLowerCase() === "em") {
      nodes.push(<em key={index}>{match[7]}</em>);
    } else {
      nodes.push(<br key={index} />);
    }
    end = index + match[0].length;
  }
  if (end < text.length) nodes.push(text.slice(end));
  return <>{nodes}</>;
}
