const sharps = ['파', '도', '솔', '레', '라', '미', '시'];
const flats = ['시', '미', '라', '레', '솔', '도', '파'];
const sharpKeys = [
  ['사장조 (G)', '마단조 (Em)'],
  ['라장조 (D)', '나단조 (Bm)'],
  ['가장조 (A)', '올림바단조 (F♯m)'],
  ['마장조 (E)', '올림다단조 (C♯m)'],
  ['나장조 (B)', '올림사단조 (G♯m)'],
  ['올림바장조 (F♯)', '올림라단조 (D♯m)'],
  ['올림다장조 (C♯)', '올림가단조 (A♯m)'],
];
const flatKeys = [
  ['바장조 (F)', '라단조 (Dm)'],
  ['내림나장조 (B♭)', '사단조 (Gm)'],
  ['내림마장조 (E♭)', '다단조 (Cm)'],
  ['내림가장조 (A♭)', '바단조 (Fm)'],
  ['내림라장조 (D♭)', '내림나단조 (B♭m)'],
  ['내림사장조 (G♭)', '내림마단조 (E♭m)'],
  ['내림다장조 (C♭)', '내림가단조 (A♭m)'],
];

export function renderKeySignatureRows() {
  const rows = [[0, '기호 없음', ['없음'], '다장조 (C)', '가단조 (Am)']];
  for (const [keys, notes, symbol, label, sign] of [
    [sharpKeys, sharps, '♯', '샵', 1],
    [flatKeys, flats, '♭', '플랫', -1],
  ]) {
    keys.forEach(([major, minor], index) => {
      const count = index + 1;
      const affected = notes.slice(0, count).map(note => note + symbol);
      rows.push([count * sign, `${label} ${count}개`, affected, major, minor]);
    });
  }
  return rows.map(([id, label, notes, major, minor]) => {
    const affected = notes.map((note, index) =>
      `<span>${note}${index < notes.length - 1 ? ' ·' : ''}</span>`).join(' ');
    return `<tr data-key-signature="${id}"><th scope="row">${label}</th><td>${affected}</td><td>${major}</td><td>${minor}</td></tr>`;
  }).join('\n            ');
}

const practiceExamples = [
  {
    id: 'two-sharps',
    title: '샵 두 개',
    symbol: '♯',
    keySteps: [10, 7],
    label: '높은음자리표의 조표에 샵 두 개. 음표는 아래에서 첫째 칸, 둘째 줄, 셋째 칸 순서.',
    rule: '조표의 파♯과 도♯은 다른 옥타브에도 적용돼요. 가운데의 솔은 그대로예요.',
    notes: [['파♯', 'F♯4', 3, 66], ['솔', 'G4', 4, 67], ['도♯′', 'C♯5', 7, 73]],
  },
  {
    id: 'two-flats',
    title: '플랫 두 개',
    symbol: '♭',
    keySteps: [6, 9],
    label: '높은음자리표의 조표에 플랫 두 개. 음표는 아래에서 셋째 줄, 넷째 칸, 둘째 칸 순서.',
    rule: '조표의 시♭과 미♭을 적용해요. 마지막 라는 그대로예요.',
    notes: [['시♭', 'B♭4', 6, 70], ['미♭′', 'E♭5', 9, 75], ['라', 'A4', 5, 69]],
  },
];

export function renderKeySignaturePractice() {
  return practiceExamples.map(({ id, title, symbol, keySteps, label, rule, notes }) => {
    const marks = keySteps.map((step, index) =>
      `<span class="score-signature-mark" style="--staff-step:${step};--signature-index:${index}">${symbol}</span>`);
    const heads = notes.map(([, , step]) =>
      `<span class="score-staff-note" style="--staff-step:${step}"><span class="score-staff-head"></span></span>`);
    const tones = notes.map(([name, pitch, , midi]) =>
      `<button class="button outline small" type="button" data-piano-note="${pitch}" data-name="${name}" data-midi="${midi}" disabled>${name} 듣기</button>`);
    return `<article class="score-accidental-card">
          <h3>${title}</h3>
          <div class="score-note-board score-accidental-board score-signature-practice-board" data-signature-example="${id}">
            <div class="score-note-staff" role="img" aria-label="${label}">
              <img class="score-staff-clef" src="./assets/treble-clef.png" width="44" height="102" alt="">
              ${[...marks, ...heads].join('\n              ')}
            </div>
          </div>
          <details data-signature-answer="${id}">
            <summary aria-label="${title} 계이름 확인">계이름 확인</summary>
            <p><strong>${notes.map(([name]) => name).join(' · ')}</strong></p>
            <p>${rule}</p>
            <div class="score-signature-keys" role="group" aria-label="${title} 정답 듣기">${tones.join('\n              ')}</div>
          </details>
        </article>`;
  }).join('\n        ');
}
