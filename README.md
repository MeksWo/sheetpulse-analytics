# SheetPulse Analytics

Tool kecil untuk klasifikasi data order (`.xlsx`, `.xls`, `.csv`) dan hitung kebutuhan material/BOM langsung di browser pakai **SheetJS** dan **Chart.js**. Semua file diproses di memori browser lokal — tidak ada data yang dikirim ke server.

![SheetPulse Analytics](assets/preview.png)

## Cara Coba Langsung

Tidak perlu deploy dulu kalau cuma mau coba:

1. Buka [`src/Index.html`](src/Index.html) langsung di browser.
2. Klik **Muat Data Demo (24 Baris)** untuk tes dengan data contoh bawaan, atau upload file Excel/CSV dari [`sample-data/`](sample-data/).

## Yang Dikerjakan Tool Ini

- **Parsing lokal** `.xlsx`, `.xls`, dan `.csv` lewat `FileReader` + SheetJS (`XLSX.read`).
- **Klasifikasi 11 cabang** (`olahDataLogika()`): instalasi baru, 9 jalur upgrade/downgrade paket, dan migrasi perangkat antar kombinasi Standard/Enterprise serta Prabayar/Kontrak.
- **Rekap BOM & kabel otomatis:** menghitung kebutuhan kit perangkat (`Modul Std/Pro`, `Enclosure Box Pro`, `Gateway`, `Terminal`) dan estimasi kabel (`20m` / `30m`).
- **Visualisasi & ekspor:** KPI card, drill-down per kategori, grafik batang Chart.js, dan hasil rekap teks tab-aligned siap copy/simpan (`.txt`).

## Struktur File

```text
sheetpulse-analytics/
├── assets/preview.png
├── sample-data/
│   ├── sample_orders.csv       # 24 baris data dummy
│   └── sample_orders.xlsx
├── src/
│   ├── Index.html              # Parser SheetJS, rule engine, Chart.js & ekspor teks
│   └── Kode.gs                 # Wrapper opsional kalau mau di-host di Google Apps Script
└── appsscript.json
```

Semua dataset di `sample-data/` berisi data dummy.

## Host di Google Apps Script (Opsional)

Kalau ingin diakses tim lewat URL Web App Google Workspace:

1. Buat project baru di [script.google.com](https://script.google.com/) dan salin `src/Kode.gs` + `src/Index.html` (atau pakai `clasp push` dari direktori `src`).
2. Tidak butuh Spreadsheet ID maupun Script Properties.
3. Deploy lewat **Deploy → New deployment → Web app**.

## License

[MIT](LICENSE)
