const measurementId = "G-FRNG59R8BF";
const analyticsPreference = "old-school-adventures-analytics";
const controls = document.querySelector("#analytics-controls");

function getAnalyticsPreference() {
  try {
    return localStorage.getItem(analyticsPreference) === "on";
  } catch {
    return false;
  }
}

function enableAnalytics() {
  if (document.querySelector("#analytics-tag")) return;

  window["ga-disable-" + measurementId] = false;
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }

  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  gtag("js", new Date());
  gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname
  });

  const tag = document.createElement("script");
  tag.id = "analytics-tag";
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  document.head.append(tag);
}

if (location.hostname === "wbailey79.github.io") {
  let analyticsEnabled = getAnalyticsPreference();
  if (analyticsEnabled) enableAnalytics();

  if (controls) {
    const button = controls.querySelector("button");
    const status = controls.querySelector("output");

    function showPreference() {
      button.textContent = analyticsEnabled ? "Turn analytics off" : "Turn analytics on";
      status.textContent = analyticsEnabled ? "Analytics is on." : "Analytics is off.";
    }

    button.addEventListener("click", () => {
      analyticsEnabled = !analyticsEnabled;
      try {
        localStorage.setItem(analyticsPreference, analyticsEnabled ? "on" : "off");
      } catch {
        // The preference still applies to the current page when storage is unavailable.
      }

      if (analyticsEnabled) {
        enableAnalytics();
        window["ga-disable-" + measurementId] = false;
      } else {
        window["ga-disable-" + measurementId] = true;
      }
      showPreference();
    });

    controls.hidden = false;
    showPreference();
  }
}
