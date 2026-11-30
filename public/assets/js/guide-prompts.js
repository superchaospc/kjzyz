for (const box of document.querySelectorAll('.prompt')) {
  if (!navigator.clipboard?.writeText) continue;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy';
  button.textContent = '复制给 Codex';
  button.setAttribute('aria-live', 'polite');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(box.querySelector('p').textContent.trim());
      button.textContent = '已复制';
    } catch {
      button.textContent = '请选中上方文字复制';
    }
  });
  box.append(button);
}
