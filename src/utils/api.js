
const API_TOKEN = import.meta.env.VITE_HF_TOKEN || '';
const MODEL_URL = 'https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell';

const MAX_RETRIES = 2;
const RETRY_DELAY_MS = 3000;

const styles = {
  'Realistic':    ', ultra realistic, 8K, photographic, detailed',
  'Anime':        ', anime style, studio ghibli, vibrant colors, detailed anime art',
  'Cartoon':      ', cartoon style, colorful, playful, cel-shaded',
  'Oil Painting': ', oil painting, classical art, brush strokes, canvas texture',
  'Cyberpunk':    ', cyberpunk style, neon lights, futuristic, sci-fi, dark atmosphere',
  'Watercolor':   ', watercolor painting, soft washes, delicate, artistic'
};

function friendlyError(status, body) {
  switch (status) {
    case 401:
      return 'Authentication failed — the API key is invalid or expired.';
    case 429: {
      const wait = body?.estimated_time ? Math.ceil(body.estimated_time) : null;
      return wait
        ? `Rate limited — please wait ~${wait}s and try again.`
        : 'Rate limited — too many requests. Please wait a moment and try again.';
    }
    case 503: {
      const eta = body?.estimated_time ? Math.ceil(body.estimated_time) : null;
      return eta
        ? `Model is loading (~${eta}s). Retrying automatically…`
        : 'Model is loading. Retrying automatically…';
    }
    default:
      return body?.error || `API request failed (HTTP ${status})`;
  }
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function generateImage(prompt, style) {
  if (!API_TOKEN) {
    throw new Error(
      'API key not configured. Set VITE_HF_TOKEN in your .env.local file or Vercel environment variables.'
    );
  }

  const full = prompt.trim() + (styles[style] || '');

  let lastError = null;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const res = await fetch(MODEL_URL, {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + API_TOKEN,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ inputs: full })
    });

    if (res.ok) {
      const blob = await res.blob();
      if (!blob || blob.size === 0) throw new Error('Empty response from API');
      return { blob, url: URL.createObjectURL(blob) };
    }

    let body = null;
    try { body = await res.json(); } catch { /* ignore */ }

    const retryable = res.status === 429 || res.status === 503;
    lastError = friendlyError(res.status, body);

    if (retryable && attempt < MAX_RETRIES) {
      const wait = body?.estimated_time
        ? Math.min(body.estimated_time * 1000, 30000)
        : RETRY_DELAY_MS * (attempt + 1);
      await sleep(wait);
      continue;
    }

    break;
  }

  throw new Error(lastError);
}

export const ART_STYLES = ['Realistic', 'Anime', 'Cartoon', 'Oil Painting', 'Cyberpunk', 'Watercolor'];
