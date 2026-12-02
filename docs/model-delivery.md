# 档案模型的线上传输测量

GameDevXLib 分两次加载三维资源。进入档案终端时加载 `archive-cassette.glb`，打开拆解查看器时才加载 `archive-assembly.glb`。2026 年 12 月 2 日对 v2.0.0 的公开 GitHub Pages 做了两组 GET。响应头均为 `Content-Type: model/gltf-binary` 和 `Content-Encoding: gzip`。浏览器可以沿用原生 GLTFLoader 直接请求模型。

| 入口 | 未压缩模型 | Pages 实际响应正文 | 单独生成的 gzip 候选 |
| --- | ---: | ---: | ---: |
| [首次进入三维档案库](https://x-believer.github.io/GameDevXLib/rhine/assets/archive-cassette.glb) | 3,565,116 B | 1,252,932 B | 1,355,025 B |
| [打开拆解查看器](https://x-believer.github.io/GameDevXLib/rhine/assets/archive-assembly.glb) | 3,343,744 B | 1,202,366 B | 1,287,276 B |
| 两个模型合计 | 6,908,860 B | 2,455,298 B | 2,642,301 B |

两次请求分别使用带版本查询参数的 URL 与页面实际使用的无参数 URL。后者发送 `Accept-Encoding: gzip, deflate, br, zstd`，新加坡边缘节点在 15:11:38–39 UTC 返回 HTTP 200。表中线上字节数来自 curl 收到的正文，未计 HTTP 头。将这两个响应本地解压，与项目内的原始模型逐字节核对，校验结果一致。线上字节数会随 CDN 节点和策略变化。

| 文件 | 原始模型及线上解压产物共同的 SHA-256 |
| --- | --- |
| `archive-cassette.glb` | `dda42b9b3b471d11c69820a64084d254a64b27761287ab0e35dd8387ec0a0bed` |
| `archive-assembly.glb` | `d411170676f55a327c286e67e462f98b446667811c725318bab85657eaee06ec` |

## 为何保留原始 GLB 路径

独立候选给每个 GLB 生成一份 gzip level 9 文件，先识别响应体签名，再用浏览器 `DecompressionStream` 解压并调用 `GLTFLoader.parseAsync`。用本地未自动压缩的 HTTP 服务测试，两个模型的正文减少了 61.75%。线上 CDN 自动压缩原始 GLB 后，已经减少 64.46%。候选文件的实际体积合计比线上正文大 187,003 B，若以该体积交付会增加 7.62%。因此本次发布保留原有模型 URL 和加载流程。[Three.js GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html) · [浏览器 DecompressionStream](https://developer.mozilla.org/en-US/docs/Web/API/DecompressionStream)

候选实验在 Windows、AMD Ryzen 9 7945HX、Edge 158.0.4370.45、Node 20.17.0 上进行。先把两个 gzip 文件各取入内存，预热 5 次，随后各采样 30 次。从检查文件签名到得到解压后的 ArrayBuffer，档案匣的 P50 / P95 为 7.6 / 14.2 ms，拆解模型为 7.7 / 8.3 ms。单独测 Node zlib，每批连续解压 16 次、预热 4 批、采样 20 批，折算单模型进程 CPU 时间的 P50 / P95 分别是 5.88 / 7.81 ms 与 6.81 / 6.88 ms。网络、GLTF 解析和 GPU 上传均在这两种计时范围之外。

候选也通过了六种真实浏览器情景，包括返回 gzip、浏览器缺少解压流、HTTP 层已自动解压、文件缺失、gzip 截断和解压后模型无效。每条路径都实际打开了查看器并触发拆解。固定画面下，六组测得同一模型坐标、相机坐标、视场和 2,899,803 个三角形。兼容性验证通过，发布决策取决于实际部署的传输成本。

## 如何复测

下面的 PowerShell 命令保留 CDN 实际发出的字节，将两个文件和响应头写入指定目录。比较时确认 HTTP 200 与模型 MIME，并根据记录的 `Content-Encoding` 解码。省略 curl 的 `--compressed` 参数才能直接保留线上正文。

```powershell
$destination = 'E:/GameDevXLib-QA/model-delivery'
$null = New-Item -ItemType Directory -Force -Path $destination
$base = 'https://x-believer.github.io/GameDevXLib/rhine/assets'
foreach ($name in 'archive-cassette.glb', 'archive-assembly.glb') {
    curl.exe --fail --silent --show-error --location --max-time 30 `
        --header 'Accept-Encoding: gzip, deflate, br, zstd' `
        --dump-header "$destination/$name.headers" --output "$destination/$name.body" `
        --write-out "$name status=%{http_code} body=%{size_download}\n" "$base/$name"
}
```

如果两个响应均为 gzip，可在项目根目录执行下列命令，将解压后的结果与当前源码树对照。若线上或源文件已更新，需要先核对两个版本是否相同。

```powershell
@'
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';

for (const name of ['archive-cassette.glb', 'archive-assembly.glb']) {
    const wire = readFileSync(join(process.argv[2], name + '.body'));
    const raw = readFileSync(join('public/rhine/assets', name));
    assert.ok(gunzipSync(wire).equals(raw), name);
    console.log(name, wire.length, raw.length);
}
'@ | node --input-type=module - $destination
```
