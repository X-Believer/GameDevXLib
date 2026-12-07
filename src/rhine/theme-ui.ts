import "./theme.css";
const themeColors = {
  ink: ["#080a08", "#e0e3dc"], muted: ["#77756d", "#a6b0b1"], line: ["#aaa59a", "#536166"],
  paper: ["#eae5e1", "#11181b"], panel: ["#edebe4", "#202a2f"], field: ["#e7e3d9", "#2a363b"],
  accent: ["#9b7247", "#c5a16b"],
} as const;
const rgb = (hex: string) => [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16));
const palette = Object.entries(themeColors).map(([name, [light, dark]]) => ({
  name, from: rgb(light), to: rgb(dark), rendered: "",
}));
let previous = -1;
export let themeAmount = 0;
export function paintTheme(amount: number) {
  if (Math.abs(amount - previous) < .0001) return;
  previous = themeAmount = amount;
  const root = document.documentElement;
  const darkSurface = String(amount > .0001);
  if (root.dataset.darkSurface !== darkSurface) root.dataset.darkSurface = darkSurface;
  // The animation advances in floating point, but CSS receives rounded
  // channels. Skip style writes when two frames have the same visible color.
  for (const color of palette) {
    const value = color.from.map((channel, index) => Math.round(channel + (color.to[index] - channel) * amount)).join(", ");
    if (value === color.rendered) continue;
    color.rendered = value;
    root.style.setProperty(`--theme-${color.name}`, `rgb(${value})`);
    root.style.setProperty(`--theme-${color.name}-rgb`, value);
  }
}
export function themeSettingsMarkup(dark: boolean) {
  return `<div class="theme-settings"><div><strong>界面配色</strong><span>玻璃阵列随配色逐张过渡</span></div><div class="theme-choices" role="group" aria-label="界面配色"><button data-color-theme="light" aria-pressed="${!dark}">亮色</button><button data-color-theme="dark" aria-pressed="${dark}">暗色</button></div></div>`;
}
