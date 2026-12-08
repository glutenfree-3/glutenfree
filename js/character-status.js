const characterStatusData = [
  {
    id: "midori",
    nameJa: "雨水 翠",
    nameEn: "AMAMI MIDORI",
    color: "#C4FF00",
    style: ["見極め・一撃型", "大振りに見えて、判断は冷静。"],
    aside: "猫が通ると戦闘は一時停止。",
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
    style: ["前衛・パワー型", "黒鉄の大剣で仲間の前に立つ。"],
    aside: "注射の待合室でだけ借りてきた猫。",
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
    style: ["双銃・技巧型", "経験値で戦いの流れを読む。"],
    aside: "お茶請けが出ると話が長い。",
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
    style: ["連撃・スピード型", "軽い身のこなしでテンポを握る。"],
    aside: "勝利ポーズは可愛いよりかっこよく。",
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
    style: ["広域・制圧型", "雨と蛇腹剣で場を支配する。"],
    aside: "降水確率は本人に聞いた方が早い。",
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
    style: ["幻惑・かく乱型", "変化と身軽さで相手を翻弄。"],
    aside: "たけのこご飯の匂いで任務中断。",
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
    style: ["火焔・突破型", "神力で一気に押し切る。"],
    aside: "火の神なのにこたつから出ない。",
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
function createCharacterStatus(panel) {
  const chart = panel.querySelector('.status-plot');
  const title = panel.querySelector('title');
  const description = panel.querySelector('desc');
  const unit = panel.querySelector('#statusUnit');
  const styleName = panel.querySelector('#statusStyle');
  const assessment = panel.querySelector('#statusAssessment');
  const aside = panel.querySelector('#statusAside');
  const charactersById = new Map(characterStatusData.map(character => [character.id, character]));
  const svgNamespace = 'http://www.w3.org/2000/svg';
  const [centerX, centerY] = [195, 123];
  const radius = 92;
  let activeCharacter;

  function svgElement(name, attributes, label) {
    const element = document.createElementNS(svgNamespace, name);
    for (const [key, value] of Object.entries(attributes))element.setAttribute(key, value);
    if (label !== undefined)element.textContent = label;
    return element;
  }

  function draw({nameJa, color, stats, style, aside: note}, index) {
    const angles = stats.map((_, axis) => -Math.PI / 2 + axis * 2 * Math.PI / stats.length);
    const point = (axis, distance) => [
      centerX + Math.cos(angles[axis]) * distance,
      centerY + Math.sin(angles[axis]) * distance
    ];
    const polygon = (className, getRadius) => svgElement('polygon', {
      class: className,
      points: stats.map((stat, axis) => point(axis, getRadius(stat)).join(',')).join(' ')
    });
    const graph = document.createDocumentFragment();

    panel.style.setProperty('--status-accent', color);
    unit.textContent = 'UNIT ' + String(index + 1).padStart(2, '0');
    [styleName.textContent, assessment.textContent] = style;
    aside.textContent = note;
    title.textContent = nameJa + 'の能力値';
    description.textContent = '0〜100の7軸。' + stats.map(stat => stat.labelJa + ' ' + stat.value).join('、') + '。';

    for (const level of [100, 80, 60, 40, 20]) {
      graph.append(polygon(level === 100 ? 'status-grid status-grid-max' : 'status-grid', () => radius * level / 100));
    }
    stats.forEach((_, axis) => {
      const [x, y] = point(axis, radius + 5);
      const [tickX, tickY] = point(axis, radius - 4);
      graph.append(
        svgElement('line', {
          class: axis >= 5 ? 'status-axis status-unique' : 'status-axis',
          x1: centerX, y1: centerY, x2: x, y2: y
        }),
        svgElement('line', {class: 'status-tick', x1: tickX, y1: tickY, x2: x, y2: y})
      );
    });

    graph.append(polygon('status-shape', stat => radius * stat.value / 100));
    stats.forEach((stat, axis) => {
      const [cx, cy] = point(axis, radius * stat.value / 100);
      const [x, y] = point(axis, radius + 17);
      const anchor = axis === 0 ? 'middle' : x < centerX ? 'end' : 'start';
      const labelClass = axis >= 5 ? 'status-label status-unique' : 'status-label';
      graph.append(
        axis >= 5
          ? svgElement('rect', {class: 'status-point status-unique', x: cx - 2.6, y: cy - 2.6, width: 5.2, height: 5.2, transform: 'rotate(45 ' + cx + ' ' + cy + ')'})
          : svgElement('circle', {class: 'status-point', cx, cy, r: 2.6}),
        svgElement('text', {class: labelClass, 'text-anchor': anchor, x, y, dy: '.35em'}, stat.labelJa)
      );
    });
    chart.replaceChildren(graph);
  }

  return {
    show(id) {
      const character = charactersById.get(id);
      if (!character || character === activeCharacter) return;
      activeCharacter = character;
      draw(character, characterStatusData.indexOf(character));
    }
  };
}
