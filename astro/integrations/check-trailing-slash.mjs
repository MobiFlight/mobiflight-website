// @ts-check
import { readdir, readFile } from "node:fs/promises"
import { join, relative } from "node:path"
import { fileURLToPath } from "node:url"

/**
 * Fails the build when a page links to an internal page without a trailing slash (`/download`).
 * Pages are served with one (`trailingSlash: "always"`, like docs and shop), so such a link costs a redirect.
 * Files (`/feed/x.png`), redirect routes from staticwebapp.config.json (`/discord`) and the paths in
 * `ignore` are skipped.
 * It checks the built HTML, so links from .astro pages, Markdown and data files are all covered,
 * as well as absolute URLs in meta tags and structured data (JSON-LD).
 *
 * @param {{ site: string, ignore?: string[] }} options
 * @returns {import("astro").AstroIntegration}
 */
export default function checkTrailingSlash({ site, ignore = [] }) {
  const origin = new URL(site).origin
  const skip = new Set(ignore)

  return {
    name: "check-trailing-slash",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const root = fileURLToPath(dir)
        const config = JSON.parse(await readFile(new URL("../staticwebapp.config.json", import.meta.url), "utf8"))
        for (const route of config.routes ?? []) if (route.redirect) skip.add(route.route)
        const problems = []

        for (const file of await htmlFiles(root)) {
          const html = await readFile(file, "utf8")
          const links = new Set([
            // href="/download", href="https://mobiflight.com/download"
            ...[...html.matchAll(/\shref="([^"]*)"/g)].map((m) => m[1]),
            // absolute URLs anywhere else, e.g. in meta tags and JSON-LD
            ...html.match(new RegExp(`${escape(origin)}/[^"'\\s<>)]*`, "g")) ?? [],
          ])
          for (const href of links) {
            let url
            try {
              url = new URL(href, origin + "/")
            } catch {
              continue
            }
            if (url.origin !== origin || skip.has(url.pathname)) continue
            const last = url.pathname.split("/").pop() ?? ""
            if (last !== "" && !last.includes(".")) {
              problems.push(`${relative(root, file)}: ${href}`)
            }
          }
        }

        if (problems.length > 0) {
          throw new Error(
            `${problems.length} internal link(s) without a trailing slash. Add it, e.g. /download → /download/:\n  ` +
              problems.join("\n  "),
          )
        }
        logger.info("All internal links end with a trailing slash")
      },
    },
  }
}

/** @param {string} dir @returns {Promise<string[]>} */
async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true })
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
    .map((entry) => join(entry.parentPath, entry.name))
}

/** @param {string} text */
function escape(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}
