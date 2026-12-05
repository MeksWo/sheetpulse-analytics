<div align="center">
  <img src="assets/banner.svg" alt="SheetPulse Analytics Banner" width="100%" />
  <br /><br />
  <p>
    <img src="https://img.shields.io/badge/100%25%20Client--Side-4f46e5?style=for-the-badge&logo=javascript&logoColor=white" alt="Client Side"/>
    <img src="https://img.shields.io/badge/SheetJS%20XLSX-06b6d4?style=for-the-badge&logo=googlesheets&logoColor=white" alt="SheetJS"/>
    <img src="https://img.shields.io/badge/Chart.js-f43f5e?style=for-the-badge&logo=chartdotjs&logoColor=white" alt="Chart.js"/>
    <img src="https://img.shields.io/github/v/release/MeksWo/sheetpulse-analytics?style=for-the-badge&color=34d399&label=Release" alt="Release"/>
    <img src="https://img.shields.io/github/license/MeksWo/sheetpulse-analytics?style=for-the-badge&color=475569&label=License" alt="License"/>
  </p>
  <p><strong>Zero-Upload Browser Excel &amp; CSV Classification, Kit BOM Calculator &amp; Chart.js Reporting Engine</strong></p>
</div>

<p align="center">
  [Overview](#overview) &nbsp;&bull;&nbsp;
  [Features](#key-features) &nbsp;&bull;&nbsp;
  [Preview](#visual-preview) &nbsp;&bull;&nbsp;
  [Architecture](#architecture) &nbsp;&bull;&nbsp;
  [Configuration](#configuration) &nbsp;&bull;&nbsp;
  [Deployment](#deployment-guide) &nbsp;&bull;&nbsp;
  [More Projects](#more-projects)
</p>

---

## Overview

**SheetPulse Analytics** is a privacy-first spreadsheet analytics web application that processes `.xlsx`, `.xls`, and `.csv` fulfillment workbooks **100% client-side in browser memory** using **SheetJS**. It evaluates plan tiers, capacity brackets, and migration branches into itemized hardware install/uninstall counts, Chart.js grouped bars, and copy-ready monthly summary reports.

> [!TIP]
> **Instant Offline Demo:** Open [`src/Index.html`](src/Index.html) directly in any modern browser and click **"Muat Data Demo (24 Baris)"**—no Apps Script deployment or upload setup needed!

## Key Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>🛡️ 100% Browser-Side Privacy</h4>
      <p>Parses `.xlsx`, `.xls`, and `.csv` workbooks strictly inside browser RAM via **SheetJS** (`FileReader` + `XLSX.read`). Customer workbooks are never transmitted to any server.</p>
    </td>
    <td width="50%" valign="top">
      <h4>⚙️ 11-Branch Rule Engine</h4>
      <p>`olahDataLogika()` evaluates New Installations, 9 Package Upgrade/Downgrade paths, and Device Migrations across Standard/Enterprise and Prepaid/Contract combinations.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4>📦 Automatic BOM & Cable Sizing</h4>
      <p>Derives required hardware kits (`Modul Std/Pro`, `Enclosure Box Pro`, `Gateway`, `Terminal`) plus `20m`/`30m` installation cabling totals dynamically.</p>
    </td>
    <td width="50%" valign="top">
      <h4>⚡ Instant 24-Row Built-In Demo</h4>
      <p>Click **Muat Data Demo (24 Baris)** or open `src/Index.html` offline in any browser to test KPI cards, Chart.js grouped bars, and tab-aligned `.txt` export without uploading files.</p>
    </td>
  </tr>
</table>

## Visual Preview

<div align="center">
  <img src="assets/preview.png" alt="SheetPulse Analytics Studio Preview" width="96%" />
  <br />
  <sub><em>Full interactive analysis output rendered in Playwright after triggering the 24-row synthetic demo dataset.</em></sub>
</div>

## Architecture

```mermaid
flowchart LR
    classDef input fill:#1e1b4b,stroke:#22d3ee,color:#f8fafc,stroke-width:1.5px;
    classDef engine fill:#0f172a,stroke:#6366f1,color:#e0e7ff,stroke-width:1.5px;
    classDef out fill:#1e293b,stroke:#fb7185,color:#fff1f2,stroke-width:1.5px;

    XLS["Local .XLSX / .CSV (or Demo Button)"]:::input -->|"FileReader ArrayBuffer"| SJS["SheetJS (Browser Memory Only)"]:::engine
    SJS -->|"Normalized JSON Objects"| ENG["olahDataLogika() Decision Engine"]:::engine
    ENG --> KPI["KPI Cards + Drill-Down Accordions"]:::out
    ENG --> CJS["Chart.js Grouped Bar Chart"]:::out
    ENG --> EXP["Tab-Aligned Recap (.txt / Copy)"]:::out
```

## Configuration

Configure the following keys under **Project Settings → Script Properties** in Google Apps Script (zero secrets or credentials are committed to this repository):

| Component | Requirement | Behavior |
| :--- | :---: | :--- |
| Database / Sheet ID | **None Required** | All spreadsheet data stays 100% local in browser RAM via SheetJS |
| Apps Script Host | Optional Wrapper | `src/Kode.gs` merely serves `src/Index.html` (or double-click `src/Index.html` locally) |

## Project Files & Sample Data

<details>
<summary><strong>Project Directory Structure</strong></summary>

```text
sheetpulse-analytics/
├── assets/
│   ├── banner.svg               # Animated dark-glassmorphism hero banner
│   └── preview.png              # Studio browser mockup after loading 24 demo rows
├── sample-data/
│   ├── sample_orders.csv        # 24-row synthetic CSV dataset
│   └── sample_orders.xlsx       # 24-row synthetic Excel workbook
├── src/
│   ├── Kode.gs                  # Lightweight Apps Script HTML container
│   └── Index.html               # SheetJS parser, rule engine, Chart.js & TXT export
├── appsscript.json
├── .gitignore
├── LICENSE
└── README.md
```

</details>

<details>
<summary><strong>Sample Data Preview (100% Synthetic)</strong></summary>

- [`sample-data/sample_orders.xlsx`](sample-data/sample_orders.xlsx) — Ready-to-upload 24-row Excel workbook covering every classification branch
- [`sample-data/sample_orders.csv`](sample-data/sample_orders.csv) — CSV mirror of the same synthetic dataset

| ID_ORDER | JENIS_ORDER | KAPASITAS_LAMA | KAPASITAS_BARU | PAKET_LAMA | PAKET_BARU |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `ORD-2601` | `INSTALASI BARU` | `0` | `50` | — | `KONTRAK` |
| `ORD-2607` | `UPGRADE PAKET` | `80` | `250` | `KONTRAK` | `KONTRAK` |
| `ORD-2618` | `MIGRASI PERANGKAT` | `80` | `80` | `KONTRAK` | `PRABAYAR` |

</details>

## Deployment Guide

<details>
<summary><strong>Option A — Google Apps Script Editor (No CLI Required)</strong></summary>

1. Create a new Google Spreadsheet (optional for purely client-side apps) and copy its Sheet ID / URL.
2. Open [script.google.com](https://script.google.com/) and create a **New Project**.
3. Copy the source files from `src/` into matching files (`Kode.gs` / `.html`), and replace `appsscript.json` if needed (*Project Settings → Show "appsscript.json" manifest file*).
4. Add required runtime configuration keys under **Project Settings → Script Properties**.
5. Run an initialization check function once to grant Google Workspace permissions.
6. Click **Deploy → New deployment → Web app** (*Execute as: Me*, *Who has access: Anyone* or organization users).

</details>

<details>
<summary><strong>Option B — Deploying via <code>clasp</code> CLI</strong></summary>

```bash
git clone https://github.com/MeksWo/sheetpulse-analytics.git
cd sheetpulse-analytics
npm install -g @google/clasp
clasp login
clasp create --type webapp --title "SheetPulse Analytics" --rootDir src
clasp push
clasp deploy
```

</details>

> [!NOTE]
> **Security & Privacy Guarantee:** Every repository in this portfolio is a sanitized, white-labeled open-source template containing **zero** internal company names, production Spreadsheet IDs, private tokens, employee records, or PII. All `sample-data/` datasets are 100% synthetic.

## More Projects

Part of the **Operations & Automation Portfolio** engineered by **[Apmaus](https://github.com/MeksWo)**:

| Repository | Overview | Core Stack |
| :--- | :--- | :--- |
| [**AttendGeo**](https://github.com/MeksWo/attendgeo) | Geofenced attendance portal with live selfie capture & fail-closed RBAC | `Apps Script · Haversine · Tailwind` |
| [**OpsGuard Monitor**](https://github.com/MeksWo/opsguard-monitor) | 19-column operational incident logbook, downtime analytics & GIS map | `Apps Script · Chart.js · Leaflet` |
| [**InspectDoc BA**](https://github.com/MeksWo/inspectdoc-ba) | Facility inspection checklists, 3x canvas signatures & 2-page A4 PDF engine | `Apps Script · Drive · A4 PDF` |
| **SheetPulse Analytics** *(Current)* | 100% browser-side Excel/CSV classification & automatic kit BOM calculator | `SheetJS · Chart.js · Vanilla JS` |
| [**WA Ops Bot Suite**](https://github.com/MeksWo/wa-ops-bot-suite) | Modular WhatsApp webhook router (Order lookup, Incident recap & Shift roster) | `Apps Script · Fonnte · NLP` |

---

<div align="center">
  <sub>Released under the <a href="LICENSE">MIT License</a> &middot; Engineered by <a href="https://github.com/MeksWo"><strong>Apmaus</strong></a></sub>
</div>
