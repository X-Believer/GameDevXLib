// Native media volume works without an audio graph. Some browsers reserve it
// for the device, so route only those players through a separate local gain.
export function createPresetVolume() {
  let context, gain, source, target;
  let level = 1;

  function connect(audio) {
    if (audio !== target || source || context?.state !== 'running') return;
    try {
      gain.gain.value = level;
      source = context.createMediaElementSource(audio);
      source.connect(gain);
      audio.volume = 1;
    } catch {
      source = undefined;
    }
  }

  return {
    apply(audio, volume, activate = false) {
      if (!audio) return;
      target = audio;
      level = volume / 100;
      audio.muted = volume === 0;
      if (source?.mediaElement === audio) {
        gain.gain.value = level;
        if (activate && context.state !== 'running') void context.resume().catch(() => {});
        return;
      }
      // Probe a non-default value, even when the saved selection is 100%.
      audio.volume = level === 1 ? .99 : level;
      const nativeVolume = audio.volume !== 1;
      audio.volume = level;
      if (nativeVolume) return;
      if (!window.AudioContext || (!activate && !context)) return;
      try {
        if (!context) {
          context = new AudioContext();
          gain = context.createGain();
          gain.connect(context.destination);
        }
        if (context.state === 'running') connect(audio);
        else if (activate) void context.resume().then(() => connect(audio)).catch(() => {});
      } catch {}
    },
    release() {
      target = undefined;
      source?.disconnect();
      source = undefined;
    }
  };
}
