# Aturan Studio Motion Graphics (`motion-studio`)

Aturan permanen proyek ini agar konsisten di semua komputer dan sesi Antigravity / Gemini:

## 1. Karakter Maskot: **Ogi** & **Lia** + Tangan Chibi
- **Nama & Aset:**
  - **Ogi** (`character="ogi"` / `"pria"`): Kepala chibi pria rambut belah samping, tanpa leher/pundak — `public/mascot/pria/{idle,happy,shock,think,smug,worried}.png`.
  - **Lia** (`character="lia"` / `"wanita"`): Kepala chibi wanita berhijab *ivory*, tanpa leher/pundak — `public/mascot/wanita/{idle,happy,shock,think,smug,worried}.png`.
  - **Tangan Chibi Tanpa Lengan:** `public/mascot/hands/{point,wave,thumbs_up,ok,stop,fist}.png` melalui komponen `<ChibiHand />`.
- **Aturan Kemunculan Bergantian (Berbasis Suara):**
  - **JANGAN** selalu memunculkan kedua maskot bersamaan (satu aktif, satu *fade* pasif).
  - Selalu kenali pembicara aktif langsung dari **suara audio** (suara cowok = **Ogi**, suara cewek = **Lia**), lalu tampilkan kepala **bergantian** sesuai siapa yang sedang berbicara.
  - Maskot **boleh tidak muncul sama sekali** pada adegan yang lebih kuat menonjolkan visual/grafis penuh.
- **Ukuran, Kebebasan Kanvas, & Fisika Gerak:**
  - Ukuran maskot besar dan proporsional (`265–385 px`), bukan kecil terkunci di bawah.
  - **Gunakan seluruh kanvas `1080×1920` sebebas-bebasnya:** Maskot dan `<ChibiHand />` bebas muncul, mengintip, dan bergerak di atas, tengah, samping, pojok, maupun bawah sesuai alur visual.
  - Aset tangan (`<ChibiHand />`) **tidak perlu ditempel di samping kepala maskot** — bebas diletakkan di mana saja untuk menunjuk angka, kartu, grafik, checklist, atau tombol CTA.
  - Pertahankan gerak bicara/napas (*wobble*) yang **tenang & halus** (tidak berlebihan).

## 2. Aturan Jeda Video Promosi Lanjutan (`0,3 Detik`)
- Setiap kali video utama dilengkapi dengan **video/segmen promosi lanjutan** di akhir (misalnya promo **MenikahBersama** dari `public/library/brand/`), **wajib berikan jeda tepat `0,3 detik` (`9 frame` pada 30 fps)** di antara selesainya CTA penutup video utama dan dimulainya segmen promosi lanjutan.

## 3. Aturan Audio & Verifikasi
- Durasi video utama wajib mengikuti panjang asli file voiceover (tanpa memotong/mempercepat audio), ditambah tepat `9 frame` jeda (`0,3 detik`) + durasi penuh segmen promosi jika promo disertakan.
- Wajib verifikasi `npx tsc --noEmit`, `ffprobe` (video `30 fps` + audio valid + durasi presisi), serta pengecekan visual frame sebelum melaporkan selesai.
