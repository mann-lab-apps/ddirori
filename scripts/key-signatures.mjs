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
