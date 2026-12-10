# TECH PLUS — Autonomous Bio-Inspired Flood Early-Warning Mesh

A global, interactive early-warning web command platform and mobile alert simulator for **TECH PLUS (AEGIS MESH)**—a decentralized swarm of solar-powered, bio-inspired AI flood sensor nodes engineered to survive power and cellular blackouts.

## Problem & Solution

- **Problem Statement:** Traditional fixed flood warning systems are entirely dependent on vulnerable centralized infrastructure, creating catastrophic gaps in alerting when communication networks fail during a disaster.
- **Solution:** A decentralized swarm of bio-inspired AI sensor nodes (modeled on Ant Colony Optimization `ACO` and *Physarum* slime-mold multi-path routing) that form a self-healing mesh network, autonomously gathering environmental telemetry and dynamically rerouting alert signals to guarantee continuous, localized rescue signaling even during total infrastructure collapse.

## Key Features

- **Problem vs. Solution Architecture Showcase:** Interactive split comparing fixed legacy tower failure (`0%` delivery gap) against decentralized bio-inspired mesh rerouting (`100%` self-healed delivery).
- **Bio-Inspired Self-Healing Mesh Simulator:**
  - 12 interactive & draggable sensor nodes (`N1`–`N12`) across a river basin, bridge corridors, and residential zones.
  - Toggle **Simulate Storm & Tower Collapse**, scrub the **Flood Surge Slider**, click nodes to flood/restore them, or drag nodes to dynamically recalculate routing paths.
  - Switch between **Ant-Colony** shortest-hop optimization and **Slime-Mold Multi-Path** simultaneous backup veins.
- **Global Localization & Multi-Region Support:**
  - 6 global languages (`EN`, `ES`, `FR`, `HI`, `PT`, `JA`).
  - 6 global ISM LoRa regions (`Europe · EU868`, `Americas · US915`, `South Asia · IN865`, `Asia-Pacific · AS923`, `Latin America · AU915`, `Africa · EU868`).
  - Real-time **Metric (`m`, `mm/h`, `m/s`)** and **Imperial (`ft`, `in/h`, `ft/s`)** conversion.
- **Regional Basin Flood Monitor & Mobile Alert Simulator:**
  - Clickable 6-zone district risk map with severity filter pills (`ALL`, `HIGH ALERT`, `WATCH`, `NORMAL`).
  - International E.164 phone enrollment, interactive smartphone notification mockup with vibration + Web Audio emergency chime, safe evacuation routes, and an **Offline SOS Radar** beacon simulator.

## Tech Stack

- React 18 + TypeScript
- Vite 6 + Tailwind CSS v4
- Framer Motion + Lucide Icons

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Deploy to Vercel via GitHub

This repository includes [vercel.json](./vercel.json) configured for Vite SPA routing and immutable asset caching:

1. Import **Hakkaalpha/Tech-plus-** in [Vercel](https://vercel.com/new).
2. Keep **Framework Preset** as `Vite` and **Root Directory** as `./`.
3. Build settings auto-detect:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. Every push to `main` triggers an automatic production build.

---

Built by **Team Tech Plus**.
