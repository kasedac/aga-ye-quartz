export function HugoDate(_userOpts) {
  return {
    name: "HugoDate",
    markdownPlugins() {
      return [
        () => (_tree, file) => {
          const fm = file.data.frontmatter
          if (!fm) return

          // Prioritize Hugo-style `date` over Obsidian `created` (matches v4 commit 8dbf1d6)
          if (fm.date !== undefined && fm.date !== null && fm.date !== "") {
            fm.created = fm.date
          }

          // Ignore boolean `published` (matches v4 commit 3ddb1ba) so created-modified-date won't warn
          if (typeof fm.published === "boolean") {
            const fallback = fm.publishDate ?? fm.date
            if (fallback !== undefined && fallback !== null && fallback !== "") {
              fm.published = fallback
            } else {
              delete fm.published
            }
          }
        },
      ]
    },
  }
}

export default HugoDate
