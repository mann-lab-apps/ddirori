const whiteKeys = [
  ['도', 60], ['레', 62], ['미', 64], ['파', 65], ['솔', 67], ['라', 69], ['시', 71],
  ['높은 도', 72], ['높은 레', 74], ['높은 미', 76], ['높은 파', 77],
];
const blackKeys = [1, 2, 4, 5, 6, 8, 9];
const chords = [
  ['C', '장3화음'], ['Dm', '단3화음'], ['Em', '단3화음'], ['F', '장3화음'],
  ['G', '장3화음'], ['Am', '단3화음'], ['Bdim', '감3화음'],
];

export function renderPianoChordCards() {
  return chords.map(([symbol, quality], root) => {
    const selected = [root, root + 2, root + 4];
    const selectedKeys = selected.map(index => whiteKeys[index]);
    const names = selectedKeys.map(([name]) => name).join(' · ');
    const midi = selectedKeys.map(([, note]) => note).join(' ');
    const whites = whiteKeys.map(([name], index) =>
      selected.includes(index) ? `<span data-selected>${name.replace('높은 ', '')}</span>` : '<span></span>');
    const blacks = blackKeys.map(index =>
      `<i style="--key-position:${index}"></i>`);
    return `<li class="score-chord-card">
        <h2>${symbol} <span>${quality}</span></h2>
        <p>${names}</p>
        <div class="score-chord-keyboard" aria-hidden="true">
          ${whites.join('')}
          ${blacks.join('')}
        </div>
        <button class="button outline small score-chord-play" type="button" hidden
                data-chord="${symbol}" data-midi="${midi}" aria-label="${symbol} 코드 듣기">소리 듣기</button>
      </li>`;
  }).join('\n      ');
}
