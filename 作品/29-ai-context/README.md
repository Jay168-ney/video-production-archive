# AI 上下文科普

[下载最终版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/ai-knowledge-2026-11-29/29-ai-context.mp4) · [返回成片目录](../../README.md) · [通用制作流程](../../制作流程.md)

**53.0 秒 · 1920 × 1080 / 30 fps · 8.1 MB**

像素 RPG 关卡、逐字对白和上下文容量反馈

## 制作记录

1. 拆解像素 RPG 与纸偶参考，用读书会改时间贯穿缺前文、补信息、容量告警和版本冲突。
2. 在 `storyboard.json` 写六个场景、12 句对白。MeloTTS 逐句配音，按 WAV 长度生成字幕和动画时间轴。
3. 在 `pixel.js` 绘制角色和地图，`motion.js` 编排通知卡、容量条与关卡结算。`assemble.py` 混合原创芯片配乐和提示音。
4. 用 HyperFrames 渲染，逐句检查音轨对齐并抽看容量告警、通知盖章和转场。

[AI上下文科普最终版字幕.srt](<AI上下文科普最终版字幕.srt>) · [工程说明.md](<记录/工程说明.md>) · [DESIGN.md](<记录/DESIGN.md>) · [storyboard.json](<记录/storyboard.json>) · [可重建工程](<制作工程/README.md>) · [成片核验](<记录/final-check.json>) · [成片抽帧](<记录/final-contact.jpg>)

## 纸偶工作室版

63.067 秒。用同一房间中的纸偶对白、纸张堆积和通知盖章表达同一个上下文案例。先在 `art.mjs` 绘制角色和房间，再用 GSAP 分配纸张入场、进度填充和翻页时间。音效和字幕共用逐句实测的旁白时间。

[下载纸偶版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/ai-knowledge-2026-11-29/29-ai-context-paper-puppets.mp4) · [纸偶版字幕](记录/纸偶版字幕.srt) · [纸偶版分镜](记录/纸偶版分镜.json) · [纸偶版验收](记录/纸偶版验收.json)

## 文件对应

- 本地交付文件　`AI上下文科普最终版.mp4`
- Release 附件　`29-ai-context.mp4`
- SHA-256　`395e9fc527be3f167ae4857e0cd1059805ff9d122abe4468425c54d941219320`
