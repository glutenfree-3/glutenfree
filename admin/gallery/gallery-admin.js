'use strict';

const field = id => document.getElementById(id);
const dropZone = field('galleryDrop');
const picker = field('galleryFile');
const title = field('galleryTitle');
const destination = field('galleryDestination');
const uploadTarget = field('galleryUploadTarget');
const status = field('galleryStatus');
const preview = field('galleryPreview');
const download = field('galleryDownload');
const publish = field('galleryPublish');
const formats = ['image/jpeg', 'image/png', 'image/webp'];
let prepared;
let selection = 0;

function cleanTitle(value) {
  return value.normalize('NFKC')
    .replace(/[\u0000-\u001f\u007f-\u009f#%<>:"/\\|?*]/g, ' ')
    .replace(/-{2,}/g, '–').replace(/\s+/g, ' ').trim().slice(0, 48).trim();
}

function updateTitle() {
  if (!prepared) return;
  const name = cleanTitle(title.value) || prepared.fallback;
  const [collection, id] = destination.value.split(':');
  const folder = collection === 'movie' ? 'movie-extras' : 'gallery-uploads';
  uploadTarget.href = 'https://github.com/glutenfree-3/glutenfree/upload/main/images/' + folder;
  download.download = id + '--' + prepared.prefix + '--' + name + '.png';
  field('galleryCaption').textContent = name;
}

async function stripPngMetadata(blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  const view = new DataView(bytes.buffer);
  const parts = [bytes.subarray(0, 8)];
  const required = new Set(['IHDR', 'PLTE', 'tRNS', 'IDAT', 'IEND']);
  for (let offset = 8; offset + 12 <= bytes.length;) {
    const end = offset + 12 + view.getUint32(offset);
    if (end > bytes.length) break;
    const type = String.fromCharCode(...bytes.subarray(offset + 4, offset + 8));
    if (required.has(type)) parts.push(bytes.subarray(offset, end));
    if (type === 'IEND') return new Blob(parts, {type: 'image/png'});
    offset = end;
  }
  throw new Error('PNGを作成できませんでした。');
}

async function prepareArtwork(file) {
  if (!file) return;
  const current = ++selection;
  if (prepared) URL.revokeObjectURL(prepared.url);
  prepared = undefined;
  publish.hidden = true;
  preview.hidden = true;
  download.removeAttribute('href');
  field('galleryImage').removeAttribute('src');

  if (!formats.includes(file.type) || file.size > 20_000_000) {
    status.textContent = '20 MB以下のJPG・PNG・WebPを選択してください。';
    return;
  }
  status.textContent = '画素を読み込み、メタデータを除去しています…';
  const original = URL.createObjectURL(file);
  const canvas = document.createElement('canvas');
  try {
    const image = new Image();
    image.src = original;
    await image.decode();
    if (current !== selection) return;
    const {naturalWidth: width, naturalHeight: height} = image;
    if (!width || !height || width * height > 24_000_000) throw new Error('2,400万画素以下の画像を選択してください。');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('このブラウザでは画像を処理できませんでした。');
    context.drawImage(image, 0, 0);
    const encoded = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!encoded) throw new Error('PNGを作成できませんでした。');
    const clean = await stripPngMetadata(encoded);
    if (current !== selection) return;
    if (clean.size > 24_000_000) throw new Error('公開用PNGが24 MBを超えました。ひと回り小さい画像を選択してください。');
    const prefix = new Date().toISOString().replace(/\D/g, '').slice(0, 17) + '-' + crypto.randomUUID().slice(0, 8);
    const fallback = cleanTitle(file.name.replace(/\.[^.]+$/, '')) || 'イラスト';
    prepared = {url: URL.createObjectURL(clean), prefix, fallback};
    download.href = prepared.url;
    field('galleryImage').src = prepared.url;
    updateTitle();
    preview.hidden = false;
    publish.hidden = false;
    status.textContent = '公開用PNGを作成しました。' + width + ' × ' + height + ' px';
  } catch (error) {
    if (current === selection) status.textContent = error instanceof DOMException ? '画像を読み込めませんでした。' : error.message;
  } finally {
    URL.revokeObjectURL(original);
    canvas.width = canvas.height = 0;
  }
}

field('galleryUpload').addEventListener('submit', event => event.preventDefault());
title.addEventListener('input', updateTitle);
destination.addEventListener('change', updateTitle);
picker.addEventListener('change', () => {
  prepareArtwork(picker.files[0]);
  picker.value = '';
});
document.addEventListener('paste', event => {
  if (event.target.closest?.('input:not([type="file"]), textarea, [contenteditable]')) return;
  const clipboardItems = Array.from(event.clipboardData?.items || []);
  const image = clipboardItems.find(item => item.kind === 'file' && formats.includes(item.type))?.getAsFile();
  if (!image) return;
  event.preventDefault();
  prepareArtwork(image);
});

field('galleryPaste').addEventListener('click', async () => {
  const current = selection;
  try {
    const items = await navigator.clipboard.read();
    for (const item of items) {
      const type = formats.find(format => item.types.includes(format));
      if (!type) continue;
      const blob = await item.getType(type);
      if (current !== selection) return;
      const extension = type === 'image/jpeg' ? 'jpg' : type.split('/')[1];
      prepareArtwork(new File([blob], '貼り付けたイラスト.' + extension, {type}));
      return;
    }
    if (current === selection) status.textContent = 'コピーした画像が見つかりませんでした。';
  } catch {
    if (current !== selection) return;
    dropZone.focus();
    status.textContent = '画像をコピーし、この欄で Ctrl+V または ⌘V を使ってください。';
  }
});

for (const type of ['dragenter', 'dragover', 'dragleave', 'drop']) {
  dropZone.addEventListener(type, event => {
    if (!event.dataTransfer.types.includes('Files')) return;
    event.preventDefault();
    dropZone.toggleAttribute('data-drag', type === 'dragenter' || type === 'dragover');
    if (type === 'drop') prepareArtwork(event.dataTransfer.files[0]);
  });
}

fetch('../../data/movie-inventory.json', {cache: 'no-cache'}).then(response => {
  if (!response.ok) throw new Error();
  return response.json();
}).then(movies => {
  const group = field('galleryMovieDestinations');
  for (const movie of movies.sort((a, b) => a.sortOrder - b.sortOrder)) {
    if (movie.locked || !movie.youtubeId || !/^[a-z0-9-]+$/.test(movie.id)) continue;
    const option = document.createElement('option');
    option.value = 'movie:' + movie.id;
    option.textContent = movie.title;
    group.append(option);
  }
  group.hidden = group.childElementCount === 0;
}).catch(() => {
  // Gallery destinations remain available when the movie list cannot be loaded.
});
