# DeepSeek节拍动效

[下载最终版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/videos-2026-11-29/25-deepseek-rhythm.mp4) · [返回成片目录](../../README.md) · [通用制作流程](../../制作流程.md)

**15.0 秒 · 1920 × 1080 / 60 fps · 24.0 MB**

15 秒节拍动效、几何变形与粒子落版

## 原片对应关系

- 原文件名　DeepSeek节拍动效最终版.mp4
- Release 文件　25-deepseek-rhythm.mp4
- SHA-256　685e4fc9f6aaffb5b6ff1fa5e83f3779b83da1c7a65e9eb0adfe219a3ff3a20b

## 制作记录

以下命令与工程入口对应本机制作工程。

15 秒，1920 × 1080，60 fps。由原有 Remotion 工程修改，画面、粒子和配乐在本地生成。

参考 [妖精アーヤ《以节拍组织的十五秒动效》](https://guanmo-ai.github.io/awesome-ai-motion/#case-2103403361022419005)。

| 时间 | 镜头 |
| --- | --- |
| 0.00–3.77 | 光点拉伸展开，MOTION、MOVE、SHAPE、TIME、RHYTHM |
| 3.77–5.60 | 圆、方、三角、星变形 |
| 5.60–7.48 | 三维投影隧道加速 |
| 7.48–9.38 | TIMING 的曲线编辑、进度和刻度联动 |
| 9.38–11.25 | 四分屏排列切换，流体放大 |
| 11.25–13.10 | 字卡与几何形态快速交替 |
| 13.10–15.00 | 粒子涡流、DEEPSEEK 落版 |

### 预览与导出

在制作工程目录运行 `npm ci`，然后运行 `npm run studio`。合成名为 `DeepSeekReel`，已包含混音。

```powershell
$video = Join-Path $env:TEMP 'DeepSeek-画面.mp4'
$review = Join-Path $env:TEMP 'DeepSeek-待审.mp4'
npm run render -- $video --crf=17 --pixel-format=yuv420p --muted --overwrite
ffmpeg -y -i $video -i public/audio/score.m4a -map 0:v:0 -map 1:a:0 -c copy -movflags +faststart $review
```

时间线在 `src/Reel.tsx`，镜头在 `src/scenes/`。Windows 下的「動」使用系统 CJK 字体。

配乐已有可播放文件。修改音效后，可用安装了 NumPy 的 Python 运行 `python make_audio.py`，再更新试听和导出共用的混音。

```powershell
ffmpeg -y -i public/audio/score.wav -af "loudnorm=I=-13.2:TP=-1.2:LRA=8,volume=-0.85dB" -ar 48000 -c:a aac -b:a 320k public/audio/score.m4a
```
