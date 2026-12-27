# WebAuto LLM

Interactive frontend for a Master's thesis prototype exploring **LLM-powered web automation** using **selective DOM metadata injection** to generate executable Selenium scripts from natural language instructions.

**Live Demo:** [https://web-auto-ui.vercel.app](https://web-auto-ui.vercel.app)

## About the Thesis

This project investigates whether lightweight local LLMs (**CodeQwen** and **Codestral**) can reliably automate web interactions when provided with page-specific DOM metadata (IDs, names, classes, labels, and button selectors).

Following the **Design Science Research (DSR)** paradigm, the system was empirically evaluated across two core use cases—**form filling** and **product selection**—comparing metadata-enhanced prompts against baseline runs:

- **>90% success rate** achieved with selective DOM metadata injection
- **Reduced retries, code inaccuracies, and generation latency**
- **Statistically validated findings** demonstrating the value of context-aware prompting

## Features

- **Home Showcase** — Thesis overview, key empirical metrics, and the 4-step automation pipeline
- **Form Filling (`/form`)** — Controlled target exposing `#title`, `#details`, and `#postStoryButton`
- **Product Selection (`/products`)** — E-commerce catalog with slugified button IDs and `data-product-name` attributes
- **Quick View (`/additional-products`)** — Multi-step variant selection (color & size) modal
- **Checkout Flow (`/checkout`)** — Cart management, promo code (`SAVE10`), and order summary
- **AI Automation Assistant** — Floating assistant with route-aware example prompts, a **live DOM metadata inspector** (`extractPageMetadata()`), and a dark editor-style code viewer with one-click copy
- **Standalone Demo Mode** — When deployed without the local FastAPI/Ollama backend, the assistant generates a sample Python/Selenium script directly from the current page's live extracted DOM metadata
- **Future Work Pages** — `/responsive` and `/edge` planned evaluation testbeds

## Tech Stack

- **Frontend:** React 19, Vite 6, React Router 7, Zustand 5
- **Styling:** Tailwind CSS v4, DaisyUI v5
- **UI & Feedback:** Headless UI, Heroicons, React Icons, React Hot Toast, SweetAlert2, React Fast Marquee
- **Automation & LLM Backend (optional, run locally):** FastAPI, Ollama (`CodeQwen` / `Codestral`), Selenium

## Local Development

```bash
npm install
npm run dev
```

To connect a local backend API, copy `.env.example` to `.env` and set:

```env
VITE_API_BASE_URL=http://localhost:8000
```

## Production Build

```bash
npm run build
npm run preview
```

SPA routing on Vercel is configured via `vercel.json`.
