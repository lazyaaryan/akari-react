# Akari — AI Image Generator (React)

AI-powered image generator built with React + Vite. Uses the Hugging Face Inference API (FLUX.1-schnell) to generate images from text prompts.

## Features

- **Text-to-Image Generation** — 6 art styles (Realistic, Anime, Cyberpunk, etc.)
- **Gallery** — Save, search, filter, sort, and paginate generated images
- **Favorites** — Like/unlike images and filter by favorites
- **Dark/Light Mode** — Theme toggle with localStorage persistence
- **Download** — Save generated images locally
- **Rate-Limit Handling** — Auto-retries on 429/503 with exponential backoff

## Setup

```bash
npm install
npm run dev
```

Create a `.env.local` file in the project root:

```env
VITE_HF_TOKEN=your_huggingface_token_here
```

Get your token from [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens).

## Deployment (Vercel)

Add `VITE_HF_TOKEN` as an environment variable in your Vercel project settings. Redeploy after adding.

## Tech Stack

React 19 · Vite · Hugging Face Inference API · FLUX.1-schnell · localStorage · Vanilla CSS
