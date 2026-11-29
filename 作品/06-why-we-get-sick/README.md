# 人为什么会生病

[下载最终版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/videos-2026-11-29/06-why-we-get-sick.mp4) · [返回成片目录](../../README.md) · [通用制作流程](../../制作流程.md)

**55.2 秒 · 1920 × 1080 / 60 fps · 94.1 MB**

手绘图解跟随旁白逐步展开，配句级字幕

## 原片对应关系

- 原文件名　人为什么会生病最终版.mp4
- Release 文件　06-why-we-get-sick.mp4
- SHA-256　9529c854dcbe09263b797d84567af300672eaa7f45bacdf2b1c0ec2b1fcc69e4

## 制作记录

以下命令与工程入口对应本机制作工程。

横屏手绘科普动画。成片 55.22 秒，1920 × 1080，60 fps，带中文旁白、同步字幕、配乐和代码合成音效。浅色纸纹由代码生成。讲解员为生成的原创插画，气道、鼻腔黏膜和血压表由 Canvas 逐帧绘制。医疗画面采用示意图。

| 起点 | 画面与讲解 |
| --- | --- |
| 00:00 | 同样接触病原体，出现症状和没有感觉两种结果 |
| 00:06.82 | 黏液黏住颗粒，纤毛向外输送，免疫系统参与防御 |
| 00:17.45 | 普通感冒示例，从病毒感染、炎症反应讲到鼻塞流涕 |
| 00:30.23 | 高血压示例，对照主观感觉与血压测量 |
| 00:41.93 | 遗传、年龄、环境和生活习惯影响发病风险 |
| 00:47.25 | 并列回看感冒与高血压，区分风险、症状和疾病 |

画面参考了《从上下文到意图的手绘讲解》的纸面构图、章节标签、逐步补图和结尾圈注。 [参考片](https://guanmo-ai.github.io/awesome-ai-motion/?category=education#case-2103034063816905109)

### 预览和导出

在「制作工程」运行以下命令。本机使用 Node.js、Chrome 和 FFmpeg。可以通过环境变量 CHROME_PATH 指定 Chrome 路径。

~~~powershell
npm.cmd ci
npm.cmd run preview
npm.cmd run stills
npm.cmd run render
~~~

preview 启动可拖动的本地播放器。stills 导出抽查帧。render 导出 output/candidate.mp4，校验解码、分辨率、帧率、切镜帧和混音同步。结果写入 output/qa.json。

| 文件 | 内容 |
| --- | --- |
| timeline.mjs | 场景、旁白、22 个画面及音效落点 |
| board.mjs | 纸张纹理、手绘图解、字幕和逐帧动画 |
| main.mjs | 合成、预览和逐帧编码 |
| narrate_board.py | 使用本地 MeloTTS 生成旁白、句级时间和 SRT |
| audio.mjs | 合成乐器音色，混合旁白、配乐及声效 |
| analyze-beats.mjs | 从原曲和试听对照计算拍位和局部起音 |
| export-timing.mjs | 导出全片卡点和整曲拍位 |

当前旁白与字幕在 assets 中。改过旁白台词后，可在本机执行以下命令重新生成语音和字幕。

~~~powershell
& 'D:/sounds/qwen3-tts-runtime/Scripts/python.exe' narrate_board.py
~~~

配乐与资料出处（见本机工程） · 同步字幕（见本机工程） · 讲解员生成提示词（见本机工程）
