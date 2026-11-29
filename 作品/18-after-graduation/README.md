# 毕业后的迷茫

[下载最终版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/videos-2026-11-29/18-after-graduation.mp4) · [返回成片目录](../../README.md) · [通用制作流程](../../制作流程.md)

**46.3 秒 · 1920 × 1080 / 60 fps · 53.6 MB**

校园角色分镜、画面字卡与节拍音效

## 原片对应关系

- 原文件名　毕业后的迷茫最终版.mp4
- Release 文件　18-after-graduation.mp4
- SHA-256　2e85cd4456f2e04fceadeff6b318d34759c9e247e2766c8e5e7f81b6c32cce62

## 制作记录

以下命令与工程入口对应本机制作工程。

《毕业后的迷茫》校园角色版。全片 46.3 秒，共 14 镜，单镜约 2.25–4.25 秒。开场从校园毕业典礼切入，主角在后续场景穿连帽衫、挂学生证，常背帆布双肩包。故事通过画面、字卡、音乐与音效推进。

成片为 1920 × 1080、60 fps。配乐为《We Never（若如初见）Vibe 氛围版》，搭配代码合成的音效。

### 本地预览与渲染

在当前目录使用 Node.js、FFmpeg 和 Chrome。Chrome 路径可通过 `CHROME_PATH` 指定。

```powershell
npm.cmd ci
npm.cmd run preview
npm.cmd run stills
npm.cmd run render
```

`preview` 在终端显示可播放、拖动进度的本地地址。`stills` 抽取各音乐落点后的静帧。`render` 输出 `output/candidate.mp4` 及 `output/qa.json`，并在「素材」输出音效版。

| 文件 | 可编辑内容 |
| --- | --- |
| `timeline.mjs` | 14 镜文案、镜内动作、音色和拍点选择 |
| `mg-art.mjs` | 学生角色、学士服、双肩包、道具和光效 |
| `mg-scenes.mjs` | 分镜构图、色板和关键动作 |
| `main.mjs` | 上屏文字、预览和逐帧编码 |
| `audio.mjs` | 乐器声效合成与配乐混音 |

重新生成音乐分析和时间表时，在当前目录使用下列命令。

```powershell
node analyze-beats.mjs "../素材/若如初见Vibe氛围版.m4a" "../素材/汽水音乐试听对照.m4a" "analysis/beat-data.json"
npm.cmd run timing
```

制作手册（见本机工程） · 配乐与卡点（见本机工程）
