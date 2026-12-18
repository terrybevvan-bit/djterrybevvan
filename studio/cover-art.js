(() => {
  const form = document.getElementById('coverArtForm');
  const status = document.getElementById('coverStatus');
  const button = document.getElementById('coverGenerate');
  const results = document.getElementById('coverResults');
  const keyInput = document.getElementById('coverKey');
  let urls = [];
  keyInput.addEventListener('change', () => {
    if (keyInput.value.trim()) window.StudioSession?.setKey(keyInput.value.trim());
    keyInput.value = '';
  });
  const encode = (canvas, quality) => new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Could not prepare the JPEG download.')), 'image/jpeg', quality));
  async function exportJpeg(image, size, limit = Infinity) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Your browser could not prepare the artwork downloads.');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, size, size);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(image, 0, 0, size, size);
    for (const quality of [0.95, 0.9, 0.8, 0.7, 0.6, 0.45, 0.3]) {
      const blob = await encode(canvas, quality);
      if (blob.size < limit) return blob;
    }
    throw new Error('Could not fit the SoundCloud artwork under 2 MB.');
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true; form.setAttribute('aria-busy', 'true');
    status.textContent = 'Creating your cover art. High-quality generation can take a few minutes…';
    const title = form.elements.title.value.trim();
    const producer = form.elements.producer.value.trim();
    if (keyInput.value.trim()) window.StudioSession?.setKey(keyInput.value.trim());
    keyInput.value = '';
    try {
      const response = await fetch('/api/song-creator/cover-art', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, producer, lyrics: form.elements.lyrics.value,
          key: window.StudioSession?.getKey() || '' }),
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || (response.status === 401 ? 'Your studio session expired. Reload and sign in again.' : 'Artwork generation failed. Please try again.'));
      }
      const data = await response.json();
      const image = new Image();
      image.src = `data:image/png;base64,${data.image}`;
      await image.decode();
      status.textContent = 'Preparing your SoundCloud and DistroKid downloads…';
      const distro = await exportJpeg(image, 3000);
      const soundcloud = await exportJpeg(image, 1600, 2000000);
      const nextUrls = [URL.createObjectURL(distro), URL.createObjectURL(soundcloud)];
      const filename = title.replace(/[^a-z0-9_-]+/gi, '-').replace(/^-|-$/g, '').slice(0, 100) || 'cover-art';
      const links = [document.getElementById('coverDistrokid'), document.getElementById('coverSoundcloud')];
      links.forEach((link, i) => { link.href = nextUrls[i]; link.download = `${filename}-${i === 0 ? 'distrokid-3000' : 'soundcloud-1600'}.jpg`; });
      document.getElementById('coverPreview').src = nextUrls[0];
      document.getElementById('coverPreview').alt = `${title} — ${producer} cover art`;
      urls.forEach(url => URL.revokeObjectURL(url)); urls = nextUrls;
      results.hidden = false;
      status.textContent = 'Your artwork is ready. Check the spelling and image details before uploading.';
      button.textContent = 'Create another cover';
    } catch (error) { status.textContent = error.message || 'Artwork generation failed. Please try again.'; }
    finally { button.disabled = false; form.removeAttribute('aria-busy'); }
  });
})();
