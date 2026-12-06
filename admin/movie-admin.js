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
let saving = false;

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

function base64(bytes) {
  return btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(''));
}

function decodeData(content) {
  return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(content), char => char.charCodeAt(0))));
}

form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('input', () => {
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
  select(items[0]);
  find('add').focus();
});

publish.addEventListener('submit', async event => {
  event.preventDefault();
  if (saving) return;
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
  if (!window.confirm('現在の一覧を公開サイトに反映しますか？')) return;

  const headers = {
    Accept: 'application/vnd.github+json',
    Authorization: 'Bearer ' + publish.elements.token.value,
    'X-GitHub-Api-Version': '2022-11-28'
  };
  publish.elements.token.value = '';
  saving = true;
  find('editor').inert = true;
  find('publishButton').disabled = true;
  message.textContent = 'GitHubに公開中…';
  try {
    const current = await fetch(repositoryFile + '?ref=main', {headers, cache: 'no-store'});
    if (!current.ok) throw new Error('GitHubの読み込みに失敗しました。トークンと対象リポジトリを確認してください。');
    const file = await current.json();
    if (JSON.stringify(decodeData(file.content)) !== baseline) {
      throw new Error('GitHubに新しい変更があります。編集内容を控えてから、ページを再読み込みしてください。');
    }
    const result = await fetch(repositoryFile, {
      method: 'PUT',
      headers: {...headers, 'Content-Type': 'application/json'},
      body: JSON.stringify({
        branch: 'main', sha: file.sha, message: 'Update Movie Inventory',
        content: base64(new TextEncoder().encode(JSON.stringify(data, null, 2) + '\n'))
      })
    });
    if (result.status === 409) throw new Error('同時に変更がありました。編集内容を控えてから、ページを再読み込みしてください。');
    if (!result.ok) throw new Error('GitHubに保存できませんでした。Contentsの書き込み権限を確認してください。');
    baseline = JSON.stringify(data);
    const selectedId = selected?.id;
    items = data;
    select(items.find(item => item.id === selectedId) || items[0]);
    message.textContent = 'GitHubに保存しました。GitHub Pagesの更新後にサイトへ反映されます。';
  } catch (error) {
    message.textContent = error.message || '公開に失敗しました。';
  } finally {
    delete headers.Authorization;
    saving = false;
    find('editor').inert = false;
    find('publishButton').disabled = false;
  }
});

window.addEventListener('beforeunload', event => {
  if (baseline && JSON.stringify(serialize()) !== baseline) event.preventDefault();
});

fetch('../data/movie-inventory.json', {cache: 'no-cache'}).then(response => {
  if (!response.ok) throw new Error();
  return response.json();
}).then(data => {
  baseline = JSON.stringify(data);
  items = data;
  select(items[0]);
  find('editor').hidden = false;
  publish.hidden = false;
  find('status').textContent = '動画情報と制作者コメントを編集できます。';
}).catch(() => {
  find('status').textContent = '動画一覧を読み込めませんでした。ページを再読み込みしてください。';
});
