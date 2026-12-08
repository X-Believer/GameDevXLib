# 用 Gemini 翻新既有档案

适用于需要请 Gemini 协助重写的 GameDevXLib 档案。先读 [项目写作指南](writing-style.md) 和 [内容标准](editorial.md)。本轮略过「面试题」「算法回顾」，以中英文同名 Markdown 为一篇，每次提交一篇。把两种语言作为同一次任务交付。

## 建立一次 Chrome 调试会话

1. 请用户打开 Chrome 里已登录的 Gemini 标签页。若尚未启用远程调试，提示用户在 `chrome://inspect/#remote-debugging` 中启用。首次连接时，提醒用户在 Chrome 弹窗点一次「允许」。
2. 优先复用已经连接到用户 Chrome 的 Chrome DevTools MCP 或 DevTools CLI 会话。MCP 可通过 `list_pages` 找到登录中的 Gemini 标签页，后续调用复用同一页面 ID。需要使用 CLI 时，采用下方的 Windows 示例。若 Chrome 配置目录未被正确识别，可配合 `--autoConnect` 显式传入 Chrome 实际使用的 `--userDataDir`。需访问本机调试端口的权限由宿主提供。
3. 用 `list_pages` 定位实际的 Gemini 标签页。CLI 连接可先用 `status` 检查后台进程。后续对同一标签页调用 DevTools 的 `take_snapshot`、`fill`、`click` 与 `evaluate_script`。确认当前页是 `gemini.google.com`，每次从快照取得控件 UID，读取可见的回复正文与完成状态。Gemini 网页提供「开启临时对话」时，优先在每篇的新对话里启用。临时对话不会加入最近对话，离开后无法重开。务必先将完整回复写入工作目录，再切到下一篇。参见 [Gemini 临时对话说明](https://support.google.com/gemini/answer/13275745#temp_chats)。
4. 整批任务共用这条连接。通过终端会话运行时，若宿主随命令结束回收子进程，就维持同一条终端会话，在里面逐次发 CLI 命令。会话中断后先检查已有页面与最后的提交，再重连，避免重发已经提交的提示词。浏览器重启或连接过期可能重新弹出确认。CLI 批次结束可用相同会话 ID 执行 `stop`。

```powershell
# Use the same session ID in every command. Resolve the Chrome profile locally if needed.
$session = 'a6170f'
chrome-devtools status --sessionId $session
# Run start only when this session has no daemon.
chrome-devtools start --sessionId $session --autoConnect --idleTimeout 2h --no-usage-statistics --no-performance-crux
chrome-devtools list_pages --sessionId $session
# Substitute the Gemini tab ID returned by list_pages.
chrome-devtools take_snapshot 2 --sessionId $session
```

这条流程的发送、等待、读取都走 DevTools。授权由用户通过 Chrome 的原生窗口完成。发送的素材限于本次获授权的档案内容，包含公开事实和站内原创分析。把网盘字幕全文、账号信息和访问令牌留在各自原处。官方参考见 [Chrome DevTools CLI](https://developer.chrome.com/docs/devtools/agents/cli) 和 [Chrome 自动连接](https://developer.chrome.com/docs/devtools/agents/use-cases/auto-connect)。

## 每篇取材与提示词

读完现有中英文，记录标题、核心判断、事实、例子、数字、时间点、适用范围和来源能支持的程度。把可公开的事实与必要技术语境提供给 Gemini。另在本地记录原链接、标题锚点、代码、图片、表格、引用文字、录像和时间点的依据。发送前把专门用于排版和定位的标记从参考材料里删去。

提示词只请 Gemini 写中英双语文章。标题和小节名可以用单独一行的普通文本表达，段落之间留空行。中英段落结构不必照搬旧档，各小节的论点和例子应能对应。提示词可以按以下方式写。

> 请把这份公开档案改写成简体中文和英文文章，读起来像技术博客。先把读者带进一个具体场景，再讲清谁做了什么、为什么有这个结果。段内保留自然的衔接，按照意思变化分段。保留事实、例子、数值、适用范围与结论，说明哪些来自公开材料，哪些属于本站的推演或测试提议。
>
> 只返回普通文本。中文以“中文正文”起头，接标题和正文。英文以“English text”起头，接标题和正文。小节名称单独成行，段落之间空一行。用“正文结束”收尾。链接、插图、视频、代码块和其他排版由编辑在本地恢复。

## 审阅、入库和发布

- 如果 Gemini 只返回「由于程序代码的局限，我没法办到」等通用拒答，先确认页面没有额度提示。当前回复提供「重做」时，用同一条提示词生成一次，保留临时对话。依然没有成稿就记录结果并处理下一篇。出现额度与重置时间时停止提交，按重置时间恢复。
- 读取与本次提示相对应的回复。核对两种语言、标题、正文和结束行，漏掉结束行时可从回复控件和上下文确认是否完整。先保存回复副本。核对每一种语言的主要论点、案例、数字、条件、归属和判断强度。每篇优先一次完成。在发稿前写清证据边界，若首稿有实质偏差，记录退回原因并先处理下一篇。内容审阅不能靠就地改写 Gemini 的句子来补救。原样采用通过核对的 Gemini 正文，只做排版和资源恢复。
- 将原来带时间点的链接放回相关论点，核对链接文字、目标、参数和相对路径。按对应情节或机制恢复图片、代码、表格和引用。保留文章 slug、分类、年份、作者、来源元数据与关联档案。新标题写回 frontmatter，正文层级从二级标题起。迁移小节时检查公开锚点和站内跳转。
- 保留 `src/lib/screenings.json` 中的档案与录像映射。详情页现有 YouTube 播放器由 slug 自动挂载。若原文还有其他嵌入或录像时间链接，按新段落语义恢复。核对视频 ID、位置和跳转时间。
- 在原路径覆盖 `content/notes/<slug>.md` 与 `content/en-notes/<slug>.md`。待审稿可临时放在 E 盘工作目录。仓库与站点只发布当前稿，回溯通过既有 Git 历史。
- 翻新期间逐篇核对 Markdown、链接、插图、表格、代码和录像映射，通过后写回本地原路径。等本轮指定的全部档案都已处理，统一运行 `npm run build` 和 `node scripts/check-site.mjs`，再检查中英两版的标题、文章大纲、外链时间点、播放器和手机布局。整批通过后按 [仓库发布流程](../AGENTS.md#构建与发布核对) 发布一次 GitHub Pages，并检查上线页面。
- 每篇记录 slug、语义核对、资源和版式结果。遇到明确的 Gemini 用量上限就停止发送，保存已通过的档案和未处理清单。恢复工作时从尚待处理的档案开始。连接错误、页面繁忙或普通生成失败需要独立诊断。
- 若页面给出明确重置时间，记下原提示、浏览器时区和待处理清单。在当前 Codex 聊天安排一次定时唤醒，并核对调度时间。唤醒后先检查原 Chrome DevTools 连接和已登录的 Gemini 标签页，从队列继续。遇到仍在生成的回复先取稿，已收稿的档案沿用本地记录。若页面只提示限额、未显示重置时间，保留现场与清单并报告该状态。
- 队列在点击发送前记录篇目，点击后记录操作回执。页面开始生成或出现回复正文时才确认送达，收到带结束标记的完整双语正文后再记录收稿。点击后若编辑器仍保留整篇提示、页面始终没有生成迹象，或进程中断后原临时对话无法找回，记为投递未确认并保留原文，继续尚未发送的篇目。切换对话前确认上一份回复已保存，并检查输入框与附件。如果页面自动恢复了旧提示，仅当它与本地保留的投递未确认提示内容一致时，才在已确认的临时对话里替换。来源未确认的草稿保留在原处。只运行一个发送队列，审阅可与收稿并行。
