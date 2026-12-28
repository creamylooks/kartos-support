// The app opens check.html in a small sheet and waits for one message: "token:<token>" or "failed".
// The site key is public. The token is only useful to our own server, once, for a few minutes.
(function () {
  var query = new URLSearchParams(location.search);
  var key = query.get('key') || '';
  function say(text) { if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(text); }
  function failed() { say('failed'); }
  if (!/^[\w-]{10,64}$/.test(key)) { failed(); return; }
  var late = setTimeout(failed, 20000);
  window.checkReady = function () {
    clearTimeout(late);
    window.turnstile.render('#check', {
      sitekey: key,
      action: 'app-sign-in',
      theme: query.get('theme') === 'light' ? 'light' : 'dark',
      callback: function (token) { say('token:' + token); },
      'error-callback': function () { failed(); return true; },
    });
  };
})();
