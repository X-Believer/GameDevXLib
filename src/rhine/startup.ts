import { sitePath } from "./asset-url";

type EntryOptions = {
  root: HTMLElement;
  preferSilent: boolean;
  unlock: () => Promise<boolean>;
  cancel: () => void;
  start: (silent: boolean) => void;
};

/** Owns the entry gesture, including keyboard focus and failed audio startup. */
export class StartupGate {
  private state: "loading" | "waiting" | "starting" | "error" | "started" = "loading";
  private request = 0;
  private button: HTMLButtonElement;
  private silent: HTMLButtonElement;
  private status: HTMLElement;
  constructor(private options: EntryOptions) {
    const { root } = options;
    root.setAttribute("role", "region");
    root.setAttribute("aria-label", "进入 GameDevXLib 档案终端");
    root.insertAdjacentHTML("afterbegin", '<div class="entry-title"><h1>GameDevXLib</h1><p>Unreal Engine 与游戏设计档案馆</p></div>');
    root.insertAdjacentHTML("beforeend", '<div class="entry-controls"><div class="entry-choices"><button type="button" class="entry-start" disabled>有声进入</button><button type="button" class="entry-silent" disabled>静音进入</button></div><p class="entry-status" role="status">正在准备终端…</p></div>');
    root.insertAdjacentHTML("beforeend", `<nav class="entry-shortcuts" aria-label="直接阅读"><a href="${sitePath("browse/")}">轻量目录</a><a href="${sitePath("trails/")}">研读路线</a></nav>`);
    this.button = root.querySelector<HTMLButtonElement>(".entry-start")!;
    this.silent = root.querySelector<HTMLButtonElement>(".entry-silent")!;
    this.status = root.querySelector<HTMLElement>(".entry-status")!;
    root.addEventListener("click", event => {
      event.stopPropagation();
      const choice = (event.target as Element).closest("button");
      if (!choice || choice.disabled || this.state === "started") return;
      if (choice === this.silent) {
        this.request++;
        options.cancel();
        this.finish(true);
      } else if (choice === this.button && (this.state === "waiting" || this.state === "error")) void this.enter();
    });
    root.addEventListener("keydown", event => {
      event.stopPropagation();
      // Keep the terminal's Enter-to-skip handler out of the gate. Buttons,
      // reading links, and the browser retain their native Tab/Enter behavior.
    });
  }
  get phase() { return this.state; }
  ready() {
    this.state = "waiting";
    this.options.root.dataset.entry = "waiting";
    this.button.disabled = false;
    this.silent.disabled = false;
    this.options.root.querySelector(":scope > span")!.textContent = "SHUYANG XING   /   GAME DEVELOPMENT";
    this.status.textContent = "进入后按 Enter 可跳过片头";
    if (document.activeElement === document.body) {
      (this.options.preferSilent ? this.silent : this.button).focus({ preventScroll: true });
    }
  }
  private async enter() {
    const request = ++this.request;
    this.state = "starting";
    this.options.root.dataset.entry = "starting";
    // aria-disabled preserves keyboard focus while repeated input is ignored.
    this.button.setAttribute("aria-disabled", "true");
    this.button.textContent = "正在准备声音…";
    this.status.textContent = "准备完成后开始播放";
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const unlocked = await Promise.race([
        this.options.unlock(),
        new Promise<boolean>(resolve => { timer = setTimeout(() => resolve(false), 20000); }),
      ]);
      if (request !== this.request) return;
      if (unlocked && !document.hidden) this.finish(false);
      else {
        this.options.cancel();
        this.state = "error";
        this.options.root.dataset.entry = "error";
        this.button.removeAttribute("aria-disabled");
        this.button.textContent = "重试声音并进入 →";
        this.status.textContent = "声音暂未就绪，请重试或静音进入";
      }
    } catch {
      if (request !== this.request) return;
      this.options.cancel();
      this.state = "error";
      this.options.root.dataset.entry = "error";
      this.button.removeAttribute("aria-disabled");
      this.button.textContent = "重试声音并进入 →";
      this.status.textContent = "声音暂未就绪，请重试或静音进入";
    } finally { clearTimeout(timer); }
  }
  private finish(silent: boolean) {
    if (this.state === "started") return;
    this.state = "started";
    this.options.start(silent);
  }
}
