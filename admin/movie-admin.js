'use strict';

const repositoryFile = 'https://api.github.com/repos/glutenfree-3/glutenfree/contents/data/movie-inventory.json';
const find = id => document.getElementById(id);
const form = find('details');
const publish = find('publish');
const fields = form.elements;
const editableNames = ['title', 'character', 'genre', 'description', 'creatorNote', 'sortOrder', 'thumbnail'];
const youtubeIdPattern = /^[a-zA-Z0-9_-]{11}$/;
const thumbnailPreview = find('thumbnailPreview');
let items = [];
let baseline = '';
let selected;
let preparing = false;

function videoId(value) {
  if (!value.trim()) return '';
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' || url.port || url.username || url.password) return '';
    const [, section, id] = url.pathname.split('/');
    let candidate = '';
    if (url.hostname === 'youtu.be') candidate = section;
    const youtubeHosts = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'www.youtube-nocookie.com'];
    if (youtubeHosts.includes(url.hostname)) {
      if (section === 'watch') candidate = url.searchParams.get('v');
      else if (['shorts', 'embed', 'live'].includes(section)) candidate = id;
    }
    return youtubeIdPattern.test(candidate || '') ? candidate : '';
  } catch {
    return '';
  }
}

function imageURL(value) {
  if (/^images\/[a-zA-Z0-9_./%() -]+(?:\?[a-zA-Z0-9_=&.-]+)?$/.test(value) && !value.includes('..')) {
    return new URL('../' + value, location.href).href;
  }
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch {
    return '';
  }
}

function renderList() {
  const entries = [...items].sort((a, b) => a.sortOrder - b.sortOrder).map(item => {
    const row = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = item.locked ? '??? · LOCKED' : item.title || '無題の動画';
    button.setAttribute('aria-pressed', String(item === selected));
    button.addEventListener('click', () => {
      select(item);
      fields.title.focus();
    });
    row.append(button);
    return row;
  });
  find('items').replaceChildren(...entries);
}

function select(item) {
  selected = item;
  form.hidden = !selected;
  renderList();
  if (!selected) return;
  for (const name of editableNames) fields[name].value = item[name] ?? '';
  fields.youtube.value = item.youtubeUrl ?? (item.youtubeId ? 'https://youtu.be/' + item.youtubeId : '');
  fields.locked.checked = item.locked;
  fields.isNew.checked = item.isNew;
  renderPreview();
}

function renderPreview() {
  const locked = selected.locked;
  const id = videoId(fields.youtube.value);
  fields.youtube.required = !locked;
  fields.youtube.disabled = locked;
  fields.youtube.setCustomValidity(!locked && fields.youtube.value && !id ? '対応するYouTubeのURLを入力してください。' : '');
  fields.thumbnail.setCustomValidity(!locked && fields.thumbnail.value.trim() && !imageURL(fields.thumbnail.value.trim()) ? 'HTTPSの画像URL、または images/ から始まる画像パスを入力してください。' : '');
  find('lockHelp').hidden = !locked;
  find('titlePreview').textContent = locked ? 'UNKNOWN ITEM' : fields.title.value.trim() || '曲名';
  find('metaPreview').textContent = locked ? 'ACCESS DENIED' :
    [fields.character.value && fields.character.selectedOptions[0].textContent, fields.genre.value].filter(Boolean).join(' / ');
  find('descriptionPreview').textContent = locked ? '' : fields.description.value;
  find('notePreview').textContent = locked || !fields.creatorNote.value.trim() ? '' : "CREATOR'S NOTE\n" + fields.creatorNote.value;
  const source = locked ? '' : imageURL(fields.thumbnail.value.trim()) || (id ? 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg' : '');
  if (source && thumbnailPreview.getAttribute('src') !== source) {
    thumbnailPreview.hidden = false;
    thumbnailPreview.src = source;
  } else if (!source) {
    thumbnailPreview.hidden = true;
    thumbnailPreview.removeAttribute('src');
  }
}

function serialize() {
  return [...items].sort((a, b) => a.sortOrder - b.sortOrder).map(({youtubeUrl, ...item}) => {
    if (!item.locked) return item;
    return {...item, title: '???', character: '', accentColor: '', youtubeId: '', thumbnail: '', icon: '', genre: '', description: '', creatorNote: '', isNew: false};
  });
}

function validationError(item) {
  if (!Number.isSafeInteger(item.sortOrder) || item.sortOrder < 1) return '表示順を1以上の整数で入力してください。';
  if (item.locked) return '';
  if (!item.title) return '曲名を入力してください。';
  if (!youtubeIdPattern.test(item.youtubeId || '')) return '対応するYouTubeのURLを入力してください。';
  if (item.thumbnail && !imageURL(item.thumbnail)) return 'サムネイルのURLを確認してください。';
  return '';
}

function resetPublishing() {
  find('githubEdit').hidden = true;
  find('manualCopy').hidden = true;
  find('publishData').value = '';
  find('publishStatus').textContent = '';
}

async function readGitHubInventory() {
  const current = await fetch(repositoryFile + '?ref=main', {
    cache: 'no-store',
    signal: AbortSignal.timeout(8000)
  });
  if (!current.ok) throw new Error('GitHubから最新データを確認できませんでした。時間をおいてから再試行してください。');
  const file = await current.json();
  return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(file.content), char => char.charCodeAt(0))));
}

form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('input', () => {
  resetPublishing();
  for (const name of editableNames) {
    selected[name] = name === 'sortOrder' ? fields[name].valueAsNumber : fields[name].value.trim();
  }
  selected.youtubeUrl = fields.youtube.value.trim();
  selected.youtubeId = videoId(selected.youtubeUrl);
  selected.locked = fields.locked.checked;
  selected.isNew = fields.isNew.checked;
  renderList();
  renderPreview();
});

thumbnailPreview.addEventListener('error', () => { thumbnailPreview.hidden = true; });
find('add').addEventListener('click', () => {
  resetPublishing();
  const sortOrder = Math.max(0, ...items.map(item => item.sortOrder || 0)) + 1;
  const item = {
    id: crypto.randomUUID(), title: '', character: '', accentColor: '', youtubeId: '', thumbnail: '',
    icon: '', genre: '', description: '', creatorNote: '', locked: false, unlockCondition: null, isNew: true, sortOrder
  };
  items.push(item);
  select(item);
  fields.title.focus();
});

find('remove').addEventListener('click', () => {
  if (!window.confirm('選択した動画を一覧から削除しますか？変更は公開するまでサイトに反映されません。')) return;
  items = items.filter(item => item !== selected);
  resetPublishing();
  select(items[0]);
  find('add').focus();
});

publish.addEventListener('submit', async event => {
  event.preventDefault();
  if (preparing) return;
  resetPublishing();
  const message = find('publishStatus');
  const invalid = items.find(item => validationError(item));
  if (invalid) {
    select(invalid);
    message.textContent = validationError(invalid);
    form.reportValidity();
    return;
  }
  const data = serialize();
  if (JSON.stringify(data) === baseline) {
    message.textContent = '公開する変更はありません。';
    return;
  }

  preparing = true;
  find('editor').inert = true;
  find('publishButton').disabled = true;
  message.textContent = 'GitHubの最新データを確認中…';
  const output = JSON.stringify(data, null, 2) + '\n';
  // Start the clipboard operation inside the user gesture for Safari.
  const copied = navigator.clipboard?.writeText(output).then(() => true, () => false);
  try {
    const current = await readGitHubInventory();
    if (JSON.stringify(current) !== baseline) {
      message.textContent = 'GitHubに新しい変更があります。編集内容を控えてから、ページを再読み込みしてください。';
      return;
    }
    find('githubEdit').hidden = false;
    if (await copied) {
      message.textContent = 'コピーしました。続けてGitHubの編集画面を開いてください。';
    } else {
      const manual = find('publishData');
      manual.value = output;
      find('manualCopy').hidden = false;
      manual.focus();
      manual.select();
      message.textContent = '公開用データをコピーしてから、GitHubの編集画面を開いてください。';
    }
  } catch {
    message.textContent = 'GitHubから最新データを確認できませんでした。時間をおいてから再試行してください。';
  } finally {
    preparing = false;
    find('editor').inert = false;
    find('publishButton').disabled = false;
  }
});

window.addEventListener('beforeunload', event => {
  if (baseline && JSON.stringify(serialize()) !== baseline) event.preventDefault();
});

readGitHubInventory().catch(() => fetch('../data/movie-inventory.json', {cache: 'no-cache'}).then(response => {
  if (!response.ok) throw new Error();
  return response.json();
})).then(data => {
  baseline = JSON.stringify(data);
  items = data;
  select(items[0]);
  find('editor').hidden = false;
  publish.hidden = false;
  find('status').textContent = '動画情報と制作者コメントを編集できます。';
}).catch(() => {
  find('status').textContent = '動画一覧を読み込めませんでした。ページを再読み込みしてください。';
});
