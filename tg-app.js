/* Telegram Mini App integration — shared by all pages.
   Does nothing when the page is opened outside Telegram. */
(function () {
  var tg = window.Telegram && window.Telegram.WebApp;
  if (!tg || !tg.initData) return; // regular browser: leave the page as it is

  var root = document.documentElement;
  root.classList.add("in-tg");
  try { tg.ready(); tg.expand(); } catch (e) {}

  var ver = function (v) { try { return tg.isVersionAtLeast(v); } catch (e) { return false; } };

  /* --- theme: follow the user's Telegram light/dark setting --- */
  function toHex(rgb) {
    var m = String(rgb).match(/\d+/g);
    if (!m || m.length < 3) return null;
    return "#" + m.slice(0, 3).map(function (x) { return ("0" + (+x).toString(16)).slice(-2); }).join("");
  }
  function theme() {
    root.dataset.theme = tg.colorScheme === "dark" ? "dark" : "light";
    if (!document.body) return;
    var hex = toHex(getComputedStyle(document.body).backgroundColor);
    if (!hex) return;
    try { if (ver("6.1")) { tg.setHeaderColor(hex); tg.setBackgroundColor(hex); } } catch (e) {}
    try { if (ver("7.10")) tg.setBottomBarColor(hex); } catch (e) {}
  }
  root.dataset.theme = tg.colorScheme === "dark" ? "dark" : "light";
  document.addEventListener("DOMContentLoaded", theme);
  try { tg.onEvent("themeChanged", theme); } catch (e) {}

  /* --- scrolling inside the page should not close the app --- */
  try { if (ver("7.7")) tg.disableVerticalSwipes(); } catch (e) {}

  /* --- back button on guide pages returns to the start page --- */
  if (root.dataset.page !== "home" && ver("6.1")) {
    try {
      tg.BackButton.show();
      tg.BackButton.onClick(function () { location.href = "index.html"; });
    } catch (e) {}
  }

  /* --- external links open in the browser, not inside the app --- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var h = a.getAttribute("href");
    if (/^https?:/i.test(h)) { e.preventDefault(); try { tg.openLink(h); } catch (x) { location.href = h; } }
  });

  /* --- light haptic tick on checkboxes --- */
  document.addEventListener("change", function (e) {
    if (e.target && e.target.type === "checkbox") { try { tg.HapticFeedback.selectionChanged(); } catch (x) {} }
  });

  /* --- sync saved answers through Telegram CloudStorage (per user, per bot) --- */
  var cs = tg.CloudStorage;
  if (!cs || !ver("6.9")) return;
  var PFX = /^(g2_|pp_)/;
  var orig = Storage.prototype.setItem;
  var local;
  try { local = window.localStorage; } catch (e) { local = null; }

  // mirror every save of our keys to the cloud
  Storage.prototype.setItem = function (k, v) {
    orig.call(this, k, v);
    if (this === local && PFX.test(k) && String(v).length <= 4096) {
      try { cs.setItem(k, String(v), function () {}); } catch (e) {}
    }
  };

  // on open: pull the cloud copy; if it differs, apply it and reload once
  try {
    cs.getKeys(function (err, keys) {
      if (err || !keys) return;
      keys = keys.filter(function (k) { return PFX.test(k); });
      if (!keys.length) {
        // first run on this account: push what this device already has
        if (!local) return;
        for (var i = 0; i < local.length; i++) {
          var k = local.key(i);
          if (PFX.test(k)) { var v = local.getItem(k); if (v && v.length <= 4096) cs.setItem(k, v, function () {}); }
        }
        return;
      }
      cs.getItems(keys, function (err2, vals) {
        if (err2 || !vals || !local) return;
        var changed = false;
        keys.forEach(function (k) {
          var v = vals[k];
          if (v != null && v !== "" && local.getItem(k) !== v) { orig.call(local, k, v); changed = true; }
        });
        var flag = null;
        try { flag = sessionStorage.getItem("tg_synced"); } catch (e) {}
        if (changed && !flag) {
          try { sessionStorage.setItem("tg_synced", "1"); } catch (e) {}
          location.reload();
        }
      });
    });
  } catch (e) {}
})();
