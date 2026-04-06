import React, { useState } from 'react';
import { generateImage, ART_STYLES } from '../utils/api';

export default function Generator({ onSave, showToast, setLoading }) {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Realistic');
  const [preview, setPreview] = useState(null);
  const [busy, setBusy] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      showToast('Enter a prompt first', 'error');
      return;
    }

    setBusy(true);
    setLoading(true);

    try {
      const res = await generateImage(prompt.trim(), style);
      setPreview({ url: res.url, blob: res.blob, prompt: prompt.trim(), style });
      showToast('Image generated! ✨', 'success');
    } catch (err) {
      showToast(err.message || 'Generation failed', 'error');
    } finally {
      setBusy(false);
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!preview) return;
    const a = document.createElement('a');
    a.href = preview.url;
    a.download = 'ai-image-' + Date.now() + '.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('Download started ⬇', 'info');
  };

  const handleSave = () => {
    if (!preview) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      onSave({
        id: Date.now().toString(36) + Math.random().toString(36).substr(2, 6),
        prompt: preview.prompt,
        style: preview.style,
        imageUrl: reader.result,
        date: new Date().toISOString(),
        liked: false
      });
      showToast('Saved to gallery! 💾', 'success');
      setPreview(null);
    };
    reader.readAsDataURL(preview.blob);
  };

  return (
    <section className="generator">
      <div className="generator__container">
        <div className="generator__hero">
          <h2 className="generator__heading">CREATE<br />YOUR ART</h2>
          <p className="generator__sub">Describe your vision. Let AI bring it to life.</p>
        </div>

        <div className="generator__form">
          <div className="generator__input-group">
            <textarea
              className="generator__textarea"
              placeholder="A warrior standing on a mountain peak at dawn..."
              rows={3}
              maxLength={500}
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
            />
            <span className="generator__char-count">{prompt.length}/500</span>
          </div>

          <div className="generator__controls">
            <div className="generator__style-picker">
              <label className="generator__label">ART STYLE</label>
              <select
                className="generator__select"
                value={style}
                onChange={e => setStyle(e.target.value)}
              >
                {ART_STYLES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <button
              className="btn btn--primary"
              onClick={handleGenerate}
              disabled={busy}
            >
              GENERATE
            </button>
          </div>
        </div>

        {preview && (
          <div className="generator__preview">
            <div className="preview-card">
              <img className="preview-card__img" src={preview.url} alt="Generated" />
              <div className="preview-card__actions">
                <button className="btn btn--primary" onClick={handleDownload}>DOWNLOAD</button>
                <button className="btn btn--outline" onClick={handleSave}>SAVE TO GALLERY</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
