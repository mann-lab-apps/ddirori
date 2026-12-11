const whiteKeys = [
  ['도', 60, 'C4'], ['레', 62, 'D4'], ['미', 64, 'E4'], ['파', 65, 'F4'],
  ['솔', 67, 'G4'], ['라', 69, 'A4'], ['시', 71, 'B4'], ['높은 도', 72, 'C5'],
  ['높은 레', 74, 'D5'], ['높은 미', 76, 'E5'], ['높은 파', 77, 'F5'],
];
const blackKeys = [1, 2, 4, 5, 6, 8, 9];
const bassKeys = [
  ['솔', 43, 'G2'], ['라', 45, 'A2'], ['시', 47, 'B2'], ['도', 48, 'C3'],
  ['레', 50, 'D3'], ['미', 52, 'E3'], ['파', 53, 'F3'], ['솔', 55, 'G3'], ['라', 57, 'A3'],
];
const bassBlackKeys = [1, 2, 4, 5, 7, 8];
const noteLayouts = {
  treble: { keys: whiteKeys.slice(0, 8), blackPositions: blackKeys.filter(index => index < 8) },
  bass: { keys: bassKeys, blackPositions: bassBlackKeys },
  ledger: { keys: [['시', 59, 'B3'], ...whiteKeys.slice(0, 3)], blackPositions: [2, 3] },
};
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

export function renderPianoStaffNotes(layout) {
  const { keys } = noteLayouts[layout];
  return keys.map(([name, , pitch], index) =>
    `<span class="score-staff-note" data-staff-note="${pitch}" style="--staff-step:${index}">
            <span class="score-staff-head"></span>
            <span class="score-staff-label">${name}</span>
          </span>`).join('\n          ');
}

export function renderPianoNoteKeys(layout) {
  const { keys, blackPositions } = noteLayouts[layout];
  const whites = keys.map(([name, midi, pitch]) =>
    `<button type="button" disabled aria-label="${name} ${pitch} 소리 듣기"
                data-name="${name}" data-midi="${midi}" data-piano-note="${pitch}">
          <span>${name.replace('높은 ', '')}</span><span>${pitch}</span>
        </button>`);
  const blacks = blackPositions.map(index =>
    `<i aria-hidden="true" style="--key-position:${index}"></i>`);
  return [...whites, ...blacks].join('\n        ');
}
