
/* TD-PHOTO — COOKIE CONSENT + GA4 */
(() => {
    "use strict";

    const STORAGE_KEY = "td_photo_cookie_consent";
    const CONSENT_DAYS = 180;
    const GA_ID = "G-G759H24X2F";

    const banner = document.getElementById("tdCookie");
    const manageButton = document.getElementById("tdCookieManage");

    if (!banner || !manageButton) return;

    const settings = document.getElementById("tdCookieSettings");
    const analyticsInput = document.getElementById("tdCookieAnalytics");

    let analyticsLoaded = false;

    function readConsent() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

            if (!saved || !saved.date) return null;

            if (Date.now() - saved.date > CONSENT_DAYS * 86400000) {
                localStorage.removeItem(STORAGE_KEY);
                return null;
            }

            return saved;
        } catch {
            return null;
        }
    }

    function saveConsent(analytics) {
        const consent = {
            necessary: true,
            analytics: Boolean(analytics),
            date: Date.now()
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    }

    function loadAnalytics() {
        if (analyticsLoaded) return;
        analyticsLoaded = true;

        window.dataLayer = window.dataLayer || [];

        function gtag() {
            window.dataLayer.push(arguments);
        }

        window.gtag = gtag;

        gtag("consent", "default", {
            analytics_storage: "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied"
        });

        gtag("consent", "update", {
            analytics_storage: "granted"
        });

        const script = document.createElement("script");
        script.async = true;
        script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
        document.head.appendChild(script);

        gtag("js", new Date());
        gtag("config", GA_ID);
    }

    function showBanner() {
        banner.classList.add("is-visible");
        manageButton.classList.remove("is-visible");
    }

    function hideBanner() {
        banner.classList.remove("is-visible");
        manageButton.classList.add("is-visible");
    }

    function openSettings() {
        settings.classList.add("is-open");

        const saved = readConsent();
        analyticsInput.checked = Boolean(saved && saved.analytics);

        showBanner();
    }

    function acceptAll() {
        saveConsent(true);
        location.reload();
    }

    function rejectOptional() {
        saveConsent(false);
        location.reload();
    }

    function saveSettings() {
        saveConsent(analyticsInput.checked);
        location.reload();
    }

    document.getElementById("tdCookieAccept").addEventListener("click", acceptAll);
    document.getElementById("tdCookieReject").addEventListener("click", rejectOptional);
    document.getElementById("tdCookieSettingsButton").addEventListener("click", openSettings);
    document.getElementById("tdCookieSave").addEventListener("click", saveSettings);
    manageButton.addEventListener("click", openSettings);

    const existingConsent = readConsent();

    if (existingConsent) {
        hideBanner();

        if (existingConsent.analytics) {
            loadAnalytics();
        }
    } else {
        showBanner();
    }

    window.TDConsent = {
        hasCategory(category) {
            const consent = readConsent();
            return Boolean(consent && consent[category]);
        },
        openSettings
    };
})();
