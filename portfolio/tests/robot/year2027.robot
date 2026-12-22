*** Settings ***
Documentation       The 2027 page: kakizome, verses, garden, sampler and the dango stamp card.
Resource            resources/common.resource
Suite Setup         Start Browser
Suite Teardown      Close Browser    ALL
Test Teardown       Close Context


*** Test Cases ***
The Teapot In The Nav Opens The 2027 Page
    [Tags]    smoke    year
    Open Site
    Hide Bubbles
    Get Attribute    .rice-year    href    ==    /2027
    Click    .rice-year
    Get Url    ==    ${BASE_URL}/2027
    Text Should Contain    h1    2027

Kakizome, Verses And Every Section Are There
    [Tags]    smoke    year
    Open Site    /2027
    Get Element Count    .kakizome-stroke    ==    12
    Get Element Count    .verse    ==    3
    Text Should Contain    .verses    Psalm 16:11
    Get Element Count    .plant    ==    4
    Get Element Count    .sampler-row    ==    7
    Get Element Count    .wish-skewer    ==    9
    Get Element Count    .stamp-slot    ==    27
    Get Element Count    .noren-panel    ==    3
    # Bible study is one book a quarter
    Get Element Count    .sampler-row >> nth=6 >> .stitch    ==    4

Watering A Pot Rains On It
    [Tags]    year
    Open Site    /2027
    Scroll To    .garden
    Click    .plant-btn >> nth=0
    Get Element Count    .plant-drop    >    0

The Stamp Count Matches The Hanko On The Card
    [Tags]    year
    Open Site    /2027
    ${stamped}=    Get Element Count    .stamp-hanko
    ${count}=    Get Text    .stamp-card-count
    Should Start With    ${count}    ${stamped} /

The 2027 Page In Japanese
    [Tags]    year    i18n
    Open Site    /2027
    Hide Bubbles
    Click    .lang-switch >> text=日本語
    Get Url    ==    ${BASE_URL}/ja/2027
    Get Attribute    html    lang    ==    ja
    Text Should Contain    .kakizome-word    よろこび
    Text Should Contain    .verses    詩篇 16:11
    Text Should Contain    .year-credit    新改訳2017

The 2027 Page Is In The Sitemap
    [Tags]    seo    year
    Open Site
    ${xml}=    Evaluate JavaScript    ${None}    async () => (await fetch("/sitemap.xml")).text()
    Should Contain    ${xml}    <loc>https://www.kristinecodes.dev/2027</loc>
    Should Contain    ${xml}    <loc>https://www.kristinecodes.dev/ja/2027</loc>
