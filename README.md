# Akari — AI Image Generator (React)

AI-powered image generator built with React + Vite. Uses the Hugging Face Inference API (Stable Diffusion XL) to generate images from text prompts.

## Features

- **Text-to-Image Generation** — 6 art styles (Realistic, Anime, Cyberpunk, etc.)
- **Gallery** — Save, search, filter, sort, and paginate generated images
- **Favorites** — Like/unlike images and filter by favorites
- **Dark/Light Mode** — Theme toggle with localStorage persistence
- **Download** — Save generated images locally

## Setup

```bash
npm install
npm run dev
```

Add your [Hugging Face API token](https://huggingface.co/settings/tokens) in `src/utils/api.js` to enable image generation.

## Tech Stack

React 19 · Vite · Hugging Face Inference API · localStorage · Vanilla CSS
