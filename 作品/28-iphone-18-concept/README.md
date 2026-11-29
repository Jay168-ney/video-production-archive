# iPhone 18 概念广告

[下载最终版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/videos-2026-11-29/28-iphone-18-concept.mp4) · [返回成片目录](../../README.md) · [通用制作流程](../../制作流程.md)

**25.0 秒 · 1920 × 1080 / 30 fps · 11.7 MB**

原画参考、三维材质、光带和片尾标志

## 原片对应关系

- 原文件名　iPhone 18 概念广告最终版.mp4
- Release 文件　28-iphone-18-concept.mp4
- SHA-256　5d81943f535794471a0f43091226714cd77db652270b4e32007fd2c967da6356

## 制作记录

以下命令与工程入口对应本机制作工程。

一支 25 秒的 iPhone 18 独立概念广告。以原机型的竖向双镜造型为基础，重新设计了暖铂色饰面、烟色玻璃展台和白石展台。片中仅在产品落版处出现文字。

### 时间线

| 时间 | 画面 |
| --- | --- |
| 0.0–3.0 秒 | 一线暖光沿金属倒角移动，掠过侧键。 |
| 3.0–6.2 秒 | 摄影机沿双镜切近，软灯箱的倒影扫过镜面。 |
| 6.2–11.9 秒 | 真实三维机身在两片烟色光学玻璃之间旋转，从屏幕、侧键转到后盖。 |
| 11.9–17.4 秒 | 暖白展台定装，显出机型、片名与概念设计署名。 |
| 17.4–25.0 秒 | 背标离开机身，移到中央。光从缺口沿轮廓推进，独立的叶片回落，斜向柔光照亮铂银正面。结尾以单独的 Apple 标志留幅。 |

### 编辑

在本目录运行 `npm run preview` 打开 Remotion Studio。总时间线使用原工程保留的 `Wavecrest` 入口。布局和文案在 `src/Packshot.tsx`，各镜头的剪辑起点在 `src/index.tsx`。运行 `npm run render` 会写入 `渲染输出/待验收.mp4`。导出脚本采用无损 PCM 中间音轨和 AAC 最终封装。新设备需要 Node.js、FFmpeg 和通过 `npm ci` 安装的项目依赖。

片尾可在 `AppleSignature` 时间线独立预览。运行 `npm run render:outro` 可导出带配乐的「素材/片尾动画/苹果标志片尾动画.mp4」。

### 三维、灯光与素材

`脚本/产品几何.py` 构造机身、按键、双镜、屏幕和 Apple 标志的倒角网格。`脚本/铂金材质.vert` 与 `脚本/铂金材质.frag` 控制表面、反射光带和叶片运动。`脚本/光室背景.frag` 控制展台、摄影底图和片尾背景。`脚本/渲染光室.py` 在 OpenGL 3.3 上渲染「素材/动态镜头」中的五段逐镜视频。该脚本可接镜头名，仅重做对应镜头。

五张 ImageGen 原画保存在「素材/画面」，机型参考保存在「素材/设计参考」。完整提示词与参考图对应关系随工程保留。画面提示词（见本机工程）

Apple 标志为 Apple 的商标。片尾从同一份矢量轮廓生成机背嵌标和独立三维标志。原始轮廓在「素材/标志/Apple.svg」。[Simple Icons 标志矢量](https://cdn.jsdelivr.net/npm/simple-icons@15.20.0/icons/apple.svg)

### 配乐

`脚本/光室配乐.py` 生成 48 kHz 立体声混音「素材/声音/光的侧面配乐.wav」。旋律、配器、低弦合成及金属拟音为本片创作。钢琴来自 Alexander Holm 录制的 Salamander Grand Piano 采样，经 Tone.js 分发。本片对选用的单音进行了移调、包络、滤波、混响和混音。采样原始作者说明位于「素材/声音/三角钢琴」，署名也写入了 MP4 元数据。[作者与采样说明](https://github.com/Tonejs/audio/blob/master/salamander/README) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)

如需重新生成三维镜头或音乐，使用 Python 3.12 与 `脚本/requirements.txt` 中的库。直接剪辑和导出可使用工程随附的动态镜头和无损混音。
