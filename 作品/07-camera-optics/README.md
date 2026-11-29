# 相机工作原理

[下载最终版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/videos-2026-11-29/07-camera-optics.mp4) · [返回成片目录](../../README.md) · [通用制作流程](../../制作流程.md)

**40.0 秒 · 1920 × 1080 / 24 fps · 23.6 MB**

分阶段绘制光路、快门、感光和图像处理

## 原片对应关系

- 原文件名　相机工作原理最终版.mp4
- Release 文件　07-camera-optics.mp4
- SHA-256　1ee13f36954e587d4c5bbe71f71ed3a514d5af7bcd26e3b7a1c7d749c4c055da

## 制作记录

以下命令与工程入口对应本机制作工程。

成片位于上一层，40 秒，1920 × 1080，24 帧/秒。

中文图注承担讲解，原创 120 BPM 配乐配合镜头切换，快门有独立音效。示意动画以带机械快门的数码相机和常见的拜耳阵列为例。

### 预览和导出

在本目录使用 Node.js 22 或更新版本。导出另需 PATH 中的 FFmpeg 和 ffprobe。

```powershell
npx --yes hyperframes@0.9.23 preview --foreground --port 5238
```

```powershell
pwsh -File .\render.ps1
```

渲染脚本先生成候选文件，完整解码并核验音轨、时长和 960 帧，再更新上一层的最终版。已有最终版时，旧文件归入 `demo`。

### 编辑位置

- `index.html` 是 HyperFrames 入口，`film.js` 管理时间轴、纸纹、蓝图、开场与片尾。
- `optics.js` 绘制光路、对焦、光圈，`exposure.js` 绘制快门、感光、模数转换与滤色层，`processing.js` 绘制处理、存储与回顾。
- `draw.js` 是共用绘图工具，`score.mjs` 重新生成配乐资产 `assets/score.wav`。运行 `node score.mjs` 即可重建该资产。
- `DESIGN.md` 与 `分镜.md` 记录色板、参考来源、镜头时码与讲解内容。
