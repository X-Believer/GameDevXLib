import type { AudioPreferences } from "./audio";

export function audioSettingsMarkup(prefs: AudioPreferences, english = false) {
  return `<div class="audio-settings">${(
    [
      ["sound", "soundVolume", "INTERFACE SOUND", english ? "Controls and startup sounds" : "操作与启动音效", english ? "Sound volume" : "音效音量"],
      ["music", "musicVolume", "BACKGROUND MUSIC", english ? "Default archive soundtrack" : "默认背景音乐", english ? "Music volume" : "音乐音量"],
    ] as const
  )
    .map(
      ([toggle, volume, title, description, volumeLabel]) => `<div class="audio-setting">
    <label class="audio-toggle"><div><strong>${title}</strong><span>${description}</span></div><input type="checkbox" data-pref="${toggle}" ${prefs[toggle] ? "checked" : ""}/><i class="toggle"></i></label>
    <label class="audio-volume"><span>${volumeLabel}</span><input aria-label="${volumeLabel}" data-volume="${volume}" type="range" min="0" max="100" step="1" value="${Math.round(prefs[volume] * 100)}"/><output>${Math.round(prefs[volume] * 100)}%</output></label>
  </div>`,
    )
    .join("")}</div>`;
}
