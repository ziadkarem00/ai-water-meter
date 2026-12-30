<div align="center">

# 💧 AI Water Meter

**"Hussain Mostafa" ,a calm, friendly 1-liter companion that estimates how much water keeps AI servers cool on ChatGPT & Google Gemini.**

[![Release](https://img.shields.io/badge/release-v3.1.0-5DB7E8?style=for-the-badge)](https://github.com/ziadkarem00/ai-water-meter/releases)
[![Manifest V3](https://img.shields.io/badge/Chrome_%26_Edge-Manifest_V3-236B94?style=for-the-badge)](https://developer.chrome.com/docs/extensions/develop/migrate/what-is-mv3)
[![Privacy](https://img.shields.io/badge/Privacy-Local_Processing-2E7D32?style=for-the-badge)](#5-privacy-and-permissions)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero_(Vanilla_JS)-F59E0B?style=for-the-badge)](#6-repository-structure--updating-selectors)

[**⬇ Download Latest Release (`ai-water-meter.zip`)**](https://github.com/ziadkarem00/ai-water-meter/releases/latest) · [**Installation**](#2-how-to-download--install-step-by-step-user-guide) · [**How It Works**](#4-scientific-benchmarks--estimation-methodology)

![AI Water Meter Hero Banner](screenshots/ai_water_meter_hero_banner.png)

</div>

---

## 1. What Is AI Water Meter?

Every time you send a prompt to an AI assistant, high-density graphics processors (GPUs) in a data center consume electricity and convert almost all of that electrical energy into **heat**. To keep those servers within safe operating temperatures, data-center cooling systems reject heat—often evaporating clean water in cooling towers—while power stations also consume water upstream to generate the electricity itself.

**AI Water Meter** brings that hidden infrastructure to life right inside **ChatGPT** (`chatgpt.com`, `chat.openai.com`) and **Google Gemini** (`gemini.google.com`) with a crafted indie-utility aesthetic:

- **Signature 1-Liter Baby-Blue Bottle:** Gradually fills up as your conversation grows, featuring a two-layer water split (light baby blue `#A7D8F5` for **on-site server cooling water** above deeper sky blue `#5DB7E8` for **off-site power-plant water**) and a subtle 4-mood expression (*Sleepy*, *Happy*, *Warm/Sweating*, and *Celebrating* when you fill a full 1L bottle).
- **5-Second Human Perspective:** Translates small milliliter figures into everyday equivalents (*"About 5 drops"*, *"About 3 sips"*, *"About half a cup"*, *"About 2 bottles"*) right above the modeled milliliter estimate (*"42.9 ml cooling · rough estimate"*).
- **Simple by Default, Deep on Tap:** Shows a calm, compact `220px` companion card (`<= 25` words) by default. One click opens a **3-Step Friendly "Why?" Popup** or a **4-Tab Nerd Mode** with modeled server hardware assumptions (`GPU-seconds`, `NVIDIA H100` power assumptions, `KV cache` memory growth, `PUE`, and `WUE`).
- **Honest Awareness Framing:** AI providers do not publish real-time per-prompt telemetry. Every number in AI Water Meter is clearly labeled as a **rough estimate** for education and awareness.

---

## 2. How to Download & Install (Step-by-Step User Guide)

The extension targets Chromium Manifest V3 browsers. The source tree includes the original manifest-referenced icons restored byte-for-byte from the published v3.1.0 release archive; all referenced local assets are present. The standalone preview and previously advertised test suite are still not included. The existing release archive remains the recommended download.

![How to Install AI Water Meter in 60 Seconds](screenshots/ai_water_meter_install_guide.png)

### Option A: Quick Install from GitHub Releases (Recommended for Users)
1. **Download the ZIP:** Go to the [**Releases page**](https://github.com/ziadkarem00/ai-water-meter/releases/latest) and download the verified `ai-water-meter.zip` release asset.
2. **Unzip the Archive:** Right-click `ai-water-meter.zip` and extract it to a permanent folder on your computer (for example, `Documents/ai-water-meter`). Inside, you will see the `ai-water-meter` folder containing `manifest.json`.
3. **Open Your Browser's Extensions Page:**
   - **Google Chrome:** Type `chrome://extensions` in the address bar and press **Enter**.
   - **Microsoft Edge:** Type `edge://extensions` in the address bar and press **Enter**.
   - **Brave Browser:** Type `brave://extensions` in the address bar and press **Enter**.
4. **Enable Developer Mode:** Toggle the **Developer mode** switch **ON** (top-right corner in Chrome/Brave, or left sidebar in Edge).
5. **Load Unpacked:** Click the **Load unpacked** button (top-left), select the extracted **`ai-water-meter`** folder (the folder that directly contains `manifest.json`), and click **Select Folder**.
6. **Start Chatting:** Open [ChatGPT](https://chatgpt.com/) or [Google Gemini](https://gemini.google.com/)! Your baby-blue 1L bottle companion will appear in the bottom-right corner above the message box.

### Option B: Clone via Git (For Developers)
```bash
git clone https://github.com/ziadkarem00/ai-water-meter.git
cd ai-water-meter
# Inspect source or run a syntax check
node --check estimator.js
```
The source tree contains all manifest-referenced local assets. Load it unpacked as described above; browser installation has not been re-tested after restoring the original icons.

---

## 3. Complete Visual Tour & Interface Guide

![AI Water Meter Complete Visual Overview](screenshots/ai_water_meter_screenshots.png)

### A. The Default Floating Companion Widget
- **Headline Focuses on Server Cooling Water:** The main friendly number on the default widget specifically reflects **on-site server cooling water** (`coolingWaterMl`) so total footprint is never misrepresented as cooling-only water.
- **Draggable & Composer-Aware:** Drag the top header anywhere on the screen. Your custom position is saved locally, automatically clamps inside viewport bounds when you resize the window, and stays clear of the ChatGPT/Gemini prompt input box.
- **One-Click Minimize:** Click the `–` button to collapse the widget into a tiny floating pill (`💧 About 3 sips`). Click the pill anytime to expand it back.

### B. Per-Message Water Pill
- Beneath every completed AI reply on ChatGPT and Gemini, a subtle baby-blue pill displays an inline SVG water drop and the estimated water for that specific reply (e.g., `💧 ~3.8 ml · About a quarter sip`).
- Hovering shows *"Tap to see why."*; clicking opens the **Friendly "Why?" Popup** pre-loaded with that exact reply's breakdown.

### C. The Friendly 3-Step "Why?" Popup
Designed to be read in 10 seconds with zero technical jargon:
1. **Step 1:** *You send a message.*
2. **Step 2:** *Powerful computers in a data center process it and get hot.*
3. **Step 3:** *Water helps cool the building, and power plants also use water to generate electricity.*
- **3-Value Water Breakdown & Stacked Bar:** Clearly separates **Cooling water** (`#A7D8F5`), **Power-plant water** (`#5DB7E8`), and **Total water**, with display-layer rounding reconciliation so `Cooling + Power-plant = Total` always holds.
- **Long-Chat Context Notice:** Models longer visible conversations as higher context cost. Actual provider caching, truncation and reuse of earlier messages are unknown.

### D. Nerd Mode (4-Tab Technical Drawer)
Click **`Nerd mode`** on the widget or **`See the nerdy details →`** inside the Why popup to open the full technical modal (`Escape` or `✕` to close, Left/Right arrow keys to switch tabs):
- **Tab 1 — Water:** Full split between Last Reply and Entire Chat, Low/Typical/High range, active cooling and scenario parameters, and a collapsible `<details>` block showing the exact mathematical formula.
- **Tab 2 — Servers:** Displays **10 hardware & token metrics** (*Estimated GPU-seconds*, *Assumed GPU type: NVIDIA H100 80GB HBM3 @ 700W*, *PUE*, *KV cache memory in MB*, *Server DDR5 RAM*, *Thermal heat in Wh & Joules*, *Input/Output tokens*, *Model multiplier*, and *Context growth factor*) with interactive `?` plain-English tooltips and an explicit assumption disclaimer.
- **Tab 3 — Why Numbers Differ:** Plain-English comparison explaining why published figures vary from `~0.26 mL` to `16.9+ mL` per prompt (new vs. 2023 hardware, on-site cooling vs. total grid footprint, climate/season, evaporative vs. closed-loop liquid cooling).
- **Tab 4 — Settings:** Switch between **Official numbers**, **Realistic** (default), and **Scary numbers** (with a sub-selector inside Nerd Mode distinguishing **Hot summer data center** vs. **Older 2023 viral study**), plus **Cooling system type** (*Evaporative*, *Mixed*, *Closed-loop liquid*), **Units** (`ml / L` or `fl oz / cups`), **Humor level** (*Serious*, *Funny*, *Extra silly*), **Bottle scale** (`1×`, `10×`, `100×`), **Theme** (*Auto*, *Light*, *Dark*), **Soft splash sound** (*OFF* by default), and **Replay welcome intro**.

### E. Browser Toolbar Popup, Achievements & Share Card
Click the **AI Water Meter** droplet icon in your browser toolbar to see:
- **Today's Water Summary & Active Conversation Summary** with a visual mini-bottle counter.
- **6 Local Achievement Badges:** *First Drop*, *Chatty Fish*, *Deep Thinker*, *Bottle Filler*, *Curious Mind*, and *Hydro Scholar*—unlocked purely from local numerical counters.
- **Local PNG Share Card Generator:** Exports a crisp `1200×630` PNG summary card rendered locally via HTML5 `<canvas>` with zero external uploads.
- **Expandable All-Time Statistics & Settings Drawer** with a two-step **Reset Statistics** confirmation.

---

## 4. Scientific Benchmarks & Estimation Methodology

All calculations live in `config.js` and `estimator.js`. Because AI companies do not expose real-time per-prompt server telemetry, AI Water Meter models energy and water with configurable assumptions inspired by published research and environmental disclosures:

```text
total_energy_kWh   = server_energy_kWh × PUE
cooling_water_ml   = server_energy_kWh × onsite_WUE_L_per_kWh × 1000
powerplant_water_ml= total_energy_kWh  × offsite_grid_L_per_kWh × 1000
total_water_ml     = cooling_water_ml  + powerplant_water_ml
```

The following are the shipped configuration defaults (not independently measured provider values). Token scaling, reasoning mode and cooling-system adjustments change the result; for the official and realistic presets, the estimator uses 0.24 Wh for Gemini and 0.32 Wh for ChatGPT before scaling instead of the generic base.

| Scenario | Generic base energy before scaling | PUE | On-site WUE (L/kWh) | Grid water (L/kWh) |
| --- | ---: | ---: | ---: | ---: |
| Official (`official_2025`) | 0.28 Wh | 1.12 | 1.05 | 0.00 |
| Realistic (`realistic_full`) | 0.29 Wh | 1.16 | 0.92 | 2.18 |
| Hot climate (`hot_climate`) | 0.32 Wh | 1.25 | 2.15 | 2.55 |
| Older study (`viral_2023`) | 4.00 Wh | 1.17 | 0.55 | 3.14 |

**How to interpret the numbers:** The "low", "typical", "hot" and "high" outputs correspond to separate configured scenarios in [`estimator.js`](estimator.js), not confidence intervals or observed minimum/maximum provider measurements. "Official" is the extension's preset label, not a provider-certified value for the current chat. Actual hardware, routing, batching, caching, context truncation, energy and cooling are not exposed to the extension. Decimal places indicate calculation precision, not measurement accuracy.

**Illustrative arithmetic (not a measured reply):** Fix hypothetical server energy at 1 Wh (0.001 kWh), use the realistic preset's unadjusted PUE of 1.16, on-site WUE of 0.92 L/kWh and grid intensity of 2.18 L/kWh:

| Component | Calculation | Modeled value |
| --- | --- | ---: |
| Cooling | 0.001 × 0.92 × 1000 | 0.92 mL |
| Electricity generation | 0.001 × 1.16 × 2.18 × 1000 | 2.5288 mL |
| Total | 0.92 + 2.5288 | 3.4488 mL (about 3.45 mL) |

This example isolates the formula; it is not the extension's baseline reply, calibrated provider telemetry or a scientific estimate for any individual query. The actual estimator also applies its model/context and cooling adjustments. See [`config.js`](config.js) and [`estimator.js`](estimator.js) for the implementation.

Reference context: [Google Cloud's inference-impact report](https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference) and [Li et al., 2023](https://arxiv.org/abs/2304.03271). These inform illustrative scenarios, not verification of the water consumed by any particular chat. The estimator does not identify actual server hardware, cooling system, electricity grid, token count or hidden reasoning tokens.

### Hardware & Context-Length Assumptions (Nerd Mode → Servers Tab)
- **GPU Node Baseline:** Modeled on an 8-GPU [NVIDIA H100 SXM5](https://www.nvidia.com/en-us/data-center/h100/) HGX node (`700 W` TDP per GPU, `80 GB` HBM3 memory, [MorphLLM](https://www.morphllm.com/nvidia-h100)).
- **KV-Cache Memory Scaling:** Uses `0.32 MB per token` of active context in HBM3 (`320 KB/token` for 70B-class GQA models in BF16; [Prompt20 KV Cache Math](https://blog.prompt20.com/posts/kv-cache/), [AWS KV Cache Tiering Blog](https://aws.amazon.com/blogs/storage/accelerate-inference-with-kv-cache-tiering-on-aws/), [GigaGPU](https://gigagpu.com/kv-cache-explained-vram/)).
- **Closed-Loop Cooling Option:** Selecting **Closed-loop liquid cooling** multiplies the scenario's on-site WUE by 0.02, modeling near-zero (not zero) on-site water; its PUE multiplier is 1.04. This does not measure a real data center; see the background discussion ([Microsoft Cloud Blog](https://www.microsoft.com/en-us/microsoft-cloud/blog/2024/12/09/sustainable-by-design-next-generation-datacenters-consume-zero-water-for-cooling/), [Introl](https://introl.com/blog/water-usage-efficiency-wue-ai-data-center-cooling-guide-2025)).
- **Reasoning / Thinking Multiplier:** Applies a `2.5×` multiplier when reasoning indicators (`Thought for...`, `Show thinking`) are detected ([Epoch AI](https://epoch.ai/gradient-updates/how-much-energy-does-chatgpt-use), [arXiv:2505.09598](https://arxiv.org/html/2505.09598v5)).

---

## 5. Privacy and Permissions

- **Text processing:** The current implementation reads visible page text to estimate token lengths; stored statistics/settings are local and the inspected source does not include an external telemetry endpoint. Visible text lengths are used for the token estimate.
- **Local extension logic:** No network requests for analytics were found in the inspected JavaScript. This does not describe the host websites' network traffic.
- **Minimal Permissions:** Requests only `"storage"` (`chrome.storage.local`) and runs exclusively on `https://chatgpt.com/*`, `https://chat.openai.com/*`, and `https://gemini.google.com/*`.

---

## 6. Repository Structure & Updating Selectors

```text
ai-water-meter/
├── manifest.json                         # Chrome/Edge Manifest V3 configuration
├── config.js                             # Scenarios, cooling types, hardware constants & palettes
├── selectors.js                          # Centralized ChatGPT & Gemini DOM selectors + fallbacks
├── estimator.js                          # Pure estimation engine & human-scale formatters
├── comparisons.js                        # Rotating comparisons across Serious / Funny / Silly modes
├── bottle.js                             # Inline SVG 1L bottle, icon set & Canvas PNG share card
├── content.js                            # Shadow DOM widget, Why popup, Nerd mode & observer
├── popup.html / popup.css / popup.js     # Browser toolbar popup & settings drawer
└── screenshots/                          # Repository showcase images & installation guide
```

- **Updating DOM Selectors (`selectors.js`):** If ChatGPT or Gemini updates its web interface, open `selectors.js` and add the new CSS selector at the top of `assistantMessages`, `userMessages`, or `composerBox` inside `SITE_SELECTORS.chatgpt` or `SITE_SELECTORS.gemini`.
- **Verification:** `node --check estimator.js` checks JavaScript syntax. The advertised automated test suite is not included in the current repository. The estimator exposes CommonJS functions, allowing small offline tests using `require('./estimator.js')`.

---

## 7. Known Limitations

- **Approximate Educational Estimates:** All values are modeled approximations based on character-to-token heuristics (`~4 chars/token`) and published fleet averages, not hardware sensor readings from OpenAI or Google servers.
- **Hidden Reasoning Tokens:** When a reasoning model hides its internal chain-of-thought, the extension applies a fixed `2.5×` multiplier rather than counting unexposed reasoning tokens.

---

## 8. License

Released under the **MIT License**. Designed and engineered by **Ziad Karem Mahmoud** ([@ziadkarem00](https://github.com/ziadkarem00)).
