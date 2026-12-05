<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/header-light.svg" />
  <img src="assets/header-dark.svg" alt="SheetPulse Analytics" width="100%" />
</picture>

<p align="center">
  <a href="#cara-coba-langsung">Coba Langsung</a> &nbsp;·&nbsp;
  <a href="#preview">Preview</a> &nbsp;·&nbsp;
  <a href="#alur-proses-lokal">Arsitektur</a> &nbsp;·&nbsp;
  <a href="#host-di-google-apps-script-opsional">Apps Script</a>
</p>

Tool web untuk klasifikasi data order (`.xlsx`, `.xls`, `.csv`) dan hitung kebutuhan material (BOM) langsung di browser pakai **SheetJS** dan **Chart.js**. Semua file diproses di memori browser lokal — tidak ada data yang diupload ke server.

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>100% Lokal di Browser</strong><br />
      Membaca <code>.xlsx</code>, <code>.xls</code>, dan <code>.csv</code> langsung lewat <code>FileReader</code> + SheetJS (<code>XLSX.read</code>) tanpa mengirim file ke backend mana pun.
    </td>
    <td width="50%" valign="top">
      <strong>Rule Engine 11 Cabang</strong><br />
      <code>olahDataLogika()</code> mengevaluasi instalasi baru, 9 jalur upgrade/downgrade paket, dan migrasi perangkat antar kombinasi Standard/Enterprise &amp; Prabayar/Kontrak.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Rekap BOM &amp; Estimasi Kabel</strong><br />
      Menghitung otomatis kebutuhan kit (<code>Modul Std/Pro</code>, <code>Enclosure Box Pro</code>, <code>Gateway</code>, <code>Terminal</code>) serta total kabel <code>20m</code> / <code>30m</code>.
    </td>
    <td width="50%" valign="top">
      <strong>Demo Bawaan 24 Baris</strong><br />
      Klik <strong>Muat Data Demo (24 Baris)</strong> saat membuka <code>src/Index.html</code> secara offline untuk langsung tes KPI card, grafik Chart.js, dan ekspor <code>.txt</code>.
    </td>
  </tr>
</table>

## Cara Coba Langsung

Tidak perlu deploy dulu kalau cuma mau coba:

1. Buka [`src/Index.html`](src/Index.html) langsung di browser.
2. Klik **Muat Data Demo (24 Baris)**, atau upload file contoh dari [`sample-data/`](sample-data/) (`sample_orders.xlsx` / `sample_orders.csv`).

## Alur Proses Lokal

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/flow-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/flow-light.svg" />
  <img src="assets/flow-dark.svg" alt="SheetPulse Local Browser Pipeline" width="100%" />
</picture>

## Preview

<p align="center">
  <img src="assets/preview.png" alt="SheetPulse Analytics Preview" width="88%" />
</p>

<details>
<summary><strong>Struktur File &amp; Data Contoh (Dummy)</strong></summary>

```text
sheetpulse-analytics/
├── assets/
├── sample-data/
│   ├── sample_orders.csv       # 24 baris data dummy
│   └── sample_orders.xlsx
├── src/
│   ├── Index.html              # Parser SheetJS, rule engine, Chart.js & ekspor teks
│   └── Kode.gs                 # Wrapper opsional kalau mau di-host di Google Apps Script
└── appsscript.json
```

</details>

## Host di Google Apps Script (Opsional)

Kalau ingin diakses tim lewat URL Web App Google Workspace:

1. Buat project baru di [script.google.com](https://script.google.com/) dan salin `src/Kode.gs` + `src/Index.html` (atau pakai `clasp push` dari `--rootDir src`).
2. Tidak butuh Spreadsheet ID maupun Script Properties.
3. Deploy lewat **Deploy → New deployment → Web app**.

---

<p align="center">
  <sub><a href="LICENSE">MIT License</a> · <a href="https://github.com/MeksWo">github.com/MeksWo</a></sub>
</p>
