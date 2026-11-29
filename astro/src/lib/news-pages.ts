import type { NewsItem } from "@/components/mobiflight/news/news-card.astro"

// News items get their own page under /news/, except short-lived partner promotions:
// a page for an expired deal would only be thin, outdated content.
export function hasNewsPage(item: NewsItem): boolean {
  return !item.tags.includes("promo")
}

// "2026-09-28" + "MobiFlight just got FASTER!" -> "2026-09-28-mobiflight-just-got-faster"
export function newsSlug(item: NewsItem): string {
  const title = item.title
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
  return `${item.date}-${title}`
}

export function newsUrl(item: NewsItem): string {
  return `/news/${newsSlug(item)}/`
}

// YouTube video ID from a youtu.be or youtube.com link, for embedding the video on the page
export function youtubeId(url: string | undefined): string | null {
  if (!url) return null
  try {
    const u = new URL(url)
    if (u.hostname === "youtu.be") return u.pathname.slice(1) || null
    if (u.hostname.endsWith("youtube.com")) return u.searchParams.get("v")
  } catch {
    // not a URL
  }
  return null
}
