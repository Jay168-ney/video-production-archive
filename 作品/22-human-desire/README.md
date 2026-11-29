# 人的欲望

[下载最终版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/videos-2026-11-29/22-human-desire.mp4) · [返回成片目录](../../README.md) · [通用制作流程](../../制作流程.md)

**34.4 秒 · 1080 × 1920 / 60 fps · 14.1 MB**

竖屏情绪短片，用不断后移的终点线串起几次目标变化

## 原片对应关系

- 原文件名　人的欲望最终版.mp4
- Release 文件　22-human-desire.mp4
- SHA-256　94f314a433246deca31f34beaee21168eaee8041af52cb21eb6b5d0565c9bf10

## 制作记录

以下命令与工程入口对应本机制作工程。

无旁白二维短片，1080 × 1920，60 帧每秒，时长 34.4 秒。角色和道具用 Canvas 逐帧绘制。不断后移的终点线串起涨薪与点赞，结尾回到饭桌。

### 预览与导出

环境需要 Node.js 22 或更新版本、Chrome、FFmpeg 和 FFprobe。Chrome 装在其他路径时，可以在 PowerShell 把 `CHROME_PATH` 设成其可执行文件路径。

```powershell
npm.cmd ci
npm.cmd run preview
npm.cmd run render
```

预览地址为 `http://127.0.0.1:5195`。经过解码和音画核验的候选文件位于 `output/candidate.mp4`，核验数据写入 `output/qa.json`。运行 `npm.cmd run stills` 可以导出分镜关键帧。

`scenes.mjs` 控制分镜、字幕和道具动作，`characters.mjs` 绘制角色。`timeline.mjs` 控制换镜和动作时间，`audio.mjs` 合成乐器音效并混入原曲。
