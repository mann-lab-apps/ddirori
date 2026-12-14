import { trackEvent } from './analytics.js';

const picker = document.querySelector('[data-signature-picker]');
const select = picker.querySelector('select');
const result = picker.querySelector('output');
const prompt = result.textContent;
const signatures = new Map();

for (const row of document.querySelectorAll('[data-key-signature]')) {
  const [label, notes, major, minor] = Array.from(row.cells, cell => cell.textContent);
  const id = row.dataset.keySignature;
  signatures.set(id, { notes, major, minor });
  select.add(new Option(label, id));
}

function showSignature() {
  const signature = signatures.get(select.value);
  result.textContent = signature
    ? `${signature.major} · ${signature.minor}\n바뀌는 음 ${signature.notes}`
    : prompt;
}

picker.hidden = false;
showSignature();
select.addEventListener('change', () => {
  showSignature();
  if (signatures.has(select.value)) {
    trackEvent('score_key_signature_select', { location: 'key_signature_guide', key: select.value });
  }
});

for (const answer of document.querySelectorAll('[data-signature-answer]')) {
  answer.addEventListener('toggle', () => {
    if (answer.open) {
      trackEvent('score_key_signature_answer_open', {
        location: 'key_signature_practice',
        content_type: 'guide',
        content_slug: 'key-signatures',
        key: answer.dataset.signatureAnswer,
      });
    }
  });
}
