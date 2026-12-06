const sdkUrl = 'https://open.spotify.com/embed/iframe-api/v1';
let sdk;

function getSdk() {
  sdk ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    let timer;
    function finish(api) {
      clearTimeout(timer);
      delete window.onSpotifyIframeApiReady;
      script.onerror = null;
      if (api) resolve(api);
      else {
        script.remove();
        reject(new Error('Spotify Embed SDK unavailable'));
      }
    }
    window.onSpotifyIframeApiReady = finish;
    script.src = sdkUrl;
    script.onerror = () => finish();
    timer = setTimeout(() => finish(), 12000);
    document.head.append(script);
  }).catch(error => {
    sdk = undefined;
    throw error;
  });
  return sdk;
}

export function createSpotifyPlayer({ host, progress, playing, hint, ended }) {
  let current;

  function dispose() {
    const state = current;
    current = undefined;
    if (!state) return;
    clearTimeout(state.timer);
    state.controller?.destroy();
    state.node.remove();
  }

  function fallback(state, status) {
    clearTimeout(state.timer);
    state.failed = status !== 'ready';
    state.active = state.wanted = false;
    playing(false);
    hint(status);
  }

  function beginPlayback(state, method) {
    if (!state.ready || !state.wanted) return;
    clearTimeout(state.timer);
    state.timer = setTimeout(() => {
      if (state === current && !state.active) fallback(state, 'ready');
    }, 4200);
    state.controller[method]();
  }

  function readPlayback(state, { playingURI, isPaused, isBuffering, position, duration }) {
    if (state !== current || !state.ready || typeof isPaused !== 'boolean' ||
      (state.entity === 'track' && playingURI && playingURI !== state.uri)) return;
    const atEnd = !isPaused && !isBuffering && duration > 0 && position >= duration;
    const pausedAtEnd = isPaused && !isBuffering && duration > 0 &&
      (position >= duration - 350 ||
        (position <= 750 && state.position > 0 && state.position >= duration - 1750));
    // Spotify previews can keep reporting "playing" at a fixed end position.
    const finished = state.wanted && state.active &&
      (pausedAtEnd || (state.managed && atEnd && state.observedEnd));
    state.observedEnd = !finished && atEnd;
    if (finished) {
      state.started = state.active = state.wanted = false;
      state.position = 0;
      progress(duration / 1000, duration / 1000);
      clearTimeout(state.timer);
      playing(false);
      if (state.managed) ended();
      return;
    }
    if (!isPaused && !isBuffering) {
      // A previous play message can arrive immediately after a video pauses us.
      if (performance.now() < state.suppressUntil) {
        state.controller.pause();
        return;
      }
      state.started = state.active = state.wanted = true;
      clearTimeout(state.timer);
      playing(true);
      hint('audioReady');
      const checkpoint = state.resumePosition;
      state.resumePosition = undefined;
      // Some playback sessions report a reset even after a resume command.
      if (checkpoint >= 2000 && position <= 500) {
        state.controller.seek(Math.floor(checkpoint / 1000));
        return;
      }
    } else if (isPaused && !isBuffering && state.active) {
      state.active = state.wanted = false;
      playing(false);
    }
    if (Number.isFinite(position) && (position > 0 || !isPaused || !state.started)) {
      state.position = position;
      progress(position / 1000, duration / 1000);
    }
  }

  function waitForReady(state) {
    clearTimeout(state.timer);
    state.ready = false;
    state.timer = setTimeout(() => {
      if (state === current && !state.ready) fallback(state, 'failed');
    }, 12000);
  }

  async function load({ id, entity = 'track', managed }) {
    const uri = 'spotify:' + entity + ':' + id;
    if (current?.uri === uri && !current.failed) {
      current.managed = managed;
      start({ id, entity });
      return;
    }
    if (current?.ready && !current.failed && current.entity === entity && current.controller.loadEntity) {
      Object.assign(current, {
        uri, managed, wanted: true, active: false, started: false, position: 0, suppressUntil: 0,
        resumePosition: undefined, observedEnd: false,
      });
      waitForReady(current);
      hint('connecting');
      current.controller.loadEntity(uri);
      return;
    }
    dispose();
    const node = document.createElement('div');
    host.append(node);
    const state = current = { node, uri, entity, managed, wanted: true, ready: false, position: 0 };
    hint('connecting');
    try {
      const api = await getSdk();
      if (state !== current) return;
      waitForReady(state);
      api.createController(node, { uri, height: entity === 'track' ? 152 : 352, width: '100%' }, controller => {
        if (state !== current) {
          controller.destroy();
          return;
        }
        state.controller = controller;
        controller.addListener('ready', () => {
          if (state !== current || state.ready) return;
          state.ready = true;
          state.failed = false;
          clearTimeout(state.timer);
          if (state.wanted) beginPlayback(state, 'play');
        });
        controller.addListener('playback_update', ({ data }) => readPlayback(state, data));
        // Some provider failures arrive as an explicit event. Keep the
        // watchdog for cards that only report the issue within the iframe.
        controller.addListener('error', () => {
          if (state === current && (state.ready || state.wanted)) fallback(state, 'embedError');
        });
      });
    } catch {
      if (state === current) fallback(state, 'failed');
    }
  }

  function start({ id, entity = 'track' } = {}) {
    if (!current || current.failed || (id && current.uri !== 'spotify:' + entity + ':' + id)) return false;
    if (current.active) return true;
    current.suppressUntil = 0;
    current.wanted = true;
    current.resumePosition = current.started ? current.position : undefined;
    beginPlayback(current, current.started ? 'resume' : 'play');
    return true;
  }

  return {
    load,
    dispose,
    start,
    pause() {
      if (!current) return;
      if (current.ready) clearTimeout(current.timer);
      current.active = current.wanted = false;
      current.resumePosition = undefined;
      current.observedEnd = false;
      current.suppressUntil = performance.now() + 900;
      current.controller?.pause();
    },
    seek(seconds) {
      if (!current?.ready) return;
      current.position = seconds * 1000;
      current.resumePosition = undefined;
      current.observedEnd = false;
      current.controller.seek(seconds);
    },
    repeat() {
      if (!current?.ready) return;
      current.position = 0;
      current.suppressUntil = 0;
      current.observedEnd = false;
      current.wanted = true;
      beginPlayback(current, 'restart');
    },
  };
}
