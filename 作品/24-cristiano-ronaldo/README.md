# C罗跨画风

[下载最终版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/videos-2026-11-29/24-cristiano-ronaldo.mp4) · [返回成片目录](../../README.md) · [通用制作流程](../../制作流程.md)

**46.7 秒 · 1920 × 1080 / 60 fps · 43.6 MB**

20 张图版、角色跨框与连续动作

## 原片对应关系

- 原文件名　C罗跨画风最终版.mp4
- Release 文件　24-cristiano-ronaldo.mp4
- SHA-256　efb6df16d3c55ac602c29eda043f41f0ae66932171e96a9caee296d42b0c94f1

## 制作记录

以下命令与工程入口对应本机制作工程。

成片位于上一层，46.7 秒，1920×1080，60 帧/秒。20 张方形图版按时间顺序呈现 C 罗的生涯事件。Canvas 2D 将图版、全身插画、连续动作与各段材质合成到一条横移画廊中，开头和结尾以四行五列排列。

### 本地预览

在本目录使用 Node.js 22 或更新版本。

```powershell
npx --yes hyperframes@0.9.23 preview --foreground --port 5239
```

### 导出

FFmpeg 和 ffprobe 需在 PATH 中。

```powershell
pwsh -File .\render.ps1
```

脚本先渲染候选文件，完整解码并核验画幅、音轨、时长和 2802 帧，再更新同名最终版。已有最终版归入 `demo`。

### 编辑

- `gallery.js` 管理相机横移、图版时间、角色跨框和末尾排版。
- `scene-motion.js` 定义各图版的路线、透视缩放和前景遮挡，`jersey.js` 绘制最后一张的 7 号球衣，`celebration.js` 管理 SIU 转身后的背身动作。
- `player.js` 合成角色材质与足球，`motion-rig.js` 管理人物关节，`runner-arms.js` 绘制手臂轮廓和袖口、手掌，`wardrobe.js` 管理球衣配色。
- `figure-materials.js` 将人物轮廓渲染成岩刻、彩窗拼片或线稿。
- `growth.js` 加载婴儿浮雕和年轻正面比例稿。年轻和成年原画共用骨骼，步频、头球和盘带分别编排。
- `ancient.js`、`classic.js`、`modern.js`、`late.js` 分段绘制 20 张图版。
- `score.mjs` 合成 D 小调钢琴、弦乐和触球音效。执行 `node score.mjs` 可重建配乐。任意球与片尾的 SIU 原声由 `index.html` 在两个落地镜头混入。
- `spain-shot.js` 将第 15 张的任意球弧线、触网和 SIU 动作对齐。
- `timing.js` 管理都灵倒钩的放慢节奏，对齐连续现场原声、画面和配乐。原声在 24.40 秒开始，29.80 秒随人物离开封面结束。
- `DESIGN.md` 记录参考、20 张图版的事件及对应资料。
