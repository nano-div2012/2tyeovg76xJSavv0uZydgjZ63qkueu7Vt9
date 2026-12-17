DHear — paket file terpisah
============================

Isi folder ini:
  index.html    struktur halaman (HTML)
  style.css     semua tampilan (CSS)
  script.js     logika pemutar musik (JS) — sama persis fungsinya
                dengan versi satu-file sebelumnya, cuma dipindah ke
                file sendiri
  protect.js    lapisan proteksi tambahan (lihat di bawah)
  LICENSE.txt   pernyataan hak cipta
  robots.txt    minta mesin pencari tidak mengindeks halaman ini

Cara pakai: upload keenam file ini sebagai satu folder ke hosting kamu
(Vercel, Netlify, dll) — jangan cuma index.html-nya saja, karena ia
memanggil style.css, script.js, dan protect.js sebagai file terpisah.

Yang perlu kamu ganti sebelum publish
-------------------------------------
- Di protect.js baris ALLOWED_HOSTS: ganti "dhear.vercel.app" dengan
  domain asli kamu. Kalau salah/lupa diganti, pita "salinan tidak
  resmi" akan muncul di domain kamu sendiri.
- Di LICENSE.txt, protect.js, style.css, script.js: ganti "Pemilik
  DHear" dengan nama atau brand kamu.

Soal proteksi "clone & pembobolan" — penting dibaca
----------------------------------------------------
Jujur saja: DHear ini aplikasi yang 100% berjalan di browser pengunjung
dan tidak punya server/backend sendiri. Artinya SELURUH kode HTML, CSS,
dan JS-nya otomatis terkirim ke komputer siapa pun yang membuka
halamannya. Tidak ada trik JavaScript yang bisa benar-benar mencegah
orang membaca atau menyalin kode yang sudah ada di komputer mereka
sendiri — ini batasan teknis dasar web, bukan soal kurang kuat
kodenya. Siapa pun yang punya kemauan selalu bisa:
  - buka "View Page Source" atau tab Network,
  - atau langsung mengunduh keenam file ini.

Yang ditambahkan di protect.js karena itu sifatnya PENGHALANG, bukan
KUNCI MATI:
  - watermark otomatis kalau situs dibuka dari domain di luar daftar
    (mudah dipatahkan: orang tinggal hapus baris itu kalau sudah
    membaca kodenya — tapi menyaring penyalin paling malas/kasual)
  - klik kanan & shortcut buka DevTools (F12, Ctrl+Shift+I, dst)
    dicegah — bisa dilewati lewat menu browser
  - peringatan di Console browser terhadap penipuan "self-XSS"
    (korban dibujuk menempel kode demi akun/gratisan — ini proteksi
    yang nyata gunanya, dipakai Facebook/Google juga)
  - teks halaman tidak bisa diseleksi/disalin lewat mouse (CSS
    user-select:none) — kolom input tetap bisa

Yang BENAR-BENAR bisa menahan clone, kalau suatu saat kamu mau:
  - pindahkan bagian sensitif (API key, logika berbayar) ke server
    kamu sendiri, jangan dikirim ke browser sama sekali
  - pakai sistem login + lisensi yang diverifikasi di server
  - pantau domain yang mem-"fork" nama/brand kamu secara manual, dan
    ajukan DMCA takedown ke hostingnya pakai LICENSE.txt sebagai dasar

Semua itu butuh server/backend — di luar cakupan file statis ini.
