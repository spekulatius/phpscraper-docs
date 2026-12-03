// Cleans page markdown for the llms.txt outputs:
// - converts ::: tip/warning containers (VuePress syntax) into blockquotes
// - turns the <center> setext homepage title into an H1
// - drops the logo/badge HTML block and image-only links and :emoji: shortcodes (outside code fences)
// - turns root-relative links into absolute URLs

const container = /^::: *(tip|warning|danger|info)[^\n]*\n([\s\S]*?)^:::[ \t]*$/gm

const toBlockquote = (_, type, body) => {
    const label = type[0].toUpperCase() + type.slice(1)
    const quoted = body.trim().split('\n').map((line) => (line ? `> ${line}` : '>')).join('\n')

    return `> **${label}:**\n>\n${quoted}\n`
}

export const cleanForLlms = (hostname) => (markdown) => markdown
    .replace(container, toBlockquote)
    .split(/(```[\s\S]*?```)/g)
    .map((part, i) => (i % 2 === 1
        ? part
        : part
            .replace(/<p align="center">[\s\S]*?<\/p>\s*<\/p>/g, '')
            .replace(/<center>(.*?)<\/center>\s*\n=+/g, '# $1')
            .replace(/^<a [^>]*>\s*<img [^>]*>\s*<\/a>[ \t]*$/gm, '')
            .replace(/ ?:[a-z_]+: ?/g, ' ')
            .replace(/\]\((\/[^)\s]*)\)/g, `](${hostname}$1)`)))
    .join('')
    .replace(/\n{3,}/g, '\n\n')

// Alternate-language links for the root llms.txt (the plugin's default links point to non-existing llms.md files)
export const alternateLinks = (hostname) => (pages, { app, allLocales, currentLocale }) => {
    if (!allLocales || currentLocale !== '/') {
        return ''
    }

    const links = Object.entries(app.siteData.locales)
        .filter(([path, { lang }]) => path !== '/' && lang)
        .map(([path, { lang }]) => `- [${lang}](${hostname}${path}llms.txt)`)

    return links.length ? `\n\n## Alternate Language Versions\n\n${links.join('\n')}\n\n` : ''
}
