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
const trebleBlackNotes = noteLayouts.treble.blackPositions.map((position, index) => {
  const [lowerName, lowerMidi, lowerPitch] = whiteKeys[position - 1];
  const [upperName, , upperPitch] = whiteKeys[position];
  return {
    position,
    staff: lowerPitch,
    name: `${lowerName}♯ · ${upperName}♭`,
    midi: lowerMidi + 1,
    pitch: lowerPitch.replace('4', '♯4'),
    alias: upperPitch.replace('4', '♭4'),
    shortcut: 'WETYU'[index],
  };
});
const chords = [
  ['C', '장3화음'], ['Dm', '단3화음'], ['Em', '단3화음'], ['F', '장3화음'],
  ['G', '장3화음'], ['Am', '단3화음'], ['Bdim', '감3화음'],
];
const cMajor = [whiteKeys[0], whiteKeys[2], whiteKeys[4]];
const seventhComparison = [
  ['C', '장3화음', cMajor],
  ['C7', '도미넌트 7화음', [...cMajor, ['시♭', 70, 'B♭4']]],
  ['Cmaj7', '장7화음', [...cMajor, whiteKeys[6]]],
];

export function renderPianoChordCards(group) {
  const comparing = group === 'comparison';
  const cards = comparing ? seventhComparison : chords.map(([symbol, quality], root) =>
    [symbol, quality, [whiteKeys[root], whiteKeys[root + 2], whiteKeys[root + 4]]]);
  const heading = comparing ? 'h3' : 'h2';
  return cards.map(([symbol, quality, selectedKeys]) => {
    const names = selectedKeys.map(([name]) => name).join(' · ');
    const midi = selectedKeys.map(([, note]) => note);
    const whites = whiteKeys.map(([name, note]) =>
      midi.includes(note) ? `<span data-selected>${name.replace('높은 ', '')}</span>` : '<span></span>');
    const blacks = blackKeys.map(index => {
      const selected = midi.includes(whiteKeys[index][1] - 1) ? ' data-selected' : '';
      return `<i style="--key-position:${index}"${selected}></i>`;
    });
    const controlLabel = comparing ? `비교에서 ${symbol} 코드 듣기` : `${symbol} 코드 듣기`;
    return `<li class="score-chord-card">
        <${heading}>${symbol} <span>${quality}</span></${heading}>
        <p>${names}</p>
        <div class="score-chord-keyboard" aria-hidden="true">
          ${whites.join('')}
          ${blacks.join('')}
        </div>
        <button class="button outline small score-chord-play" type="button" hidden
                data-chord="${symbol}" data-midi="${midi.join(' ')}" aria-label="${controlLabel}">소리 듣기</button>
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

export function renderBassQuizCards() {
  return [[0, '맨 아래 줄'], [3, '아래에서 둘째 칸'], [6, '아래에서 넷째 줄']].map(([step,position],index) => {
    const [name, , pitch] = bassKeys[step];
    return `<li>
          <div class="score-note-board score-note-board-bass score-bass-quiz-staff">
            <div class="score-note-staff" role="img" aria-label="낮은음자리표의 ${position}에 음이 있어요.">
              <img class="score-staff-clef" src="./assets/bass-clef.png" width="44" height="76" alt="">
              <span class="score-staff-note" style="--staff-step:${step}"><span class="score-staff-head"></span></span>
            </div>
          </div>
          <details data-bass-quiz-note="${pitch}">
            <summary aria-label="정답 보기, ${index + 1}번">정답 보기</summary>
            <p><strong>${name}(${pitch})</strong></p>
          </details>
        </li>`;
  }).join('\n        ');
}

export function renderTwinkleOpeningNotes(measure) {
  return measure.voices[0].events.map(({ pitch }, index) => {
    const name = pitch.step + pitch.octave;
    const step = whiteKeys.findIndex(([, , key]) => key === name);
    if (step === -1) throw Error(`Unexpected pitch in the Twinkle Twinkle staff: ${name}`);
    const [solfege] = whiteKeys[step];
    return `<span class="score-staff-note" data-example-note="${name}" style="--staff-step:${step}">
            <span class="score-staff-head"></span>
            <span class="score-staff-label">${index + 1}박 · ${solfege}</span>
          </span>`;
  }).join('\n          ');
}

export function renderPianoNoteKeys(layout) {
  const { keys, blackPositions } = noteLayouts[layout];
  const shortcuts = layout === 'treble' ? 'ASDFGHJK' : '';
  const whites = keys.map(([name, midi, pitch], index) => {
    const shortcut = shortcuts[index];
    const shortcutAttributes = shortcut ? ` aria-keyshortcuts="${shortcut}" data-piano-shortcut="Key${shortcut}"` : '';
    return `<button type="button" disabled aria-label="${name} ${pitch} 소리 듣기"
                data-name="${name}" data-midi="${midi}" data-piano-note="${pitch}"${shortcutAttributes}>
          <span>${name.replace('높은 ', '')}</span><span>${pitch}</span>${shortcut ? `<kbd aria-hidden="true">${shortcut}</kbd>` : ''}
        </button>`;
  });
  if (layout === 'treble') {
    for (const { position, staff, name, midi, pitch, alias, shortcut } of trebleBlackNotes) {
      whites[position - 1] += `
        <button class="score-note-black-key" type="button" style="--key-position:${position}" disabled
                aria-label="${name}, ${pitch} 또는 ${alias} 소리 듣기"
                data-name="${name}" data-midi="${midi}" data-piano-note="${pitch}" data-piano-alias="${alias}"
                data-piano-staff-base="${staff}" aria-keyshortcuts="${shortcut}" data-piano-shortcut="Key${shortcut}">
          <kbd aria-hidden="true">${shortcut}</kbd>
        </button>`;
    }
    return whites.join('\n        ');
  }
  const blacks = blackPositions.map(index =>
    `<i aria-hidden="true" style="--key-position:${index}"></i>`);
  return [...whites, ...blacks].join('\n        ');
}

export function renderPianoBlackNames() {
  return trebleBlackNotes.map(({ name, pitch, alias }) =>
    `<li><strong>${name}</strong> <span>(${pitch} / ${alias})</span></li>`).join('\n          ');
}
