(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* ---- Event data (IST = UTC+05:30) ---- */
  var EVENTS = {
    muhurtham: {
      title: "சுசீந்திரன் ❖ சபரி ஜோதி – திருமணம்",
      start: "20261214T010000Z", end: "20261214T020000Z",           // 6.30–7.30 AM IST
      place: "ஸ்ரீ குழந்தை வேலாயுத சுவாமி மலைக்கோவில், மங்கலம் ரோடு, திருப்பூர்",
      details: "சுபமுகூர்த்தம்: 14.12.2026 திங்கட்கிழமை காலை 6.30 – 7.30"
    },
    reception: {
      title: "சுசீந்திரன் ❖ சபரி ஜோதி – வரவேற்பு",
      start: "20261214T123000Z", end: "20261214T150000Z",           // 6.00–8.30 PM IST
      place: "G.V. கலையரங்கம், ஏரிப்பாளையம், உடுமலை",
      details: "வரவேற்பு: 14.12.2026 திங்கட்கிழமை மாலை 6.00 – 8.30"
    }
  };
  function gcal(e) {
    return "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(e.title) +
      "&dates=" + e.start + "/" + e.end +
      "&details=" + encodeURIComponent(e.details) +
      "&location=" + encodeURIComponent(e.place) +
      "&ctz=Asia/Kolkata";
  }
  var g1 = document.getElementById("gcal-muhurtham");
  var g2 = document.getElementById("gcal-reception");
  if (g1) g1.href = gcal(EVENTS.muhurtham);
  if (g2) g2.href = gcal(EVENTS.reception);

  /* ---- Countdown to muhurtham ---- */
  var START = Date.parse("2026-12-14T06:30:00+05:30");
  var END = Date.parse("2026-12-14T07:30:00+05:30");
  var el = { d: byId("cd-d"), h: byId("cd-h"), m: byId("cd-m"), s: byId("cd-s") };
  var note = byId("cd-note");
  function byId(id) { return document.getElementById(id); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function tick() {
    var now = Date.now();
    var diff = Math.max(0, START - now);
    var s = Math.floor(diff / 1000);
    el.d.textContent = Math.floor(s / 86400);
    el.h.textContent = pad(Math.floor(s % 86400 / 3600));
    el.m.textContent = pad(Math.floor(s % 3600 / 60));
    el.s.textContent = pad(s % 60);
    if (now >= START && now < END) note.textContent = "சுபமுகூர்த்தம் நடைபெறுகிறது";
    else if (now >= END) note.textContent = "திருமணம் இனிதே நடைபெற்றது · வாழ்த்துகள்!";
    if (now >= END) return clearInterval(timer);
  }
  var timer = setInterval(tick, 1000);
  tick();

  /* ---- Scroll reveal ---- */
  var items = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (n) { n.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (n) { io.observe(n); });
  }

  /* ---- Share ---- */
  var btn = byId("share-btn"), msg = byId("share-msg");
  var shareText = "திருமண அழைப்பிதழ் · K. சுசீந்திரன் MCA., – S. சபரி ஜோதி ME., · 14.12.2026 திங்கட்கிழமை காலை 6.30 – 7.30";
  if (btn) btn.addEventListener("click", function () {
    var url = location.href.split("#")[0];
    if (navigator.share) {
      navigator.share({ title: document.title, text: shareText, url: url }).catch(function () {});
      return;
    }
    var done = function () { msg.textContent = "இணைப்பு நகலெடுக்கப்பட்டது ✓"; };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(shareText + "\n" + url).then(done, function () { wa(url); });
    } else { wa(url); }
  });
  function wa(url) {
    window.open("https://wa.me/?text=" + encodeURIComponent(shareText + "\n" + url), "_blank", "noopener");
  }
})();
