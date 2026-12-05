<div align="center">
  <img src="assets/banner.svg" alt="SheetPulse Analytics Banner" width="100%" />
  <br /><br />
  <p>
    <img src="https://img.shields.io/badge/Processing-100%25%20Client--Side-4f46e5?style=for-the-badge" alt="Client-Side"/>
    <img src="https://img.shields.io/badge/Excel-SheetJS%20XLSX-06b6d4?style=for-the-badge" alt="SheetJS"/>
    <img src="https://img.shields.io/badge/Charts-Chart.js-f43f5e?style=for-the-badge" alt="Chart.js"/>
    <img src="https://img.shields.io/badge/License-MIT-slate?style=for-the-badge" alt="License"/>
  </p>
  <p><strong>Privacy-First Browser Excel &amp; CSV Classification, Kit BOM Calculator &amp; Reporting Engine</strong></p>
</div>

## Overview

**SheetPulse Analytics** is a zero-upload, privacy-first web analytics tool that parses Excel (`.xlsx`, `.xls`) and `.csv` service-order workbooks **entirely inside the user's browser memory** using **SheetJS**. Sensitive client spreadsheets never leave the local machine. It evaluates a multi-tier capacity & plan decision tree across new installations, package upgrades/downgrades, and device migrations to output exact install/uninstall kit counts, interactive **Chart.js** visuals, and a ready-to-paste monthly fulfillment summary.

You can either deploy it via Google Apps Script or **simply open `src/Index.html` in any modern browser** and click **"Muat Data Demo (24 Baris)"** (or upload [`sample-data/sample_orders.xlsx`](sample-data/sample_orders.xlsx)).

## Key Features

- **100% Client-Side Privacy:** Uses HTML5 `FileReader` + `XLSX.read` directly in browser memory — zero backend database or file transmission.
- **Built-In Live Demo Dataset:** Includes a one-click 24-row demo trigger (`Muat Data Demo`) covering every upgrade, downgrade, tier-crossing, and enclosure threshold branch.
- **Granular Drill-Down Accordions:** Clean `<details>` breakdown cards separating New Installations, 9 Package Upgrade sub-cases, and Device Migrations.
- **Automatic Accessory & Cable Sizing:** Derives installation cabling lengths and enclosure kits from classified equipment counts.
- **One-Click Report Export:** Generates a formatted tab-aligned summary ready for clipboard copy or `.txt` download.

## Visual Preview

<div align="center">
  <img src="assets/preview.png" alt="SheetPulse Analytics Live Preview" width="95%" />
</div>

## Project Structure

```text
sheetpulse-analytics/
├── assets/
│   ├── banner.svg               # Custom vector hero banner
│   └── preview.png              # Live browser screenshot after loading 24-row sample
├── sample-data/
│   ├── sample_orders.csv        # Sample CSV dataset
│   └── sample_orders.xlsx       # Sample Excel workbook ready for drag & drop
├── src/
│   ├── Kode.gs                  # Lightweight Apps Script HTML host wrapper
│   └── Index.html               # Complete SheetJS parser, rule engine & Chart.js UI
├── appsscript.json
├── .gitignore
├── LICENSE
└── README.md
```

## Configuration (`Script Properties`)

Configure the following keys under **Project Settings → Script Properties** in Google Apps Script (zero secrets are committed to this repository):

| Configuration | Storage / Behavior | Description |
| :--- | :--- | :--- |
| Spreadsheet / Database | **None Required** | All `.xlsx`, `.xls`, and `.csv` files are parsed 100% locally inside browser RAM via SheetJS |
| Apps Script Hosting | Optional Web Container | `src/Kode.gs` merely serves `src/Index.html` (or open `src/Index.html` directly offline!) |

## Sample Data

- [`sample-data/sample_orders.xlsx`](sample-data/sample_orders.xlsx) — Ready-to-upload 24-row Excel workbook covering all transaction categories
- [`sample-data/sample_orders.csv`](sample-data/sample_orders.csv) — CSV mirror of the same synthetic dataset

#### Expected Spreadsheet Columns
| Column Name | Example Values |
| :--- | :--- |
| `ID_ORDER` | `ORD-2601` |
| `JENIS_ORDER` | `INSTALASI BARU`, `UPGRADE PAKET`, `MIGRASI PERANGKAT` |
| `KAPASITAS_LAMA` | Numeric (`0`, `50`, `250`, `750`) |
| `KAPASITAS_BARU` | Numeric (`50`, `100`, `450`, `800`) |
| `PAKET_LAMA` | `PRABAYAR` or `KONTRAK` |
| `PAKET_BARU` | `PRABAYAR` or `KONTRAK` |

## Architecture

```mermaid
flowchart LR
    XLS["Local .XLSX / .XLS / .CSV (or Demo Button)"] -->|"FileReader ArrayBuffer"| SJS["SheetJS (XLSX.read in Browser)"]
    SJS -->|"Normalized JSON Rows"| ENG["Rule Engine: cekTierKapasitas + cekModelPaket"]
    ENG --> KPI["KPI Cards + Accordion Breakdowns"]
    ENG --> CJS["Chart.js Bar Visualization"]
    ENG --> EXP["Formatted Plaintext Recap (.txt / Clipboard)"]
```

## Deployment Guide

### Option A — Google Apps Script Editor
1. Create a new Google Spreadsheet (optional for client-side tools) and note its ID/URL.
2. Open [script.google.com](https://script.google.com/) and create a **New Project**.
3. Copy the source files from `src/` into matching files (`Kode.gs` / `.html`) and replace `appsscript.json` if needed (View → Show manifest file).
4. Add required keys under **Project Settings → Script Properties**.
5. Run an initialization/check function once to authorize Google Workspace permissions.
6. Click **Deploy → New deployment → Web app** (*Execute as: Me*, *Who has access: Anyone* or organization users).

### Option B — Using `clasp` CLI
```bash
git clone https://github.com/MeksWo/sheetpulse-analytics.git
cd sheetpulse-analytics
npm install -g @google/clasp
clasp login
clasp create --type webapp --title "SheetPulse Analytics" --rootDir src
clasp push
clasp deploy
```

## Security & Privacy Notice

- This repository is a **clean, white-labeled portfolio template**.
- No real Spreadsheet IDs, API tokens, coordinates, staff records, or customer PII are stored in the codebase.
- All runtime secrets and environment settings live exclusively inside `PropertiesService.getScriptProperties()`.
- All datasets inside `sample-data/` are **100% synthetic** demo records.

## License

Released under the [MIT License](LICENSE) · Copyright © 2026 **Apmaus** ([github.com/MeksWo](https://github.com/MeksWo)).
