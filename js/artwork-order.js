const gfArtworkOrder = (() => {
  const home = [
    {src:'images/visual-01.png?v=clean-rgb', name:'MORNING MODE', code:'01', portraitFocus:'75%'},
    {src:'images/visual-02.png?v=clean-rgb', name:'TACTICAL SIDE', code:'02', portraitFocus:'91%'},
    {src:'images/visual-03.png?v=clean-rgb', name:'DOUBLE STACK', code:'03', portraitFocus:'84%'},
    {src:'images/visual-04.png?v=clean-rgb', name:'HOOD ERROR', code:'04', portraitFocus:'52%'},
    {src:'images/visual-05.png?v=clean-rgb', name:'ARCADE MODE', code:'05', portraitFocus:'72%'}
  ];
  // Keep src as the stable ID used by existing artwork orders.
  home.forEach(artwork => {
    artwork.displaySrc = artwork.src.replace(/\.png(?:\?.*)?$/, '.webp');
  });
  const url = new URL('../data/artwork-order.json', document.currentScript.src);
  let request;
  function parse(data) {
    if (!data || Array.isArray(data) || typeof data !== 'object') throw new Error('Invalid artwork order');
    return Object.fromEntries(Object.entries(data).filter(([key, paths]) =>
      /^(?:home|(?:gallery|movie):[a-z0-9-]+)$/.test(key) &&
      Array.isArray(paths) && paths.every(path => typeof path === 'string')
    ));
  }
  function parseText(text) {
    try {
      return parse(JSON.parse(text));
    } catch (error) {
      // A pasted replacement can leave the initial empty object at the end.
      const restored = text.replace(/\s*\{\s*\}\s*$/, '');
      if (!(error instanceof SyntaxError) || restored === text) throw error;
      return parse(JSON.parse(restored));
    }
  }
  function load() {
    request ??= fetch(url, {cache: 'no-cache'}).then(response => {
      if (!response.ok) throw new Error('Artwork order unavailable');
      return response.text();
    }).then(parseText).catch(error => {
      request = undefined;
      throw error;
    });
    return request;
  }
  function id(src) {
    const path = src.split('?')[0];
    try { return decodeURIComponent(path); } catch { return path; }
  }
  function arrange(items, paths) {
    if (!paths?.length) return [...items];
    const ranks = new Map(paths.map((path, rank) => [path, rank]));
    return [...items].sort((a, b) =>
      (ranks.get(id(a.src)) ?? paths.length) - (ranks.get(id(b.src)) ?? paths.length)
    );
  }
  return {home,load,parseText,id,arrange};
})();
