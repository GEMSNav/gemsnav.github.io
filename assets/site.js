const preview = document.querySelector('.preview-dialog');
const previewImage = preview.querySelector('.preview-image');
const previewVideo = preview.querySelector('.preview-video');
const previewTitle = document.querySelector('#preview-title');
const previewOriginal = document.querySelector('#preview-original');

if (typeof preview.showModal === 'function') {
  for (const link of document.querySelectorAll('[data-preview]')) {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      const isVideo = link.dataset.preview === 'video';
      previewTitle.textContent = link.dataset.title;
      previewOriginal.href = link.href;
      previewImage.hidden = isVideo;
      previewVideo.hidden = !isVideo;

      if (isVideo) {
        previewVideo.src = link.href;
      } else {
        previewImage.alt = link.querySelector('img').alt;
        previewImage.src = link.href;
      }

      preview.showModal();
      if (isVideo) previewVideo.play().catch(() => {});
    });
  }

  preview.addEventListener('close', () => {
    if (previewVideo.hasAttribute('src')) {
      previewVideo.pause();
      previewVideo.removeAttribute('src');
      previewVideo.load();
    }
    previewImage.removeAttribute('src');
  });
}

const copyButton = document.querySelector('#copy-citation');
const citation = document.querySelector('#bibtex');
const copyStatus = document.querySelector('#copy-status');
let copyTimer;

copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  window.clearTimeout(copyTimer);
  try {
    await navigator.clipboard.writeText(citation.textContent);
    copyButton.textContent = 'Copied';
    copyStatus.textContent = 'BibTeX copied to clipboard.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyButton.textContent = 'Text selected';
    copyStatus.textContent = 'BibTeX selected. Use your copy shortcut to copy it.';
  }
  copyTimer = window.setTimeout(() => {
    copyButton.textContent = 'Copy BibTeX';
    copyStatus.textContent = '';
  }, 2400);
});
