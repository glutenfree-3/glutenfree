'use strict';

const element = id => document.getElementById(id);

async function readIndex(path) {
  const response = await fetch('../data/' + path, {cache: 'no-cache'});
  if (!response.ok) throw new Error();
  return response.json();
}

async function showExtras() {
  const loading = element('extrasLoading');
  try {
    const [inventory, artwork] = await Promise.all([readIndex('movie-inventory.json'), readIndex('movie-extras.json')]);
    const movies = inventory.filter(movie => !movie.locked && movie.youtubeId).sort((a, b) => a.sortOrder - b.sortOrder);
    const movieId = new URLSearchParams(location.search).get('movie');
    const selected = movies.find(movie => movie.id === movieId) || movies[0];
    if (!selected) {
      loading.textContent = '公開中の動画はありません。';
      return;
    }
    for (const movie of movies) {
      const link = document.createElement('a');
      link.href = '?movie=' + encodeURIComponent(movie.id);
      link.textContent = movie.title;
      if (movie === selected) link.setAttribute('aria-current', 'page');
      element('extrasNav').append(link);
    }
    element('extrasTitle').textContent = selected.title;
    const assets = artwork.filter(asset => asset.movie === selected.id && /^images\/movie-extras\/[^/?#]+\.png$/.test(asset.src));
    for (const asset of assets) {
      const figure = document.createElement('figure');
      const link = document.createElement('a');
      link.href = '../' + asset.src;
      link.target = '_blank';
      link.rel = 'noopener';
      const image = document.createElement('img');
      image.src = link.href;
      image.alt = asset.name;
      image.loading = 'lazy';
      const caption = document.createElement('figcaption');
      caption.textContent = asset.name;
      link.append(image);
      figure.append(link, caption);
      element('extrasArtwork').append(figure);
    }
    element('extrasStatus').textContent = assets.length ? '' : 'この動画の制作素材は準備中です。';
    element('materials').hidden = false;
    loading.hidden = true;
  } catch {
    loading.textContent = '制作素材を読み込めませんでした。ページを再読み込みしてください。';
  }
}

showExtras();
