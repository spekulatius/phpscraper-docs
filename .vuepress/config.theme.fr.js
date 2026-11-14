export default {
    selectLanguageText: '🌍',
    selectLanguageName: 'Français',
    selectLanguageAriaLabel: 'Langues',
    editLinkText: 'Modifier cette page sur GitHub',
    lastUpdatedText: 'Dernière mise à jour',
    sidebar: [
        {
            text: '<head>',
            collapsible: false,
            children: [
                '/fr/examples/scrape-website-title',
                '/fr/examples/scrape-header-tags',
                '/fr/examples/scrape-meta-tags',
                '/fr/examples/scrape-social-media-meta-tags',
            ],
        },
        {
            text: '<body>',
            collapsible: false,
            children: [
                '/fr/examples/headings',
                '/fr/examples/outline',
                '/fr/examples/paragraphs',
                '/fr/examples/lists',
                '/fr/examples/extract-keywords',
                '/fr/examples/scrape-images',
                '/fr/examples/scrape-links',
                '/fr/examples/navigation',
            ],
        },
        {
            text: 'APIs',
            collapsible: false,
            children: [
                '/fr/apis/alibaba',
                '/fr/apis/amazon',
                '/fr/apis/facebook',
                '/fr/apis/etsy',
                '/fr/apis/instagram',
                '/fr/apis/linkedin',
                '/fr/apis/target',
                '/fr/apis/tiktok',
                '/fr/apis/walmart',
                '/fr/apis/zalando',
            ],
        },
        {
            text: 'MISC',
            collapsible: false,
            children: [
                '/fr/misc/sponsors',
                '/fr/misc/tutorials',
                '/fr/misc/show-case',
                '/fr/misc/support',
            ],
        },
    ]
}
