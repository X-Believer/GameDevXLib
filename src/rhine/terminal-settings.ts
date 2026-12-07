import { fullscreenLabel, pageIsFullscreen } from '../lib/fullscreen.js';
import { isEnglish } from '../lib/paths.js';
import type { SiteSettings } from '../lib/site-settings';
import { assetUrl, sitePath } from './asset-url';
import { audioSettingsMarkup } from './audio-settings';
import { motionSettingsMarkup, motionSummary, type MotionPreset } from './motion-preferences';
import { qualityMarkup } from './quality-settings';
import type { RenderQuality } from './render-quality';
import { themeSettingsMarkup } from './theme-ui';
import { isWallpaper } from './wallpaper';

type TerminalSettings = SiteSettings & {
  motionPreset: MotionPreset;
  superPerformance: boolean;
  rendering: RenderQuality;
};
const presetLabels = { full: '完整动画', reduced: '减少动画', custom: '自定义' };

export function motionPreferenceNoteMarkup(prefs: TerminalSettings): string {
  const allEnabled = Object.values(prefs.motion).every(Boolean);
  return `<div id="motion-preference-note" class="motion-preference-note">
    <p>${motionSummary(prefs.motion)}</p>
    <span>预设：${presetLabels[prefs.motionPreset]} · 选择会保存在本站</span>
    ${allEnabled ? '' : '<button data-action="enable-motion">启用完整动画并重播 ↻</button>'}
  </div>`;
}

export function terminalSettingsMarkup(prefs: TerminalSettings, workbenchMarkup: string): string {
  const backupLink = `<a class="settings-sync-link" href="${sitePath('sync/')}">${isEnglish ? 'Backup &amp; sync' : '备份与同步'} <span aria-hidden="true">↗</span></a>`;
  const wallpaperNote = '<p class="wallpaper-settings-note">每次启动都会读取 Wallpaper Engine 中的设置。在此修改仅对当前运行生效，无法持久保存；如需保留，请在 Wallpaper Engine 的壁纸属性中调整。</p>';
  const performance = `<label><div><strong>SUPER PERFORMANCE</strong><span>降低三维画质和渲染分辨率，保留完整动效；关闭后恢复原画质</span></div><input type="checkbox" data-pref="superPerformance" ${prefs.superPerformance ? 'checked' : ''}/><i class="toggle"></i></label>`;
  const shortcuts = isWallpaper
    ? '<span>DESKTOP CONTROLS</span><p>拖动阵列或点击界面按钮浏览档案。桌面模式下，方向键与滚轮可能无法传入壁纸。</p>'
    : '<span>KEYBOARD CONTROLS</span><p><kbd>←</kbd><kbd>→</kbd> 切列 <kbd>↑</kbd><kbd>↓</kbd> 选档 <kbd>ENTER</kbd> 读取 <kbd>/</kbd> 检索 <kbd>ESC</kbd> 返回</p>';
  const fullscreen = `<button type="button" data-fullscreen-toggle><span data-fullscreen-label>${fullscreenLabel(isEnglish, pageIsFullscreen())}</span></button>`;
  return `<h2>SYSTEM SETTINGS<small>终端偏好设置</small></h2>
    <p class="settings-intro">SHUYANG XING <span>·</span> SESSION AUTHORIZED</p>
    ${isWallpaper ? wallpaperNote : backupLink}
    <div class="settings-list">
      ${themeSettingsMarkup(prefs.colorTheme === 'dark')}
      ${isWallpaper ? '' : performance}
      ${workbenchMarkup}
      ${audioSettingsMarkup(prefs)}
    </div>
    ${motionPreferenceNoteMarkup(prefs)}
    ${motionSettingsMarkup(prefs.motion, prefs.motionPreset)}
    ${qualityMarkup(prefs.rendering)}
    <div class="settings-shortcuts">${shortcuts}</div>
    <div class="settings-bottom">
      ${isWallpaper ? '' : fullscreen}
      <button data-action="restart">REINITIALIZE SYSTEM <span>↻</span></button>
    </div>
    <div class="modal-bottom"><span>ANALYSIS OS / 1.0 · 使用 MiSans 字体（小米） <a href="${assetUrl('fonts/MiSans-license.pdf')}" target="_blank" rel="noopener">字体许可</a></span><span>POWERED BY GAMEDEVXLIB</span></div>`;
}
