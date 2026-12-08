// Error monitoring with Sentry (project studyfox-web). Loaded with `defer` from index.html right after the Sentry
// CDN bundle and before js/app.js, so it starts before the app code runs. The DSN is public by design: it only
// lets the browser send events. Student text and media are masked in Session Replay, and no personal data is sent.
(function () {
  if (!window.Sentry) return; // CDN blocked (ad blocker, offline): the site runs without monitoring.
  var prod = location.hostname === 'studyfox.org' || location.hostname === 'www.studyfox.org';
  window.Sentry.init({
    dsn: 'https://30f1e2355ccc744395472fa013f813e0@o4512546004533248.ingest.us.sentry.io/4512546011545600',
    environment: prod ? 'production' : 'development',
    sendDefaultPii: false,
    integrations: [
      window.Sentry.browserTracingIntegration(),
      window.Sentry.replayIntegration({ maskAllText: true, blockAllMedia: true }),
    ],
    // Every trace locally so a test shows up; a tenth of page loads in production.
    tracesSampleRate: prod ? 0.1 : 1.0,
    tracePropagationTargets: [/^\//],
    // Replays are only kept for sessions that hit an error.
    replaysSessionSampleRate: 0,
    replaysOnErrorSampleRate: 1.0,
    enableLogs: true,
    // Injected by in-app browsers' native bridges (Android WebViews, some iOS apps), not StudyFox code (STUDYFOX-WEB-K/G).
    ignoreErrors: [/WebViewJavascriptBridge/, /Java bridge method invocation error/],
  });
})();
