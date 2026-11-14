export default {
    selectLanguageText: '🌍',
    selectLanguageName: 'Deutsch',
    selectLanguageAriaLabel: 'Sprachen',
    editLinkText: 'Diese Seite auf GitHub bearbeiten',
    lastUpdatedText: 'Zuletzt aktualisiert',
    sidebar: [
        {
            text: '<head>',
            collapsible: false,
            children: [
                '/de/examples/scrape-website-title',
                '/de/examples/scrape-header-tags',
                '/de/examples/scrape-meta-tags',
                '/de/examples/scrape-social-media-meta-tags',
            ],
        },
        {
            text: '<body>',
            collapsible: false,
            children: [
                '/de/examples/headings',
                '/de/examples/outline',
                '/de/examples/paragraphs',
                '/de/examples/lists',
                '/de/examples/extract-keywords',
                '/de/examples/scrape-images',
                '/de/examples/scrape-links',
                '/de/examples/navigation',
            ],
        },
        {
            text: 'APIs',
            collapsible: false,
            children: [
                '/de/apis/alibaba',
                '/de/apis/amazon',
                '/de/apis/facebook',
                '/de/apis/etsy',
                '/de/apis/instagram',
                '/de/apis/linkedin',
                '/de/apis/target',
                '/de/apis/tiktok',
                '/de/apis/walmart',
                '/de/apis/zalando',
            ],
        },
        {
            text: 'usw',
            collapsible: false,
            children: [
                '/de/misc/sponsors',
                '/de/misc/tutorials',
                '/de/misc/show-case',
                '/de/misc/support',
            ],
        },
    ]
}
