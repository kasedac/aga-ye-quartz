import { jsx } from "preact/jsx-runtime"

function formatDate(d, locale = "en-US") {
  return d.toLocaleDateString(locale, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  })
}

function classNames(...classes) {
  return classes.filter(Boolean).join(" ")
}

function toValidDate(raw) {
  if (raw instanceof Date) return Number.isNaN(raw.getTime()) ? undefined : raw
  if (typeof raw === "string" || typeof raw === "number") {
    const d = new globalThis.Date(raw)
    return Number.isNaN(d.getTime()) ? undefined : d
  }
  return undefined
}

export function ContentMeta(_userOpts) {
  function ContentMetadata({ cfg, fileData, displayClass }) {
    const text = fileData.text
    if (!text) return null

    const segments = []
    const fm = fileData.frontmatter
    const locale = cfg.locale || "en-US"

    // 1. 投稿日 (aga-ye-quartz priority: date > publishDate > published > created > system)
    const createdDate =
      toValidDate(fm?.date) ??
      toValidDate(fm?.publishDate) ??
      toValidDate(fm?.published) ??
      toValidDate(fm?.created) ??
      toValidDate(fileData.dates?.created)

    // 2. 更新日 (Hugo-style priority: updated > lastmod > createdDate > system)
    const modifiedDate =
      toValidDate(fm?.updated) ??
      toValidDate(fm?.lastmod) ??
      createdDate ??
      toValidDate(fileData.dates?.modified)

    if (createdDate) {
      segments.push(`投稿: ${formatDate(createdDate, locale)}`)
    }

    if (modifiedDate && createdDate && modifiedDate.getTime() > createdDate.getTime()) {
      segments.push(`更新: ${formatDate(modifiedDate, locale)}`)
    }

    return jsx("p", {
      class: classNames(displayClass, "content-meta"),
      children: segments.join(" , "),
    })
  }

  ContentMetadata.css = `.content-meta {
  margin-top: 0;
  color: var(--gray);
}
`

  return ContentMetadata
}

export default ContentMeta
