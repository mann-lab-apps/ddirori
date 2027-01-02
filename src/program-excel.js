const button = document.querySelector('[data-copy-table]');
if (navigator.clipboard?.writeText) {
  button.hidden = false;
  button.addEventListener('click', async () => {
    const rows = [...document.querySelector('.program-sheet table').rows];
    try {
      const text = rows.map(row => [...row.cells].map(cell=>cell.textContent.trim()).join('\t')).join('\n');
      await navigator.clipboard.writeText(text);
      button.nextElementSibling.textContent = '세 줄을 복사했어요. A1 셀에 붙여넣으세요.';
      window.dispatchEvent(new CustomEvent('program-action',{detail:'copy_table'}));
    } catch {
      button.nextElementSibling.textContent = '표를 직접 선택해 복사하거나 엑셀 양식을 받아 주세요.';
    }
  });
}
