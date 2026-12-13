/* New Cairo (التجمع الخامس) court-roll entries added on the owner's request.
   Kept in a separate file so the main dataset in courts.js stays untouched;
   these three records can be folded into COURTS in courts.js at any time. */
(function () {
  if (typeof COURTS === 'undefined') return;
  var anchor = 'جنح القاهرة الجديدة – اجندة جلسات جنح القاهرة الجديدة';
  var cards = [
  {
    "c": 1,
    "n": "رول محكمة القاهرة الجديدة الابتدائية و جزئياتها (مدني كلي وجزئي)",
    "u": "https://drive.google.com/drive/folders/1uGXKhBdfCYzXZctYxoqjGM2GWP_TVFag?usp=sharing",
    "s": 45,
    "q": "/qRU5sv8EIGtWpButD1eJLt1P1zENduk6PhzrsFvLHHhB/qqqqqv4B2vGKwAV9Jv3RduL7/oCAtXgoJ5ZEtxYYmVsZOmfKe8Wn5uJmxSF0rEwepqQiSVW11jbokRtLFDxSGx5h+xtG7n5Bfp89U9Ywf8yPy2+WRR3GRkdqq7Ksbq+RY1EiUYP+jf2b/fDCAIjdRCht2XYSSLTtQVjyw3bcNuKUYypsREpMobvaP+ZA6vMKUT/kj8aVhQq0JOZOPCiMQuM/LyZBV08amqHPua+IB9tGCcZ/sIalIqkFHdETUQukaPsu+N1YmHLnZujwEJ5v8FQCelGw/kapvQ+QA="
  },
  {
    "c": 1,
    "n": "رول اسرة القاهرة الجديدة و مدينه نصر",
    "u": "https://t.me/+gO9I1OBwU09hMjQ0",
    "s": 29,
    "q": "/nlj/BFckG612rt0UWXbr44uwXm9B/qqr+ADWwBKrA2gw+yu6Oz5MkuKyDlprpCcz1VTGlkKNB89aeYU+Q/BIj9Atspyc/vCrjfm/4BwVF/4vWpwS0sYuvw/ndJXCK6Ypx8FkP6/4/WPAA==",
    "t": "يتطلب تسجيل الدخول على تيليجرام والانضمام للقناة"
  },
  {
    "c": 1,
    "n": "رول جنح محكمة القاهرة الجديدة و مدينه نصر",
    "u": "https://t.me/+utHh-kcaQIw1YTlk",
    "s": 29,
    "q": "/pTD/BcH0G6/grt1qUXbqjMuwRw5B/qqr+AfCQBrHVL8rhLDRrKAbqMW7qRodrBwFoOMHDQs7RbrIsN3RkGuGCHu55Feu0bWO+Tm+QBBREv6qerwSb0SupSv3dN8Zy6k/HMFDd4v4hXpgA==",
    "t": "يتطلب تسجيل الدخول على تيليجرام والانضمام للقناة"
  }
];
  var i = -1, k;
  for (k = 0; k < COURTS.length; k++) { if (COURTS[k].n === anchor) { i = k; break; } }
  if (i < 0) i = COURTS.length - 1;
  var seen = {};
  for (k = 0; k < COURTS.length; k++) { seen[COURTS[k].n + '|' + COURTS[k].u] = 1; }
  var add = [], c;
  for (k = 0; k < cards.length; k++) { c = cards[k]; if (!seen[c.n + '|' + c.u]) add.push(c); }
  if (add.length) COURTS.splice.apply(COURTS, [i + 1, 0].concat(add));
})();
