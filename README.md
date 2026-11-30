# Langkah CPNS

Aplikasi belajar harian menuju SKD CPNS 2026, dengan akun per orang: profil (jurusan, tujuan, target, tanggal ujian) menentukan rencana, formasi, kabar seleksi dan target yang ditampilkan. Bank soal, progres dan temuan riset ada di https://monitor.yaumalatsal.com.

## Pasang di HP Android

Unduh APK terbaru: https://github.com/yaumalatsal/monitoring-daily/releases/latest/download/Langkah.apk

Buka file itu di HP, izinkan pemasangan dari browser bila diminta, lalu buka **Langkah CPNS**. Masuk dengan akun, buat akun baru, atau aktifkan akun yang sudah disiapkan dengan kode aktivasi. Aplikasi Android punya:

- pengingat olahraga pagi, mulai belajar, dan pengingat rantai malam (jam bisa diatur);
- alarm saat timer sesi belajar habis, walau layar mati;
- pengingat Senin pagi untuk langkah penting minggu itu, dan Minggu malam untuk simpan cadangan;
- pemberitahuan kalau ada versi baru.

## Tab Pantau (monitoring)

- Ringkasan konsistensi: persen rencana terlaksana, total jam belajar, rantai sekarang & terbaik, waktu fokus nyata (dari timer dan latihan bank soal), sesi selesai, olahraga minggu ini.
- Hari terlewat dalam 2 minggu terakhir (ketuk untuk membuka hari itu).
- Kalender 20 minggu: tuntas / sebagian / terlewat, hari ini dan tanggal ujian SKD ditandai.
- Grafik menit per minggu dibanding rencana, pembagian waktu per jalur, dan suasana hati 14 hari.
- **Kirim laporan**: ringkasan minggu ini sebagai teks untuk WhatsApp / pendamping belajar. **Ekspor CSV**: log harian lengkap.
- Di tab Hari ini, geser kiri/kanan untuk pindah hari. Pintasan layar utama (PWA): Pantau dan Latihan.

Versi web (tanpa notifikasi): https://yaumalatsal.github.io/monitoring-daily/

Data (centang, skor, catatan) hanya tersimpan di HP. Gunakan **Simpan cadangan** di tab Materi.

## Struktur

- `index.html` — seluruh aplikasi (dipakai GitHub Pages dan APK).
- `sw.js`, `manifest.webmanifest` — versi web yang bisa dipasang (PWA).
- `package.json`, `capacitor.config.json`, `assets/`, `native-res/` — pembungkus Android (Capacitor 6).
- `.github/workflows/android.yml` — setiap push ke `main` membangun, menandatangani dan merilis APK baru.

## Membangun APK

Workflow butuh tiga repo secret (Settings → Secrets and variables → Actions):
`KEYSTORE_B64` (isi file keystore dalam base64), `KEYSTORE_PASSWORD`, `KEY_ALIAS`.
Gunakan keystore yang sama untuk setiap rilis, supaya versi baru bisa dipasang di atas versi lama tanpa menghapus data.
