# 小时候嫌妈妈拍照，现在翻不出一张合照

[下载最终版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/videos-2026-11-29/19-family-photo.mp4) · [返回成片目录](../../README.md) · [通用制作流程](../../制作流程.md)

**18.0 秒 · 1080 × 1920 / 60 fps · 5.6 MB**

竖屏插画、家庭相册与剧情镜头

## 原片对应关系

- 原文件名　小时候嫌妈妈拍照，现在翻不出一张合照最终版.mp4
- Release 文件　19-family-photo.mp4
- SHA-256　fac34d31776f0433fb50771e8c6b81a382701654003b28df0ad371715f3fa443

## 制作记录

以下命令与工程入口对应本机制作工程。

无旁白的竖屏生活短片，1080 × 1920，60 帧每秒，时长 18 秒。用 Canvas 逐帧绘制圆润角色、场景、道具和动作，画风参考《毕业后的迷茫》最终版。项目旁的「素材」目录包含原曲和两个拍点表。

### 预览与渲染

环境需要 Node.js 22 或更新版本、Chrome，以及可以从命令行调用的 FFmpeg 和 FFprobe。若 Chrome 装在其他位置，渲染前在 PowerShell 设置 `CHROME_PATH` 为其可执行文件路径。

```powershell
npm.cmd ci
npm.cmd run preview
npm.cmd run render
```

预览地址为 `http://127.0.0.1:5195`。渲染结束后，`output/candidate.mp4` 为经过解码和音画同步检查的成片，`output/qa.json` 保存帧及音频核验结果。用 `npm.cmd run stills` 可以导出分镜检查图。

### 修改节奏与画面

- `timeline.mjs` 控制画面和音效的共同落点。修改换镜时使用实测的小节首拍，`analysis/beat-data.json` 保存曲目的拍点分析。
- `scenes.mjs` 绘制童年回忆、相册、饭桌和合影，并控制台词落字。对白只作为画面字幕出现。
- `characters.mjs` 绘制角色并控制姿势和表情。`mg-art.mjs` 沿用《毕业后的迷茫》的图形绘制方法。
- `audio.mjs` 生成动作拟音，并和原速音乐混合。音色和动作见 成片卡点表（见本机工程）。
