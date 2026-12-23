![PulseIR](assets/banner.jpg)

# PulseIR

Browser-based `.ir` infrared signal inspector, cleaner, and converter. No install, no backend — all files stay locally in your browser.

**Live app:** https://intramov.github.io/pulseir/

## Features

- **Waveform viewer** — zoomable HiDPI oscilloscope with exact mark/space microsecond hover readout.
- **One-click Auto-clean** — strips short glitches, trims idle edges, and normalizes jittery timings by clustering marks and spaces to their median.
- **Clean all** — batch-cleans every raw button in an `.ir` file at once.
- **Keep 1 frame** — cuts repeated command captures down to a single clean frame.
- **Combine to macro** — merges multiple raw buttons into one sequence with a 150 ms gap.
- **Format converters** — import/export **Pronto Hex**, copy **ESPHome YAML** (`remote_transmitter`), **Arduino C++** (`uint16_t raw[]`), and **BroadLink Base64**.
- **Multi-file merge & edit** — drag and drop multiple `.ir` files, rename/reorder buttons, and export a clean `.ir`.
- **10 languages** — English, Deutsch, Polski, Español, Français, Português, Italiano, Русский, Українська, 中文 (with a built-in `?` quick guide).

## License

MIT
