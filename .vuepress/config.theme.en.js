export default {
    selectLanguageText: '🌍',
    selectLanguageName: 'English',
    selectLanguageAriaLabel: 'Languages',
    editLinkText: 'Edit this page on GitHub',
    lastUpdatedText: 'Last updated',
    sidebar: [
        {
            text: '<head>',
            collapsible: false,
            children: [
                '/examples/scrape-website-title',
                '/examples/scrape-header-tags',
                '/examples/scrape-meta-tags',
                '/examples/scrape-social-media-meta-tags',
                '/examples/scrape-feeds',
                '/examples/parse-csv-json-and-xml-files',
            ],
        },
        {
            text: '<body>',
            collapsible: false,
            children: [
                '/examples/headings',
                '/examples/outline',
                '/examples/paragraphs',
                '/examples/lists',
                '/examples/extract-keywords',
                '/examples/scrape-images',
                '/examples/scrape-links',
                '/examples/navigation',
                '/examples/custom-selectors',
            ],
        },
        {
            text: 'APIs',
            collapsible: false,
            children: [
                '/apis/alibaba',
                '/apis/amazon',
                '/apis/facebook',
                '/apis/etsy',
                '/apis/instagram',
                '/apis/linkedin',
                '/apis/target',
                '/apis/tiktok',
                '/apis/walmart',
                '/apis/zalando',
            ],
        },
        {
            text: 'MISC',
            collapsible: false,
            children: [
                '/misc/sponsors',
                '/misc/tutorials',
                '/misc/show-case',
                '/misc/support',
            ],
        },
    ]
}
