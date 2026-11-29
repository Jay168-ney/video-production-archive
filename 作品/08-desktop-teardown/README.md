# 电脑解剖

[下载最终版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/videos-2026-11-29/08-desktop-teardown.mp4) · [返回成片目录](../../README.md) · [通用制作流程](../../制作流程.md)

**28.0 秒 · 1920 × 1080 / 60 fps · 56.5 MB**

Three.js 程序化建模及零件拆装动画

## 原片对应关系

- 原文件名　电脑解剖最终版.mp4
- Release 文件　08-desktop-teardown.mp4
- SHA-256　c136eba8e8b955c37ddc9bf9e5c3223ad155460b93b6f2630b3fb40746256203

## 制作记录

以下命令与工程入口对应本机制作工程。

当前成片在上一级目录：`电脑解剖最终版.mp4`。

28 秒，1920 × 1080，60 帧/秒，H.264 + AAC。61 个独立组件以三维建模呈现，配原创电子氛围音乐与转场音效，无旁白。

参考：https://x.com/ashebytes/status/2096009146248122416 。参考视频展示 Tesla Model X 的交互式零件拆解。本片借鉴黑底、零件阵列、分类说明与组装进度的展示方式，重新制作台式电脑模型与动画；成片未使用参考视频画面。

模型是程序化结构示意，不对应具体商品，也不是维修拆装教程。

### 本地预览

安装 Node.js、Google Chrome 与 FFmpeg 后，在本目录运行：

```powershell
npm ci
npm run preview
```

浏览器打开 `http://127.0.0.1:5197`，可暂停、拖动时间进度和重新播放。按 Ctrl+C 停止预览服务。预览的声音未接入浏览器，完整配乐在最终 MP4 中。

### 导出与检查

```powershell
npm run stills
npm run render
```

`stills` 在 `qa` 中生成八张检查帧。`render` 导出 1080p、60 帧视频，合并 `../素材/原创配乐.wav`，完整解码并核验尺寸、时长及 1680 帧后，将旧最终版归入 `../demo`，再更新同名最终版。`outputs` 保存静音视频与渲染报告，`qa` 保存检查图片和视频检查结果。

Chrome 默认位置为 `C:/Program Files/Google/Chrome/Application/chrome.exe`；不同路径可通过环境变量 `CHROME_PATH` 指定。FFmpeg 与 ffprobe 需在 PATH 中。

### 文件与修改位置

- `index.html`：预览入口与播放控件。
- `computer.mjs`：电脑组件建模、材料与拆解位置。
- `scene.mjs`：灯光、镜头、中文说明、时间轴及浏览器编码。
- `render.cjs`：本地服务、逐帧导出、音画合并和最终版替换。
- `soundtrack.cjs`：原创配乐及转场音效的确定性合成脚本。
- `package.json` / `package-lock.json`：工程依赖，本目录独立安装，无其他工程路径依赖。

使用 Three.js 0.180.0、playwright-core 1.64.1 与 mp4-muxer 5.2.2。

### 分镜

| 时间 | 内容 |
| --- | --- |
| 0–3 秒 | 完整机箱与内部结构巡览 |
| 3–7 秒 | 外壳、紧固件和核心部件沿独立路径展开 |
| 7–10 秒 | 61 个组件排列为零件目录 |
| 10–14 秒 | 显卡 PCB、散热鳍片、背板与风扇分层特写 |
| 14–18 秒 | 主板、CPU、内存与 SSD 结构特写 |
| 18–21 秒 | 零件总览，说明供电、散热与系统协作 |
| 21–25 秒 | 从目录回到空间拆解，逐层归位 |
| 25–28 秒 | 回到完整电脑 |
