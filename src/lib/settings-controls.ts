import { isMotionKey, motionPresetFor } from '../rhine/motion-preferences';
import type { SiteSettings } from './site-settings';

export function isAudioToggle(key: string | undefined): key is 'sound' | 'music' {
  return key === 'sound' || key === 'music';
}

export function isVolumeControl(key: string | undefined): key is 'soundVolume' | 'musicVolume' {
  return key === 'soundVolume' || key === 'musicVolume';
}

export function syncThemeControls(root: ParentNode, theme: SiteSettings['colorTheme']) {
  for (const button of root.querySelectorAll<HTMLElement>('[data-theme-choice], [data-color-theme]')) {
    button.setAttribute('aria-pressed', String((button.dataset.themeChoice ?? button.dataset.colorTheme) === theme));
  }
}

export function updateVolumeOutput(input: HTMLInputElement) {
  const output = input.closest('label')?.querySelector('output');
  if (output) output.value = `${input.value}%`;
}

// Update controls in place so sync and theme changes do not discard focus or
// close the advanced settings while it is being edited.
export function syncSharedSettingsControls(root: ParentNode, settings: SiteSettings) {
  syncThemeControls(root, settings.colorTheme);
  const preset = motionPresetFor(settings.motion);
  for (const button of root.querySelectorAll<HTMLElement>('[data-preset]')) {
    button.setAttribute('aria-pressed', String(button.dataset.preset === preset));
  }
  for (const input of root.querySelectorAll<HTMLInputElement>('input[data-pref], input[data-volume], input[data-motion]')) {
    const { pref, volume, motion } = input.dataset;
    if (isAudioToggle(pref)) input.checked = settings[pref];
    else if (isMotionKey(motion)) input.checked = settings.motion[motion];
    else if (isVolumeControl(volume)) {
      input.value = String(Math.round(settings[volume] * 100));
      updateVolumeOutput(input);
    }
  }
}
