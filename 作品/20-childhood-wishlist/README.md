# 终于买得起小时候想要的东西

[下载最终版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/videos-2026-11-29/20-childhood-wishlist.mp4) · [返回成片目录](../../README.md) · [通用制作流程](../../制作流程.md)

**35.4 秒 · 1080 × 1920 / 60 fps · 8.9 MB**

竖屏叙事、物件动作与拟音

## 原片对应关系

- 原文件名　终于买得起小时候想要的东西最终版.mp4
- Release 文件　20-childhood-wishlist.mp4
- SHA-256　51754c66146f20ad515b9a027214cac6188d04dfeb1d0ba112f72a34a3857458

## 制作记录

以下命令与工程入口对应本机制作工程。

1080 × 1920，60 帧每秒，35.4 秒。无旁白。画面用 Canvas 逐帧绘制，角色、道具、灯光和字幕都可以在工程里修改。后半段通过商店推荐、两页旧账、晚班归途和发送消息，表现主角后来才看见攒钱过程中留下的东西。

### 预览与导出

需要安装 Node.js 22 或更新版本、Chrome、FFmpeg 和 FFprobe。Chrome 装在其他位置时，可以在 PowerShell 把 `CHROME_PATH` 设成其可执行文件路径。

```powershell
npm.cmd ci
npm.cmd run preview
npm.cmd run render
```

预览地址为 `http://127.0.0.1:5195`。通过解码和音画核验的候选文件位于 `output/candidate.mp4`，核验数据写入 `output/qa.json`。运行 `npm.cmd run stills` 可导出分镜关键帧。

`timeline.mjs` 控制换镜和动作时间。`scenes.mjs` 画场景和道具，`characters.mjs` 画人物动作。`audio.mjs` 合成乐器音效并混入原曲。
