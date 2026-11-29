# 黄仁勋

[下载最终版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/videos-2026-11-29/23-jensen-huang.mp4) · [返回成片目录](../../README.md) · [通用制作流程](../../制作流程.md)

**119.6 秒 · 1920 × 1080 / 60 fps · 161.5 MB**

人物故事、分镜画面与卡点

## 原片对应关系

- 原文件名　黄仁勋最终版.mp4
- Release 文件　23-jensen-huang.mp4
- SHA-256　2c26c72b6e4dba0d1db47b346138a413567ea2c9a1657a5a2fe019f182a1025b

## 制作记录

以下命令与工程入口对应本机制作工程。

横屏人物短片，从黄仁勋的求学与芯片工程经历讲到 2024 年的 Blackwell。画面依照参考片的纸面编年形式创作，包含纸张、墨印、深蓝蓝图、透视剖面和年份尺。时长约 1 分 59.58 秒，1920 × 1080，60 fps。

### 预览和导出

在当前目录使用 Node.js、FFmpeg 和 Google Chrome 运行。可以通过 `CHROME_PATH` 环境变量指定 Chrome 路径。

```powershell
npm.cmd ci
npm.cmd run preview
npm.cmd run stills
npm.cmd run render
```

- `preview` 启动可播放并拖动时间轴的本地预览，终端打印地址。
- `stills` 在 `output` 导出每章静帧。
- `render` 导出 `output/candidate.mp4`，生成声画检查报告 `output/qa.json`，并在上一级「素材」输出音效版。

### 编辑位置

| 文件 | 内容 |
| --- | --- |
| `timeline.mjs` | 章节、文案、拍点、视觉动作与音色 |
| `plates.mjs` | 地图、餐馆、显卡、机柜等原创插图 |
| `drawing.mjs` | 透视投影、纸张和铜版效果 |
| `main.mjs` | 字卡、年份尺、预览与逐帧编码 |
| `audio.mjs` | 按帧生成乐器音效和背景混音 |
| `analyze-beats.mjs` | 根据完整音轨及试听对照计算节拍 |

重测节拍并更新 CSV 的命令如下。

```powershell
node analyze-beats.mjs "../素材/若如初见Vibe氛围版.m4a" "../素材/汽水音乐试听对照.m4a" "analysis/beat-data.json"
npm.cmd run timing
```
