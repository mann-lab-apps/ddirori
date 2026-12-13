const keys = [
  ['C', '다장조'], ['D♭', '내림라장조'], ['D', '라장조'], ['E♭', '내림마장조'],
  ['E', '마장조'], ['F', '바장조'], ['F♯', '올림바장조'], ['G', '사장조'],
  ['A♭', '내림가장조'], ['A', '가장조'], ['B♭', '내림나장조'], ['B', '나장조'],
];
const letters = 'CDEFGAB';
const semitones = [0, 2, 4, 5, 7, 9, 11];
const progression = [[0, ''], [4, ''], [5, 'm'], [3, '']];

export function renderChordTranspositionRows() {
  return keys.map(([tonic, name], pitchClass) => {
    const letterIndex = letters.indexOf(tonic[0]);
    const chords = progression.map(([degree, suffix]) => {
      const root = (letterIndex + degree) % letters.length;
      const difference = pitchClass + semitones[degree] - semitones[root];
      const accidental = (difference + 18) % 12 - 6;
      const symbol = accidental < 0 ? '♭' : '♯';
      return `<td>${letters[root]}${symbol.repeat(Math.abs(accidental))}${suffix}</td>`;
    });
    return `<tr data-transpose-key="${tonic}"><th scope="row">${name} (${tonic})</th>${chords.join('')}</tr>`;
  }).join('\n          ');
}
