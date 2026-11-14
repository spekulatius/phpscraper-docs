export default {
    selectLanguageText: '🌍',
    selectLanguageName: 'Tiếng Việt',
    selectLanguageAriaLabel: 'Ngôn ngữ',
    editLinkText: 'Chỉnh sửa trang này trên GitHub',
    lastUpdatedText: 'Cập nhật lần cuối',
    sidebar: [
        {
            text: '<head>',
            collapsible: false,
            children: [
                '/vi/examples/scrape-website-title',
                '/vi/examples/scrape-header-tags',
                '/vi/examples/scrape-meta-tags',
                '/vi/examples/scrape-social-media-meta-tags',
            ],
        },
        {
            text: '<body>',
            collapsible: false,
            children: [
                '/vi/examples/headings',
                '/vi/examples/outline',
                '/vi/examples/paragraphs',
                '/vi/examples/lists',
                '/vi/examples/extract-keywords',
                '/vi/examples/scrape-images',
                '/vi/examples/scrape-links',
                '/vi/examples/navigation',
            ],
        },
        // {
        //     text: 'APIs',
        //     collapsible: false,
        //     children: [
        //         'apis/alibaba',
        //         'apis/amazon',
        //         'apis/facebook',
        //         'apis/etsy',
        //         'apis/instagram',
        //         'apis/linkedin',
        //         'apis/target',
        //         'apis/tiktok',
        //         'apis/walmart',
        //         'apis/zalando',
        //     ],
        // },
        {
            text: 'MISC',
            collapsible: false,
            children: [
                '/vi/misc/sponsors',
                '/vi/misc/tutorials',
                '/vi/misc/show-case',
                '/vi/misc/support',
            ],
        },
    ]
}
