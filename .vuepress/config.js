import { viteBundler } from '@vuepress/bundler-vite'
import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'
import { llmsPlugin } from '@vuepress/plugin-llms'
import { pwaPlugin } from '@vuepress/plugin-pwa'
import { seoPlugin } from '@vuepress/plugin-seo'
import { sitemapPlugin } from '@vuepress/plugin-sitemap'
import { umamiAnalyticsPlugin } from '@vuepress/plugin-umami-analytics'

import { alternateLinks, cleanForLlms } from './llms.js'
import en from './config.theme.en.js'
import de from './config.theme.de.js'
import es from './config.theme.es.js'
import fr from './config.theme.fr.js'
import vi from './config.theme.vi.js'

const hostname = 'https://phpscraper.de'

// Used for og:image when a page has no `image` in its frontmatter (old social-share fallback image)
const fallBackImage = 'https://api.imageee.com/bold?text=PHP%20Scraper:%20Bringing%20Simplicity%20back%20to'
    + '%20Scraping%20and%20Crawling&bg_image=https://images.unsplash.com/photo-1542762933-ab3502717ce7'

export default defineUserConfig({
    dest: 'dist/',
    title: 'PHP Scraper: a web scraping utility for PHP',
    description: 'PHP Scraper is bringing simplicity back to scraping and crawling websites with PHP.',

    // Web Monetization
    head: [
        ['meta', { name: 'monetization', content: '$ilp.uphold.com/DrRw6MnEEqBB' }],
    ],

    // The v1 `image` frontmatter is read by @vuepress/plugin-seo as `banner`
    extendsPage: (page) => {
        if (page.frontmatter.image && !page.frontmatter.banner) {
            page.frontmatter.banner = page.frontmatter.image
        }
    },

    bundler: viteBundler(),
    shouldPrefetch: false,

    plugins: [
        seoPlugin({
            hostname,
            canonical: (page) => hostname + page.path,
            fallBackImage,
            twitterID: 'spekulatius1984',
        }),
        sitemapPlugin({ hostname, changefreq: 'monthly' }),
        umamiAnalyticsPlugin({
            link: 'https://u.peterthaleikis.com/script.js',
            id: '5ee0a886-020d-4fd9-99f1-201ef2691cf6',
        }),
        llmsPlugin({
            domain: hostname,
            locale: 'all',
            llmsTxt: true,
            llmsFullTxt: true,
            llmsPageTxt: true,
            stripHTML: false,
            transformMarkdown: cleanForLlms(hostname),
            llmsTxtTemplateGetter: { alternateLinks: alternateLinks(hostname) },
        }),
        pwaPlugin({}),
    ],

    locales: {
        '/': {
            lang: 'en-US',
            title: 'PHP Scraper: Bringing Simplicity back to Scraping and Crawling',
            description: 'PHP Scraper is providing a fuss-free way to scrape and crawl websites using PHP.',
        },
        '/de/': {
            lang: 'de',
            title: 'PHP Scraper: Scraping und Crawling einfach gemacht',
            description: 'PHP Scraper: Scraping, Crawling und Daten Sammeln einfach gemacht.',
        },
        '/es/': {
            lang: 'es',
            title: 'PHP Scraper: La simplicidad en el scraping y el crawling',
            description:
                'PHP Scraper proporciona una forma más sencilla de obtener y analizar sitios web utilizando PHP.',
        },
        '/fr/': {
            lang: 'fr',
            title: 'PHP Scraper: Simplifier les opérations de scraping et de crawling',
            description:
                'PHP Scraper offre un moyen plus simple de récupérer et d\'analyser des sites web en utilisant PHP.',
        },
        '/vi/': {
            lang: 'vi',
            title: 'PHP Scraper: Đưa sự đơn giản trở lại Thu thập và Cào',
            description:
                'PHP Scraper đang cung cấp một cách dễ dàng phân tích và thu thập dữ liệu các trang web bằng PHP.',
        },
    },

    theme: defaultTheme({
        repo: 'spekulatius/phpscraper',
        docsRepo: 'spekulatius/phpscraper-docs',
        docsBranch: 'master',
        editLink: true,
        locales: {
            '/': en,
            '/de/': de,
            '/es/': es,
            '/fr/': fr,
            '/vi/': vi,
        },
    }),
})
