# SMART CAMPUS - FINAL

## Struktur Project

```text
SmartCampus_Final/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── dashboard.js
│
├── pages/
│   ├── gedung.html
│   ├── counting.html
│   ├── kamera.html
│   ├── statistik.html
│   └── laporan.html
│
├── assets/
│
└── README.md
```

## Menu

Dashboard
- Ringkasan aktivitas
- Grafik people counting
- Distribusi area
- Live counting
- AI Insight

Monitoring
- Gedung
- Counting
- Kamera

Analisis
- Statistik
- AI Insight

Laporan
- Harian
- Mingguan
- Bulanan

## Yang dihapus

Menu berikut sengaja tidak digunakan:
- Energi
- Keamanan
- Laporan AI sebagai menu terpisah

AI tetap digunakan sebagai bagian analisis/statistik.

## Menjalankan

1. Extract ZIP.
2. Buka folder `SmartCampus_Final` menggunakan VS Code.
3. Install extension **Live Server** jika belum ada.
4. Klik kanan `index.html`.
5. Pilih **Open with Live Server**.

## Catatan

Data yang digunakan saat ini merupakan data contoh/mockup.

Pada tahap berikutnya:
- RTSP CCTV dapat dimasukkan ke halaman Kamera.
- Hasil deteksi Python/OpenCV dapat dikirim ke backend.
- Database dapat digunakan untuk menyimpan data counting.
- Grafik dapat mengambil data realtime dari database.
- Laporan PDF/Excel dapat dibuat melalui backend.
