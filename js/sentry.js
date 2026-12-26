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
    // Also: MBPreDownloadAndroidInterface and MinnalScroll come from Android browsers' own injected scripts, and
    // "Object Not Found Matching Id" from link-scanning bots (Outlook Safe Links) (STUDYFOX-WEB-S/R/W).
    ignoreErrors: [/WebViewJavascriptBridge/, /Java bridge method invocation error/, /MBPreDownloadAndroidInterface/, /MinnalScroll/, /Object Not Found Matching Id/],
    beforeSend: function (event, hint) {
      var ex = hint && hint.originalException;
      var msg = String((ex && (ex.message || ex)) || '');
      // A crypto wallet browser extension rejecting with { code: 4001 } (STUDYFOX-WEB-P), and a screenshot or reader
      // extension failing to copy the page's logo (STUDYFOX-WEB-V). Neither comes from StudyFox code.
      if (/wallet must has at least one account|^Unable to load image data:/.test(msg)) return null;
      // Every frame is "<anonymous>": a script that an app or extension injected into the page, never one of
      // StudyFox's own files (those have a file name). SnapTube's in-app browser (STUDYFOX-WEB-Y), obfuscated
      // extension code (STUDYFOX-WEB-N), and similar (STUDYFOX-WEB-X, STUDYFOX-WEB-10).
      var values = (event.exception && event.exception.values) || [];
      var frames = values.length ? ((values[values.length - 1].stacktrace || {}).frames || []) : [];
      if (frames.length && frames.every(function (f) { return !f.filename || f.filename === '<anonymous>'; })) return null;
      return event;
    },
  });
})();
