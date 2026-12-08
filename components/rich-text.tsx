import Link from 'next/link'

/** Plain content string that may carry inline links: [label](https://…) or [label](/page/). */
export function RichText({ text }: { text: string }) {
  // With two capture groups, split() yields: text, label, url, text, label, url, …
  const parts = text.split(/\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]*)\)/)
  return parts.map((part, i) => {
    if (i % 3 === 0) return part
    if (i % 3 === 2) return null
    const url = parts[i + 1]
    // Internal pages stay in the same tab; next/link also applies the base path.
    return url.startsWith('/') ? (
      <Link key={i} href={url} className="link">
        {part}
      </Link>
    ) : (
      <a key={i} href={url} className="link" target="_blank" rel="noopener noreferrer">
        {part}
      </a>
    )
  })
}
