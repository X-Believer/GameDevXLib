import codeStyles from './code-copy.css?inline';

function selectForManualCopy(pre, text, label, button, status) {
  // Browsers can drop a highlighted <pre>'s final newline when serializing a DOM Range.
  const field = document.createElement('textarea');
  field.className = 'code-manual';
  field.readOnly = true;
  field.wrap = 'off';
  field.spellcheck = false;
  field.rows = Math.min(12, Math.max(3, text.split('\n').length));
  field.setAttribute('aria-label', '手动复制，' + label);
  field.value = text;

  const restore = document.createElement('button');
  restore.type = 'button';
  restore.className = 'code-restore';
  restore.textContent = '返回高亮代码';
  function close() {
    pre.hidden = false;
    field.remove();
    restore.remove();
    status.textContent = '';
  }
  restore.addEventListener('click', () => { close(); button.focus(); });
  pre.hidden = true;
  pre.after(field);
  status.after(restore);
  field.focus({ preventScroll: true });
  field.select();
  status.textContent = '已选中整段，请使用系统的复制操作。';
  return close;
}

export function addCodeCopy(blocks) {
  // Ship these small styles with the optional controls, including for a newly opened answer.
  const style = document.createElement('style');
  style.textContent = codeStyles;
  document.head.append(style);
  let lastRequest = 0;
  let lastStatus;
  let closeManual;
  let number = 0;
  for (const code of blocks) {
    const pre = code.parentElement;
    const language = pre.dataset.language;

    number++;
    const name = ({ cpp: 'C++', python: 'Python' })[language] || language;
    const label = '第 ' + number + ' 段 ' + name + ' 代码';
    pre.setAttribute('aria-label', label);

    const tools = document.createElement('div');
    tools.className = 'code-tools';
    tools.setAttribute('data-pagefind-ignore', '');
    const lang = document.createElement('span');
    lang.className = 'code-language';
    lang.textContent = name;
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = '复制代码';
    button.setAttribute('aria-label', '复制代码，' + label);
    const status = document.createElement('span');
    status.className = 'code-feedback';
    status.setAttribute('role', 'status');
    tools.append(lang, button, status);
    pre.before(tools);

    button.addEventListener('click', async () => {
      const request = ++lastRequest;
      closeManual?.();
      closeManual = undefined;
      if (lastStatus) lastStatus.textContent = '';
      lastStatus = status;
      const text = code.textContent;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          if (request === lastRequest) status.textContent = '已复制代码。';
          return;
        }
      } catch { /* Permission may be denied or the browser may restrict clipboard writes. */ }
      if (request !== lastRequest) return;

      closeManual = selectForManualCopy(pre, text, label, button, status);
    });
  }
}
