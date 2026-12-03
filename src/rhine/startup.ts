import { audio, entryAudioPreferences, unlockEntrySound } from './entry-audio';

import { loadArchiveCatalog } from './data';
import { assetUrl } from './asset-url';

type Terminal = typeof import('./main');

export function mountEntry(surface: HTMLElement) {
  surface.id = 'loading';
  surface.classList.add('loading');
  document.getElementById('viewport')!.append(surface);
  document.getElementById('stage')!.inert = true;
  const status = surface.querySelector<HTMLElement>('.entry-status')!;
  const controls = surface.querySelector<HTMLElement>('.entry-controls')!;
  const audible = controls.querySelector<HTMLButtonElement>('.entry-start')!;
  const silent = controls.querySelector<HTMLButtonElement>('.entry-silent')!;
  const reload = surface.querySelector<HTMLButtonElement>('.entry-reload')!;
  const params = new URLSearchParams(location.search);
  const direct = import.meta.env.MODE === 'wallpaper' || params.has('record') || params.has('scene') || params.has('time') || params.get('review') === '1';
  let preparing: Promise<Terminal> | undefined;
  let attempt = 0;
  let pending: 'sound' | 'silent' | undefined;

  function preload() {
    const url = document.querySelector<HTMLElement>('#viewport')!.dataset.catalogUrl!;
    // The cassette is mandatory on the web and remains optional in wallpaper mode.
    // Match GLTFLoader's Fetch credentials so the same response satisfies both.
    if (import.meta.env.MODE !== 'wallpaper' && !document.querySelector('[data-cassette-preload]')) {
      const hint = document.createElement('link');
      hint.rel = 'preload';
      hint.as = 'fetch';
      hint.crossOrigin = 'anonymous';
      hint.href = assetUrl('assets/archive-cassette.glb');
      hint.dataset.cassettePreload = '';
      document.head.append(hint);
    }
    return Promise.all([loadArchiveCatalog(url), import('./scene')]);
  }

  function load() {
    preparing ??= preload().then(() => import('./main')).then(async terminal => {
      await terminal.prepareTerminal();
      return terminal;
    }).catch(error => {
      preparing = undefined;
      throw error;
    });
    return preparing;
  }
  function recover(error: unknown) {
    console.error(error);
    audio.cancelEntry();
    pending = undefined;
    surface.dataset.entry = 'error';
    audible.hidden = silent.hidden = false;
    audible.removeAttribute('aria-disabled');
    silent.removeAttribute('aria-disabled');
    audible.textContent = '有声重试';
    silent.textContent = '静音重试';
    status.textContent = '三维资源未能载入。可以重试或打开轻量目录。';
    reload.hidden = false;
    surface.querySelector('.entry-shortcuts')!.classList.add('error-state');
    window.dispatchEvent(new CustomEvent('gdx-rhine-unavailable'));
  }
  async function enter(choice: 'sound' | 'silent') {
    if (surface.inert || pending === choice || pending === 'silent') return;
    const id = ++attempt;
    pending = choice;
    surface.dataset.entry = 'starting';
    surface.querySelector('.entry-shortcuts')!.classList.remove('error-state');
    reload.hidden = true;
    audible.setAttribute('aria-disabled', 'true');
    silent.setAttribute('aria-disabled', String(choice === 'silent'));
    audible.textContent = choice === 'sound' ? '正在载入…' : '有声进入';
    silent.textContent = choice === 'silent' ? '正在载入…' : '静音进入';
    status.textContent = '正在载入三维档案…';
    const slowLoad = setTimeout(() => {
      if (id !== attempt) return;
      status.textContent = '三维档案仍在载入，可以继续等待或打开轻量目录。';
      reload.hidden = false;
    }, 8000);
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      // Resume Web Audio in the native activation handler. The three music
      // stems are decoded in parallel, and begin together at visual startup.
      if (choice === 'silent') audio.cancelEntry();
      const sound = choice === 'silent' ? true : Promise.race([
        unlockEntrySound(),
        new Promise<boolean>(resolve => { timer = setTimeout(() => resolve(false), 20000); }),
      ]);
      const [terminal, unlocked] = await Promise.all([load(), sound]);
      if (id !== attempt) return;
      if (!unlocked || (choice === 'sound' && document.hidden)) {
        audio.cancelEntry();
        pending = undefined;
        surface.dataset.entry = 'error';
        audible.removeAttribute('aria-disabled');
        silent.removeAttribute('aria-disabled');
        audible.textContent = '重试声音并进入 →';
        silent.textContent = '静音进入';
        status.textContent = '声音暂未就绪，请重试或静音进入';
        return;
      }
      terminal.completeStartup(choice === 'silent', true);
    } catch (error) {
      if (id === attempt) recover(error);
    } finally {
      clearTimeout(timer);
      clearTimeout(slowLoad);
    }
  }

  reload.addEventListener('click', () => location.reload());
  surface.addEventListener('keydown', event => event.stopPropagation());
  surface.addEventListener('click', event => event.stopPropagation());
  audible.addEventListener('click', () => { void enter('sound'); });
  silent.addEventListener('click', () => { void enter('silent'); });
  if (direct) {
    status.textContent = '正在载入三维档案…';
    controls.hidden = false;
    audible.hidden = silent.hidden = true;
    void load().then(terminal => terminal.completeStartup(false, false)).catch(recover);
    return;
  }
  audio.holdForEntry();
  controls.hidden = false;
  surface.dataset.entry = 'waiting';
  status.textContent = '进入后按 Enter 可跳过片头';
  if (document.activeElement === document.body) {
    (!entryAudioPreferences.sound && !entryAudioPreferences.music ? silent : audible).focus({ preventScroll:true });
  }
  // Start fetching on keyboard focus or hover over an entry choice. Resting
  // on the landing page or reading a linked article stays lightweight.
  const connection = (navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  }).connection;
  if (!connection?.saveData && !['slow-2g', '2g'].includes(connection?.effectiveType ?? '')) {
    let warmed = false;
    const warm = () => {
      if (warmed || document.hidden) return;
      warmed = true;
      void preload().catch(() => { warmed = false; });
    };
    for (const choice of [audible, silent]) {
      choice.addEventListener('pointerenter', warm);
      choice.addEventListener('focus', warm);
    }
  }
}
