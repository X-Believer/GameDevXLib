import { anchorSelection, indexRegion, locate, restoreAnchor } from './article-annotation-anchors.js';
import { notifyPortableChange } from './portable-data.js';

const copy = {
  zh: {
    empty: '本篇还没有批注。', marker: '查看这行的批注', saved: '已保存批注。',
    deleted: '已删除批注。', failed: '无法访问浏览器存储，请检查站点存储权限。',
    blank: '请输入批注内容。', tooLong: '请选取不超过 1200 字的段落。',
  },
  en: {
    empty: 'No annotations on this article yet.', marker: 'View notes on this line', saved: 'Note saved.',
    deleted: 'Note deleted.', failed: 'Could not access browser storage. Check this site’s storage permissions.',
    blank: 'Enter a note first.', tooLong: 'Select a passage of 1,200 characters or fewer.',
  },
};

function viewportOf(scroller) {
  const viewport = window.visualViewport;
  const rect = scroller.getBoundingClientRect();
  const top = viewport?.offsetTop ?? 0;
  const left = viewport?.offsetLeft ?? 0;
  return {
    top, left,
    right: Math.min(rect.right, left + (viewport?.width ?? innerWidth)),
    bottom: Math.min(rect.bottom, top + (viewport?.height ?? innerHeight)),
  };
}

export function mountAnnotations(root) {
  const get = selector => root.querySelector(selector);
  const shelf = root.closest('.reader-tools');
  const scroller = root.closest('.folio-scroll');
  const reader = scroller.querySelector('article.reader');
  const toggle = get('.annotations-toggle');
  const count = get('.annotations-count');
  const add = get('.annotations-add');
  const panel = get('.annotations-panel');
  const close = get('.annotations-close');
  const heading = get('#annotations-title');
  const markers = get('.annotation-markers');
  const list = get('.annotation-list');
  const status = get('.annotations-status');
  const template = get('.annotation-template');
  const editor = get('.annotation-editor');
  const textarea = get('#annotation-text');
  const language = root.dataset.language;
  const words = copy[language];
  const key = `gdx:annotations:1:${language}:${root.dataset.annotations}`;
  const date = new Intl.DateTimeFormat(language === 'en' ? 'en' : 'zh-CN', {
    dateStyle: 'medium', timeStyle: 'short',
  });
  const regions = [...reader.querySelectorAll('[data-annotation-region]')];
  const highlights = typeof Highlight === 'function' && CSS.highlights;
  const fallback = document.createElement('div');
  fallback.className = 'annotation-fallback';
  fallback.setAttribute('aria-hidden', 'true');
  if (!highlights) markers.before(fallback);

  let notes = [];
  let anchored = [];
  let selectedId = '';
  let pending = null;
  let draft = null;
  let confirmId = '';
  let returnFocus = toggle;
  let frame = 0;
  let cardElements = new Map();
  const lineButtons = new Map();
  let storageFailed = false;

  function load() {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  }

  function update(change) {
    try {
      const next = change(load());
      localStorage.setItem(key, JSON.stringify(next));
      notifyPortableChange();
      storageFailed = false;
      notes = next;
      refresh();
      return true;
    } catch {
      storageFailed = true;
      status.textContent = words.failed;
      return false;
    }
  }

  function refresh() {
    if (confirmId && !notes.some(note => note.id === confirmId)) confirmId = '';
    const indexes = new Map(regions.map(region => [region.dataset.annotationRegion, indexRegion(region)]));
    anchored = notes.map(note => ({ note, range: restoreAnchor(indexes.get(note.anchor.region), note.anchor) }));
    anchored.sort((a, b) => {
      if (a.range && b.range) return a.range.compareBoundaryPoints(Range.START_TO_START, b.range);
      return Number(!a.range) - Number(!b.range);
    });
    count.textContent = notes.length;
    count.hidden = !notes.length;
    updateHighlights();
    if (!panel.hidden) renderList();
    queueLayout();
  }

  function updateHighlights() {
    if (!highlights) return;
    const active = draft?.range ?? anchored.find(({ note }) => note.id === selectedId)?.range;
    const inactive = anchored.filter(({ note, range }) => range && note.id !== selectedId).map(({ range }) => range);
    highlights.set('gdx-annotation', new Highlight(...inactive));
    highlights.set('gdx-annotation-active', new Highlight(...(active ? [active] : [])));
  }

  function renderList() {
    cardElements = new Map();
    const cards = anchored.map(({ note, range }) => {
      const card = template.content.firstElementChild.cloneNode(true);
      card.dataset.noteId = note.id;
      card.toggleAttribute('data-active', note.id === selectedId);
      card.querySelector('blockquote').textContent = quoteExcerpt(note.anchor.quote);
      card.querySelector('.annotation-text').textContent = note.text;
      const time = card.querySelector('time');
      time.dateTime = new Date(note.updated).toISOString();
      time.textContent = date.format(note.updated);
      card.querySelector('[data-note-command="jump"]').hidden = !range;
      card.querySelector('.annotation-unlinked').hidden = Boolean(range);
      card.querySelector('.annotation-confirm').hidden = note.id !== confirmId;
      cardElements.set(note.id, card);
      return card;
    });
    if (!cards.length && !draft) {
      const empty = document.createElement('p');
      empty.className = 'annotations-empty';
      empty.textContent = words.empty;
      cards.push(empty);
    }
    list.replaceChildren(...cards);
  }

  function quoteExcerpt(quote) {
    const excerpt = quote.replace(/\s+/g, ' ');
    return excerpt.length > 200 ? excerpt.slice(0, 200) + '…' : excerpt;
  }

  function selectionAnchor() {
    const selection = getSelection();
    if (!selection?.rangeCount || selection.isCollapsed) return null;
    const range = selection.getRangeAt(0);
    const regionOf = node => {
      const element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
      return element?.closest('.permalink, [data-pagefind-ignore]') ? null : element?.closest('[data-annotation-region]');
    };
    const region = regionOf(range.startContainer);
    if (!regions.includes(region) || region !== regionOf(range.endContainer) || !selection.toString().trim()) return null;
    const index = indexRegion(region);
    const anchor = anchorSelection(index, range);
    return { anchor, range: anchor ? locate(index, anchor.start, anchor.start + anchor.quote.length) : range.cloneRange() };
  }

  function showPanel(id = '', trigger = toggle) {
    if (panel.hidden) {
      returnFocus = trigger;
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
    }
    selectedId = id;
    confirmId = '';
    status.textContent = storageFailed ? words.failed : '';
    renderList();
    updateHighlights();
    queueLayout();
    const card = cardElements.get(id);
    if (!card) heading.focus({preventScroll:true});
    else {
      card.focus({preventScroll:true});
      const content = get('.annotations-content');
      content.scrollTop += card.getBoundingClientRect().top - content.getBoundingClientRect().top - 8;
    }
  }

  function closePanel() {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    selectedId = '';
    confirmId = '';
    closeEditor();
    (returnFocus.isConnected && !returnFocus.hidden ? returnFocus : toggle).focus({preventScroll:true});
  }

  function openEditor(selection, note = null) {
    draft = { ...selection, id: note?.id };
    showPanel(note?.id, toggle);
    editor.querySelector('blockquote').textContent = quoteExcerpt(selection.anchor.quote);
    textarea.value = note?.text ?? '';
    editor.hidden = false;
    list.hidden = true;
    get('.annotations-content').scrollTop = 0;
    textarea.focus({preventScroll:true});
  }

  function closeEditor() {
    draft = null;
    editor.hidden = true;
    list.hidden = false;
    textarea.value = '';
    updateHighlights();
    queueLayout();
  }

  function queueLayout() {
    if (!frame) frame = requestAnimationFrame(layout);
  }

  function layout() {
    frame = 0;
    const viewport = viewportOf(scroller);
    const article = reader.getBoundingClientRect();
    const top = Math.max(viewport.top, shelf.getBoundingClientRect().bottom, article.top);
    const bottom = viewport.bottom;
    layoutPanel(viewport, article, top, bottom);
    layoutMarkers(viewport, article, top, bottom);
    layoutSelection(viewport, top, bottom);
  }

  function layoutPanel(viewport, article, top, bottom) {
    if (panel.hidden) return;
    const width = viewport.right - viewport.left;
    const inset = 8;
    const narrow = width < 700;
    const right = Math.max(inset, innerWidth - viewport.right + inset);
    const gap = viewport.right - article.right;
    const gutter = gap >= 272;
    panel.toggleAttribute('data-bottom', narrow);
    panel.style.setProperty('--notes-top', `${Math.min(top + 8, Math.max(viewport.top + 8, bottom - 220))}px`);
    panel.style.setProperty('--notes-bottom', `${innerHeight - bottom + inset}px`);
    panel.style.setProperty('--notes-right', `${right}px`);
    panel.style.setProperty('--notes-width', `${narrow ? width - 2 * inset : Math.min(350, gutter ? gap - 39 : width * .4)}px`);
    panel.style.setProperty('--notes-height', `${Math.min(440, (bottom - viewport.top) * .64)}px`);
  }

  function layoutSelection(viewport, top, bottom) {
    const rect = pending && [...pending.range.getClientRects()].find(rect => rect.width && rect.height && rect.bottom > top && rect.top < bottom);
    add.hidden = !rect || Boolean(draft);
    if (add.hidden) return;
    const width = add.offsetWidth;
    const height = add.offsetHeight;
    const x = Math.min(viewport.right - width - 5, Math.max(viewport.left + 5, rect.left + (rect.width - width) / 2));
    const y = rect.top - height - 5 >= top ? rect.top - height - 5 : Math.min(bottom - height - 5, rect.bottom + 5);
    add.style.translate = `${x}px ${y}px`;
  }

  function layoutMarkers(viewport, article, top, bottom) {
    const groups = [];
    const boxes = [];
    for (const { note, range } of anchored) {
      if (!range) continue;
      const rects = [...range.getClientRects()].filter(rect => rect.width && rect.height);
      const first = rects[0];
      if (first && first.top >= top && first.top < bottom - 18) {
        const last = groups.at(-1);
        if (last && first.top - last.y < 21) last.ids.push(note.id);
        else groups.push({ y: first.top, ids: [note.id] });
      }
      if (!highlights) collectFallback(rects, note.id === selectedId);
    }
    if (!highlights) {
      if (draft?.range) collectFallback([...draft.range.getClientRects()], true);
      fallback.replaceChildren(...boxes);
    }
    function collectFallback(rects, active) {
      for (const rect of rects) {
        if (rect.top < top || rect.bottom > bottom || !rect.width || !rect.height) continue;
        const box = document.createElement('span');
        box.toggleAttribute('data-active', active);
        box.style.cssText = `left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px`;
        boxes.push(box);
      }
    }
    const visible = new Set();
    for (const { y, ids } of groups) {
      const id = ids[0];
      visible.add(id);
      let button = lineButtons.get(id);
      if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'annotation-mark';
        button.setAttribute('aria-controls', panel.id);
        button.addEventListener('click', () => {
          if (draft) {
            textarea.focus({preventScroll:true});
            return;
          }
          const choices = button.dataset.ids.split(' ');
          const next = (choices.indexOf(selectedId) + 1) % choices.length;
          showPanel(choices[next], button);
        });
        markers.append(button);
        lineButtons.set(id, button);
      }
      button.hidden = false;
      button.dataset.ids = ids.join(' ');
      button.textContent = ids.length > 1 ? ids.length : '';
      button.title = words.marker;
      button.setAttribute('aria-label', ids.length > 1 ? `${words.marker} (${ids.length})` : words.marker);
      button.setAttribute('aria-expanded', String(!panel.hidden && ids.includes(selectedId)));
      button.style.translate = `${Math.min(viewport.right - 24, article.right + 3)}px ${y - 2}px`;
    }
    for (const [id, button] of lineButtons) {
      if (visible.has(id)) continue;
      button.remove();
      lineButtons.delete(id);
    }
  }

  function startNote() {
    if (!pending || draft) return;
    const selection = pending;
    pending = null;
    getSelection()?.removeAllRanges();
    if (!selection.anchor) {
      showPanel();
      status.textContent = words.tooLong;
      return;
    }
    openEditor(selection);
  }

  function cancelDraft() {
    const id = draft?.id;
    closeEditor();
    showPanel(id);
  }

  toggle.addEventListener('click', () => panel.hidden ? showPanel() : closePanel());
  close.addEventListener('click', closePanel);
  add.addEventListener('pointerdown', event => {
    if (event.button === 0) event.preventDefault();
  });
  add.addEventListener('click', startNote);
  get('.annotation-cancel').addEventListener('click', cancelDraft);
  editor.addEventListener('submit', event => {
    event.preventDefault();
    const text = textarea.value.trim();
    if (!text) {
      status.textContent = words.blank;
      textarea.focus();
      return;
    }
    if (!draft) return;
    const id = draft.id ?? crypto.randomUUID();
    const note = { id, anchor: draft.anchor, text, updated: Date.now() };
    if (!update(current => [...current.filter(item => item.id !== id), note])) return;
    closeEditor();
    showPanel(id);
    status.textContent = words.saved;
  });
  list.addEventListener('click', event => {
    const action = event.target.closest('[data-note-command]');
    const card = action?.closest('.annotation-card');
    const entry = anchored.find(({ note }) => note.id === card?.dataset.noteId);
    if (!entry) return;
    const { note, range } = entry;
    switch (action.dataset.noteCommand) {
      case 'edit':
        openEditor({ anchor: note.anchor, range }, note);
        break;
      case 'delete':
      case 'cancel':
        list.querySelectorAll('.annotation-confirm').forEach(row => { row.hidden = true; });
        confirmId = action.dataset.noteCommand === 'delete' ? note.id : '';
        card.querySelector('.annotation-confirm').hidden = !confirmId;
        card.querySelector(confirmId ? '[data-note-command="cancel"]' : '[data-note-command="delete"]').focus();
        break;
      case 'confirm':
        if (confirmId !== note.id) return;
        if (!update(current => current.filter(item => item.id !== note.id))) return;
        showPanel();
        status.textContent = words.deleted;
        break;
      case 'jump': {
        if (!range) return;
        const answer = range.startContainer.parentElement?.closest('details.answer');
        if (answer) answer.open = true;
        showPanel(note.id);
        if (panel.hasAttribute('data-bottom')) {
          closePanel();
          selectedId = note.id;
          updateHighlights();
        }
        requestAnimationFrame(() => {
          const y = range.getBoundingClientRect().top - viewportOf(scroller).top;
          const delta = y - Math.min(scroller.clientHeight, viewportOf(scroller).bottom) * .34;
          (scroller.scrollHeight > scroller.clientHeight ? scroller : window).scrollBy({top:delta});
        });
        break;
      }
    }
  });
  document.addEventListener('selectionchange', () => {
    pending = selectionAnchor();
    queueLayout();
  });
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented) return;
    if (event.altKey && event.shiftKey && !event.ctrlKey && !event.metaKey && event.code === 'KeyA' && pending && !draft) {
      event.preventDefault();
      startNote();
    }
    if (event.key !== 'Escape') return;
    if (confirmId) cardElements.get(confirmId)?.querySelector('[data-note-command="cancel"]').click();
    else if (draft) cancelDraft();
    else if (!panel.hidden) closePanel();
    else if (pending) {
      pending = null;
      getSelection()?.removeAllRanges();
      queueLayout();
    } else return;
    event.preventDefault();
  });
  document.addEventListener('scroll', queueLayout, {capture:true, passive:true});
  window.addEventListener('resize', queueLayout);
  window.visualViewport?.addEventListener('resize', queueLayout);
  window.visualViewport?.addEventListener('scroll', queueLayout);
  const observer = new ResizeObserver(queueLayout);
  [scroller, reader, shelf].forEach(element => observer.observe(element));
  window.addEventListener('storage', event => {
    if (event.key !== null && event.key !== key) return;
    try {
      notes = load();
      refresh();
    } catch { status.textContent = words.failed; }
  });
  try { notes = load(); } catch { storageFailed = true; }
  toggle.hidden = false;
  refresh();
}
