# 配置 GameDevXLib 跨设备同步

GitHub Pages 托管双语网站，Supabase 托管 GitHub 登录和账号数据。访客可直接使用本地备份。登录后，用户可选合并本机资料或加载云端资料。

## 1. 创建 Supabase 项目

在 [Supabase Dashboard](https://supabase.com/dashboard/new) 创建 Free 项目。项目名可用 `GameDevXLib`。在项目首页点击 **Connect**，记下项目 URL（形如 `https://<project-ref>.supabase.co`）和以 `sb_publishable_` 开头的 **Publishable key**。两项都用于浏览器配置。

创建页上的三个开关选择如下。同步脚本会显式配置表和函数的权限。[Supabase Data API 权限说明](https://supabase.com/docs/guides/api/securing-your-api)

| 开关 | 选择 |
| --- | --- |
| Enable Data API | 开启 |
| Grant API access to new tables automatically | 关闭 |
| Enable RLS on new tables automatically | 开启 |

打开项目的 **SQL Editor → New query**，把 [supabase/sync.sql](../supabase/sync.sql) 全部复制进去，点击 **Run**。脚本创建同步表和写入函数。每个账号只能访问自己的记录。

## 2. 绑定 GitHub 登录

在 [GitHub OAuth Apps](https://github.com/settings/developers) 选择 **New OAuth App**，按下表填写。用第一步的项目 URL 替换 `<project-ref>`。

| GitHub 字段 | 填写内容 |
| --- | --- |
| Application name | `GameDevXLib Sync` |
| Homepage URL | `https://x-believer.github.io/GameDevXLib/` |
| Authorization callback URL | `https://<project-ref>.supabase.co/auth/v1/callback` |

注册后生成 **Client secret**。在 Supabase 的 **Authentication → Sign In / Providers → GitHub** 启用 GitHub，粘贴 GitHub 的 Client ID 和 Client secret，再保存。Client secret 仅填在 Supabase 后台，数据库密码和 Supabase Secret key 也只应保存在相应后台或私密凭据管理器中。[Supabase 的 GitHub 登录文档](https://supabase.com/docs/guides/auth/social-sign-in/auth-github)

## 3. 添加中文和英文回跳地址

打开 Supabase 的 **Authentication → URL Configuration**。将 **Site URL** 设为 `https://x-believer.github.io/GameDevXLib/`，然后在 **Redirect URLs** 中逐条添加下面两个地址，保留末尾斜杠。

```text
https://x-believer.github.io/GameDevXLib/sync/
https://x-believer.github.io/GameDevXLib/en/sync/
```

本地如果也要走真实 OAuth，另外允许实际使用的本地地址，例如 `http://127.0.0.1:4321/GameDevXLib/sync/`。GitHub 侧唯一的回调地址仍填 Supabase 提供的地址。[Supabase 的回跳地址文档](https://supabase.com/docs/guides/auth/redirect-urls)

## 4. 启用网站上的登录入口

在仓库根目录创建 `.env.local`，填写 URL 和 Publishable key。也可以把这两个公开值交给维护站点的智能体完成构建和发布。

```dotenv
PUBLIC_GDX_SUPABASE_URL=https://<project-ref>.supabase.co
PUBLIC_GDX_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

两项均有效时，网站会连接该 Supabase 项目。启用 GitHub 提供商后，打开 [备份与同步](https://x-believer.github.io/GameDevXLib/sync/) 或点击「重新检查」，用同一个 GitHub 账号在两台设备登录。第一台选择合并本机数据，第二台选择加载云端。跨设备添加和取消一条收藏，再用另一 GitHub 账号核对资料隔离。登录可用后仍可直接导出、导入 JSON。

云同步会上传用户选择同步的数据，包括批注文字和批注所引用的原文片段。首次登录后由用户决定是否导入访客数据。音量、3D 渲染质量和播放面板状态按设备保存。免费项目可能因一周低活跃被暂停，可从 Supabase 后台恢复。[Supabase 暂停和恢复文档](https://supabase.com/docs/guides/platform/free-project-pausing)
