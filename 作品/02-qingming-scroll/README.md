# 清明上河图

[下载最终版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/videos-2026-11-29/02-qingming-scroll.mp4) · [返回成片目录](../../README.md) · [通用制作流程](../../制作流程.md)

**210.0 秒 · 3840 × 2160 / 60 fps · 1397.3 MB**

原卷二维运镜，4K 主片另有高清发布版

## 原片对应关系

- 原文件名　清明上河图最终版.mp4
- Release 文件　02-qingming-scroll.mp4
- SHA-256　00369befcf2b26813202c67cefdc1be96256ed478b44a69f4fe98fe123f7bbff

## 制作记录

以下命令与工程入口对应本机制作工程。

这一版直接以张择端宋本的数字影像作二维运镜，使用局部横移、推拉、细节停留与淡化转场。画中人物、船只和建筑的位置未被重新生成；它不是逐个角色重新绘制的动画。底本与图像来源见`public/reference/provenance.json`。

成片沿用210秒结构：城郊0–20秒、汴河20–60秒、虹桥60–100秒、街市100–150秒、归卷150–210秒。19镜视点从右向左推进，最后回到全卷。文化字幕共18条，配乐采用本项目新创作的古风器乐与环境声，203秒播放原结尾旁白。

### 观看文件

- `outputs/qingming-2d-4k60.mp4`：3840×2160、60fps、3分30秒，H.264/AAC，SDR。
- `outputs/qingming-2d-1080p.mp4`：1920×1080、60fps、3分30秒。
- `outputs/qingming-2d-preview-40s.mp4`：汴河至虹桥的40秒预览。
- `previews/qingming-2d-contact-sheet.jpg`：19处抽帧总览。

4K表示输出画面尺寸，放大局部的可见细节仍受原始数字影像限制，不把插值放大称作新增原作细节。

### 修改与重渲染

安装已有工程的锁定依赖后可运行：

```powershell
node tools/create-2d-camera.mjs
node tools/render-2d.mjs preview
node tools/render-2d.mjs film
node tools/render-2d.mjs previewfilm
node tools/finalize-2d.mjs
```

`src/film-2d.ts`实现Canvas二维画面、字幕和逐帧编码；`production/2d-camera.json`保存实际运镜；`production/2d-viewpoints.json`记录人工核对的原图坐标；`production/2d-captions.json`保存文化字幕。独立SRT/ASS见`audio/qingming-2d.zh-CN.*`。

渲染脚本沿用本机Chrome路径，其他系统需修改`tools/render-2d.mjs`中的`executablePath`。音轨需要已有的`audio/qingming-soundtrack-music-v2.wav`。最终规格及解码检查见`outputs/qingming-2d-validation.json`。
