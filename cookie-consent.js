{\rtf1\ansi\ansicpg1250\cocoartf2870
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fmodern\fcharset0 Courier;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue0;}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c0;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs26 \cf0 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 \
/* TD-PHOTO \'97 COOKIE CONSENT + GA4 */\
(() => \{\
    "use strict";\
\
    const STORAGE_KEY = "td_photo_cookie_consent";\
    const CONSENT_DAYS = 180;\
    const GA_ID = "G-G759H24X2F";\
    const WIDGET_ID = "68ab99fe-8dc1-430f-a949-ea94bf1766e1";\
\
    const banner = document.getElementById("tdCookie");\
    const manageButton = document.getElementById("tdCookieManage");\
\
    if (!banner || !manageButton) return;\
\
    const settings = document.getElementById("tdCookieSettings");\
    const analyticsInput = document.getElementById("tdCookieAnalytics");\
    const externalInput = document.getElementById("tdCookieExternal");\
\
    let analyticsLoaded = false;\
    let widgetLoaded = false;\
\
    function readConsent() \{\
        try \{\
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));\
\
            if (!saved || !saved.date) return null;\
\
            const age = Date.now() - saved.date;\
\
            if (age > CONSENT_DAYS * 24 * 60 * 60 * 1000) \{\
                localStorage.removeItem(STORAGE_KEY);\
                return null;\
            \}\
\
            return saved;\
        \} catch \{\
            return null;\
        \}\
    \}\
\
    function saveConsent(analytics, external) \{\
        const consent = \{\
            necessary: true,\
            analytics: Boolean(analytics),\
            external: Boolean(external),\
            date: Date.now()\
        \};\
\
        localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));\
        return consent;\
    \}\
\
    function loadAnalytics() \{\
        if (analyticsLoaded) return;\
        analyticsLoaded = true;\
\
        window.dataLayer = window.dataLayer || [];\
\
        function gtag() \{\
            window.dataLayer.push(arguments);\
        \}\
\
        window.gtag = gtag;\
\
        gtag("consent", "default", \{\
            analytics_storage: "denied",\
            ad_storage: "denied",\
            ad_user_data: "denied",\
            ad_personalization: "denied"\
        \});\
\
        gtag("consent", "update", \{\
            analytics_storage: "granted"\
        \});\
\
        const script = document.createElement("script");\
        script.async = true;\
        script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;\
        document.head.appendChild(script);\
\
        gtag("js", new Date());\
        gtag("config", GA_ID);\
    \}\
\
    function loadExternalWidget() \{\
        if (widgetLoaded) return;\
\
        const widgetContainer = document.querySelector(\
            '[data-review-widget="' + WIDGET_ID + '"]'\
        );\
\
        if (!widgetContainer) return;\
\
        widgetLoaded = true;\
\
        const script = document.createElement("script");\
        script.src = "https://app.wewidget.app/widget.js";\
        script.async = true;\
        script.dataset.widgetId = WIDGET_ID;\
        document.body.appendChild(script);\
    \}\
\
    function applyConsent(consent) \{\
        if (consent.analytics) loadAnalytics();\
        if (consent.external) loadExternalWidget();\
    \}\
\
    function showBanner() \{\
        banner.classList.add("is-visible");\
        manageButton.classList.remove("is-visible");\
    \}\
\
    function hideBanner() \{\
        banner.classList.remove("is-visible");\
        manageButton.classList.add("is-visible");\
    \}\
\
    function openSettings() \{\
        settings.classList.add("is-open");\
\
        const saved = readConsent();\
        analyticsInput.checked = Boolean(saved && saved.analytics);\
        externalInput.checked = Boolean(saved && saved.external);\
\
        showBanner();\
    \}\
\
    function acceptAll() \{\
        saveConsent(true, true);\
        location.reload();\
    \}\
\
    function rejectOptional() \{\
        saveConsent(false, false);\
        location.reload();\
    \}\
\
    function saveSettings() \{\
        saveConsent(\
            analyticsInput.checked,\
            externalInput.checked\
        );\
\
        location.reload();\
    \}\
\
    document.getElementById("tdCookieAccept").addEventListener("click", acceptAll);\
    document.getElementById("tdCookieReject").addEventListener("click", rejectOptional);\
    document.getElementById("tdCookieSettingsButton").addEventListener("click", openSettings);\
    document.getElementById("tdCookieSave").addEventListener("click", saveSettings);\
    manageButton.addEventListener("click", openSettings);\
\
    const existingConsent = readConsent();\
\
    if (existingConsent) \{\
        hideBanner();\
        applyConsent(existingConsent);\
    \} else \{\
        showBanner();\
    \}\
\
    window.TDConsent = \{\
        hasCategory(category) \{\
            const consent = readConsent();\
            return Boolean(consent && consent[category]);\
        \},\
        openSettings\
    \};\
\})();\
}