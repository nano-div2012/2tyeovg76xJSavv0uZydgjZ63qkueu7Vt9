/* ====================================================================
   DHear — protect.js
   (c) 2026 Pemilik DHear. Seluruh hak cipta dilindungi.

   PENTING — baca ini: ini aplikasi web yang jalan sepenuhnya di browser
   pengunjung. Apa pun yang dikirim ke browser BISA dibaca dan disalin
   oleh siapa pun yang cukup niat (lewat "View Source", DevTools, atau
   mengunduh filenya langsung) — tidak ada kode JavaScript yang bisa
   menutup celah itu 100%. Script ini hanya menambah beberapa penghalang
   wajar: watermark anti-clone, mempersulit buka DevTools secara asal,
   dan peringatan anti "self-XSS". Anggap ini sebagai pagar, bukan
   brankas baja.
   ==================================================================== */
(function () {
  "use strict";

  /* 1) DOMAIN ALLOW-LIST — ganti sesuai domain resmi kamu.
     Kalau halaman dibuka dari domain di luar daftar ini, tampil pita
     kecil penanda "salinan tidak resmi". Ini TIDAK mematikan aplikasi:
     orang yang clone cukup menghapus baris ini dari script.js kalau
     mereka buka kode sumbernya, jadi anggap ini sekadar penanda, bukan
     kunci. */
  var ALLOWED_HOSTS = ["dhear.vercel.app", "localhost", "127.0.0.1"];

  function isAllowedHost(h) {
    if (!h) return true; // file:// lokal saat development
    for (var i = 0; i < ALLOWED_HOSTS.length; i++) {
      var a = ALLOWED_HOSTS[i];
      if (h === a || h.endsWith("." + a)) return true;
    }
    return false;
  }

  function showCloneBanner() {
    var d = document.createElement("div");
    d.textContent =
      "Ini kemungkinan salinan tidak resmi dari DHear. Versi asli: " +
      ALLOWED_HOSTS[0];
    d.setAttribute(
      "style",
      "position:fixed;left:0;right:0;bottom:0;z-index:99999;" +
        "background:#7a1f22;color:#fff;text-align:center;" +
        "padding:10px 16px;font:600 13px/1.4 system-ui,sans-serif;" +
        "box-shadow:0 -4px 20px rgba(0,0,0,.4)"
    );
    var add = function () {
      document.body && document.body.appendChild(d);
    };
    if (document.body) add();
    else document.addEventListener("DOMContentLoaded", add);
  }

  if (
    location.protocol !== "file:" &&
    !isAllowedHost(location.hostname)
  ) {
    showCloneBanner();
  }

  /* 2) Peringatan anti "self-XSS": banyak akun dibobol karena korban
     sendiri dibujuk menempel kode mencurigakan di Console. Peringatan
     ini standar dipakai situs-situs besar. */
  try {
    console.log(
      "%cBerhenti!",
      "color:#e8c27a;font-size:42px;font-weight:800;" +
        "text-shadow:1px 1px 0 #000"
    );
    console.log(
      "%cIni panel untuk developer. Kalau ada yang menyuruhmu menempel " +
        "('paste') kode di sini supaya dapat sesuatu gratis atau akun " +
        "orang lain, itu penipuan — jangan dilakukan.",
      "font-size:14px;color:#f4efe9"
    );
  } catch (e) {}

  /* 3) Penghalang kasual: klik kanan & beberapa shortcut DevTools.
     Catatan jujur: ini mudah dilewati (lewat menu browser, ekstensi,
     atau devtools yang sudah kebuka), tujuannya cuma mencegah
     copy-paste iseng oleh pengunjung awam. */
  document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
  });

  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase();
    var blockDevtools =
      e.key === "F12" ||
      (e.ctrlKey && e.shiftKey && (k === "i" || k === "j" || k === "c")) ||
      (e.metaKey && e.altKey && (k === "i" || k === "j" || k === "c")) || // Mac
      (e.ctrlKey && k === "u");
    if (blockDevtools) e.preventDefault();
  });

  /* 4) Deteksi lembut kalau DevTools kemungkinan sedang terbuka (dari
     selisih ukuran window). Sengaja HANYA mencatat di console, bukan
     memblokir halaman — deteksi seperti ini gampang salah (layar
     terpecah, mode responsif, HP terlipat), dan mematikan halaman
     untuk pengunjung sah lebih merugikan daripada membantu. */
  var warned = false;
  setInterval(function () {
    var dw = window.outerWidth - window.innerWidth;
    var dh = window.outerHeight - window.innerHeight;
    if ((dw > 170 || dh > 170) && !warned) {
      warned = true;
      try {
        console.log(
          "%cDevTools terdeteksi terbuka di jendela ini.",
          "color:#ff7a5b;font-size:13px"
        );
      } catch (e) {}
    } else if (dw <= 170 && dh <= 170) {
      warned = false;
    }
  }, 1500);
})();
