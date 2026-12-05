const characterStatusData = [
  {
    id: "midori",
    nameJa: "雨水 翠",
    nameEn: "AMAMI MIDORI",
    color: "#C4FF00",
    stats: [
      { key: "power",        labelJa: "攻撃力",   labelEn: "POWER",         value: 78 },
      { key: "defense",      labelJa: "防御力",   labelEn: "DEFENSE",       value: 70 },
      { key: "speed",        labelJa: "機動力",   labelEn: "SPEED",         value: 82 },
      { key: "technique",    labelJa: "技術力",   labelEn: "TECHNIQUE",     value: 91 },
      { key: "mental",       labelJa: "精神力",   labelEn: "MENTAL",        value: 74 },
      { key: "morningMood",  labelJa: "朝機嫌",   labelEn: "MORNING",       value: 15 },
      { key: "catLove",      labelJa: "猫甘度",   labelEn: "CAT LOVE",      value: 98 }
    ]
  },
  {
    id: "dai",
    nameJa: "火縅 橙",
    nameEn: "HIODOSHI DAI",
    color: "#FF7A1A",
    stats: [
      { key: "power",        labelJa: "攻撃力",   labelEn: "POWER",         value: 96 },
      { key: "defense",      labelJa: "防御力",   labelEn: "DEFENSE",       value: 88 },
      { key: "speed",        labelJa: "機動力",   labelEn: "SPEED",         value: 74 },
      { key: "technique",    labelJa: "技術力",   labelEn: "TECHNIQUE",     value: 72 },
      { key: "mental",       labelJa: "精神力",   labelEn: "MENTAL",        value: 86 },
      { key: "sweetTooth",   labelJa: "甘党度",   labelEn: "SWEETS",        value: 92 },
      { key: "shotResist",   labelJa: "注射耐性", labelEn: "SHOT RESIST",   value: 8 }
    ]
  },
  {
    id: "kotobuki",
    nameJa: "寿 与司郎",
    nameEn: "KOTOBUKI YOSHIRO",
    color: "#D6B13A",
    stats: [
      { key: "power",        labelJa: "攻撃力",   labelEn: "POWER",         value: 74 },
      { key: "defense",      labelJa: "防御力",   labelEn: "DEFENSE",       value: 69 },
      { key: "speed",        labelJa: "機動力",   labelEn: "SPEED",         value: 80 },
      { key: "technique",    labelJa: "技術力",   labelEn: "TECHNIQUE",     value: 95 },
      { key: "mental",       labelJa: "精神力",   labelEn: "MENTAL",        value: 93 },
      { key: "suspicion",    labelJa: "胡散臭さ", labelEn: "SUSPICION",     value: 87 },
      { key: "masterAura",   labelJa: "師匠力",   labelEn: "MASTER AURA",   value: 99 }
    ]
  },
  {
    id: "sho",
    nameJa: "音花 菖",
    nameEn: "OTOKA SHO",
    color: "#9E4DFF",
    stats: [
      { key: "power",        labelJa: "攻撃力",   labelEn: "POWER",         value: 68 },
      { key: "defense",      labelJa: "防御力",   labelEn: "DEFENSE",       value: 60 },
      { key: "speed",        labelJa: "機動力",   labelEn: "SPEED",         value: 90 },
      { key: "technique",    labelJa: "技術力",   labelEn: "TECHNIQUE",     value: 83 },
      { key: "mental",       labelJa: "精神力",   labelEn: "MENTAL",        value: 81 },
      { key: "charm",        labelJa: "愛嬌",     labelEn: "CHARM",         value: 95 },
      { key: "chaosEnergy",  labelJa: "わちゃ力", labelEn: "CHAOS",         value: 88 }
    ]
  },
  {
    id: "tsukumo",
    nameJa: "月雲",
    nameEn: "TSUKUMO",
    color: "#6FA7C8",
    stats: [
      { key: "power",        labelJa: "攻撃力",   labelEn: "POWER",         value: 94 },
      { key: "defense",      labelJa: "防御力",   labelEn: "DEFENSE",       value: 91 },
      { key: "speed",        labelJa: "機動力",   labelEn: "SPEED",         value: 72 },
      { key: "technique",    labelJa: "技術力",   labelEn: "TECHNIQUE",     value: 89 },
      { key: "mental",       labelJa: "精神力",   labelEn: "MENTAL",        value: 97 },
      { key: "divinity",     labelJa: "神格",     labelEn: "DIVINITY",      value: 100 },
      { key: "rainVibes",    labelJa: "しっとり度", labelEn: "RAIN VIBES", value: 98 }
    ]
  },
  {
    id: "hiiro",
    nameJa: "翡彩",
    nameEn: "HIIRO",
    color: "#22B8B0",
    stats: [
      { key: "power",        labelJa: "攻撃力",   labelEn: "POWER",         value: 76 },
      { key: "defense",      labelJa: "防御力",   labelEn: "DEFENSE",       value: 67 },
      { key: "speed",        labelJa: "機動力",   labelEn: "SPEED",         value: 92 },
      { key: "technique",    labelJa: "技術力",   labelEn: "TECHNIQUE",     value: 84 },
      { key: "mental",       labelJa: "精神力",   labelEn: "MENTAL",        value: 79 },
      { key: "appetite",     labelJa: "食い意地", labelEn: "APPETITE",      value: 99 },
      { key: "trickster",    labelJa: "化け猫度", labelEn: "TRICKSTER",     value: 97 }
    ]
  },
  {
    id: "gaku",
    nameJa: "赫空",
    nameEn: "GAKU",
    color: "#E4432A",
    stats: [
      { key: "power",        labelJa: "攻撃力",   labelEn: "POWER",         value: 98 },
      { key: "defense",      labelJa: "防御力",   labelEn: "DEFENSE",       value: 90 },
      { key: "speed",        labelJa: "機動力",   labelEn: "SPEED",         value: 78 },
      { key: "technique",    labelJa: "技術力",   labelEn: "TECHNIQUE",     value: 85 },
      { key: "mental",       labelJa: "精神力",   labelEn: "MENTAL",        value: 88 },
      { key: "loudness",     labelJa: "音圧",     labelEn: "LOUDNESS",      value: 100 },
      { key: "bigBroEnergy", labelJa: "兄貴力",   labelEn: "BIG BRO",       value: 96 }
    ]
  }
];
const statusUiTextJa = {
  title: "STATUS",
  chartTitle: "能力値",
  scaleMax: "MAX 100",
  seriousLabel: "BASIC STATUS",
  uniqueLabel: "UNIQUE STATUS"
};
const statusUiTextEn = {
  title: "STATUS",
  chartTitle: "PARAMETERS",
  scaleMax: "MAX 100",
  seriousLabel: "BASIC STATUS",
  uniqueLabel: "UNIQUE STATUS"
};

function createCharacterStatus(panel) {
  const chart = panel.querySelector('.status-radar');
  const title = panel.querySelector('.status-title');
  const scale = panel.querySelector('.status-scale');
  const languageButtons = [...panel.querySelectorAll('[data-status-language]')];
  const lists = [...panel.querySelectorAll('.status-values dl')];
  const headings = [...panel.querySelectorAll('.status-values h4')];
  const charactersById = new Map(characterStatusData.map(character => [character.id, character]));
  const svgNamespace = 'http://www.w3.org/2000/svg';
  let character;
  let language = 'ja';

  function svgElement(name, attributes, label) {
    const element = document.createElementNS(svgNamespace, name);
    for (const [key, value] of Object.entries(attributes))element.setAttribute(key, value);
    if (label !== undefined)element.textContent = label;
    return element;
  }

  function draw() {
    const {color, stats} = character;
    const english = language === 'en';
    const ui = english ? statusUiTextEn : statusUiTextJa;
    const label = ({labelJa, labelEn}) => english ? labelEn : labelJa;
    const center = [200, 128];
    const radius = 83;
    const angles = stats.map((_, axis) => -Math.PI / 2 + axis * 2 * Math.PI / stats.length);
    const point = (axis, distance) => [
      center[0] + Math.cos(angles[axis]) * distance,
      center[1] + Math.sin(angles[axis]) * distance
    ];
    const points = getRadius => stats.map((stat, axis) => point(axis, getRadius(stat)).join(',')).join(' ');
    const graph = document.createDocumentFragment();

    panel.style.setProperty('--status-accent', color);
    title.textContent = ui.chartTitle;
    title.lang = language;
    scale.textContent = ui.scaleMax;
    headings[0].textContent = ui.seriousLabel;
    headings[1].textContent = ui.uniqueLabel;
    for (const button of languageButtons)button.setAttribute('aria-pressed', String(button.dataset.statusLanguage === language));

    for (const level of [20, 40, 60, 80, 100]) {
      graph.append(svgElement('polygon', {
        class: level === 100 ? 'status-grid status-grid-max' : 'status-grid',
        points: points(() => radius * level / 100)
      }));
    }
    stats.forEach((_, axis) => {
      const [x, y] = point(axis, radius);
      graph.append(svgElement('line', {class: axis >= 5 ? 'status-axis status-unique' : 'status-axis', x1: center[0], y1: center[1], x2: x, y2: y}));
    });
    graph.append(svgElement('polygon', {class: 'status-shape', points: points(stat => radius * stat.value / 100)}));
    stats.forEach((stat, axis) => {
      const [cx, cy] = point(axis, radius * stat.value / 100);
      const [x, y] = point(axis, radius + 15);
      const anchor = axis === 0 ? 'middle' : x < center[0] ? 'end' : 'start';
      graph.append(
        svgElement('circle', {class: 'status-point', cx, cy, r: 2.7}),
        svgElement('text', {
          class: axis >= 5 ? 'status-label status-unique' : 'status-label',
          'text-anchor': anchor, x, y, dy: '.35em'
        }, label(stat))
      );
    });
    chart.replaceChildren(graph);

    lists.forEach((list, index) => {
      list.lang = language;
      const entries = index === 0 ? stats.slice(0, 5) : stats.slice(5);
      list.replaceChildren(...entries.flatMap(stat => {
        const term = document.createElement('dt');
        const value = document.createElement('dd');
        term.textContent = label(stat);
        value.textContent = stat.value;
        return [term, value];
      }));
    });
  }

  for (const button of languageButtons) {
    button.addEventListener('click', () => {
      if (language === button.dataset.statusLanguage) return;
      language = button.dataset.statusLanguage;
      draw();
    });
  }

  return {
    show(id) {
      const nextCharacter = charactersById.get(id);
      if (!nextCharacter || nextCharacter === character) return;
      character = nextCharacter;
      draw();
      panel.scrollTop = 0;
    }
  };
}
