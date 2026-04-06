// put your own hugging face token here
const API_TOKEN = '';
const MODEL_URL = 'https://router.huggingface.co/hf-inference/models/stabilityai/stable-diffusion-xl-base-1.0';

const styles = {
  'Realistic':    ', ultra realistic, 8K, photographic, detailed',
  'Anime':        ', anime style, studio ghibli, vibrant colors, detailed anime art',
  'Cartoon':      ', cartoon style, colorful, playful, cel-shaded',
  'Oil Painting': ', oil painting, classical art, brush strokes, canvas texture',
  'Cyberpunk':    ', cyberpunk style, neon lights, futuristic, sci-fi, dark atmosphere',
  'Watercolor':   ', watercolor painting, soft washes, delicate, artistic'
};

export async function generateImage(prompt, style) {
  if (!API_TOKEN) throw new Error('Add your HF API token in src/utils/api.js');

  const full = prompt.trim() + (styles[style] || '');

  const res = await fetch(MODEL_URL, {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + API_TOKEN,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ inputs: full })
  });

  if (!res.ok) {
    try {
      const err = await res.json();
      throw new Error(err.error || 'API failed (' + res.status + ')');
    } catch (e) {
      if (e.message.includes('API failed')) throw e;
      throw new Error('API failed with status ' + res.status);
    }
  }

  const blob = await res.blob();
  if (!blob || blob.size === 0) throw new Error('Empty response from API');
  return { blob, url: URL.createObjectURL(blob) };
}

export const ART_STYLES = ['Realistic', 'Anime', 'Cartoon', 'Oil Painting', 'Cyberpunk', 'Watercolor'];
