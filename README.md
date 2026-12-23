# PulseIR

Minimal browser-based `.ir` file inspector, waveform viewer, and editor for Flipper Zero and Bruce firmware.

No backend, no install — runs fully in the browser and works straight from GitHub Pages.

## Features
- Load and merge one or multiple `.ir` files (parsed and raw).
- Interactive waveform viewer with zoom, pan, and exact `µs` / period (`L + H`) hover readout.
- Clean up noisy raw captures: strip short marks under a threshold and trim leading/trailing idle gaps.
- Auto-detect compressed pulse-distance protocols (`NEC`, `NECext`, `Samsung32`) and convert `raw` → `parsed`.
- Rename, reorder, copy, edit fields, and export a clean `.ir` file.
- Interface in English, Russian, and Ukrainian (`EN` / `RU` / `UK`).

## Run locally
Open `index.html` in any modern browser.
