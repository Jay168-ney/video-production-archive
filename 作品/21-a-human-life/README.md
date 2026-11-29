# 人的一生

[下载最终版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/videos-2026-11-29/21-a-human-life.mp4) · [返回成片目录](../../README.md) · [通用制作流程](../../制作流程.md)

**246.0 秒 · 1920 × 1080 / 60 fps · 547.5 MB**

沙漏结构和人生阶段动画

## 原片对应关系

- 原文件名　人的一生最终版.mp4
- Release 文件　21-a-human-life.mp4
- SHA-256　6bfd799eb05a65aad86840ee48d91dccc6bbc98f8ed2c33aa56738f6409557a4

## 制作记录

以下命令与工程入口对应本机制作工程。

4分06秒、29个人生节点、1920×1080、60fps。基于既有“转瞬版”制作，新增右上角小沙漏，原片与旧效果图均保留。

成片：`outputs/life-hourglass-1080p60.mp4`。

上一版：`D:/vide coding大赏/人的一生/demo/转瞬版工程/outputs/life-fleeting-1080p60.mp4`。

### 沙漏行为

- 右上角物体约80×140px，无文字、天数和额外横板。
- 开场和出生：沙全部在上方，下方为空。
- 年龄在29个节点间连续插值，按片中90岁终点确定已经流逝的比例。
- 上部余量 `1 - age / 90`，下部余量 `age / 90`，总量始终为1。
- 上部沙面逐渐下降，下部按锥形沙堆求解体积、逐渐上升；沙堆与沙面限制在玻璃瓶的轮廓内。
- 终老画面从218秒开始：上部为空、下部全满，细沙停止下落。
- 回忆开始后沙漏渐隐，最终金句页保持原有干净构图。
- 木框与空玻璃为内置imagegen生成素材；沙粒、沙量和落沙由代码逐帧绘制，确定性渲染。

### 制作与检查

```powershell
npm ci --offline
node tools/check-hourglass.mjs
npm run build
node tools/inspect-hourglass.mjs
npm run stills
npm run render
```

`src/hourglass-model.ts` 为独立年龄、沙量和沙堆体积模型，`src/hourglass.ts` 为玻璃内的实际绘制。

`outputs/hourglass-model-validation.json` 记录14761个时间点、29个年龄节点、上下总量及沙面单调性检查。

`outputs/hourglass-material-review.png` 展示0、18、30、45、60、88、90岁的放大沙漏状态。

`outputs/video-validation-hourglass.json` 记录最终时长、帧数、音轨及完整解码验证。

开发预览5200端口；渲染5201端口；材质检查5203端口。`node tools/serve.mjs` 可预览构建后的静态版本。

### 音乐、图片与来源

沿用转瞬版的伤感钢琴与弦乐、已修正手臂的大学图片、家庭连续性图片、晚年病房和终老画面，以及原有片尾文字。

木质空沙漏素材与完整生成提示词：`public/images/hourglass/generation-manifest.json`。

钢琴采样 Salamander Grand Piano / Alexander Holm / CC BY 3.0，许可及制作记录见 `public/audio/ATTRIBUTION.md`；Noto Serif SC 字体许可见 `public/fonts/OFL.txt`。

记忆长廊为参考 React Bits Passage Gallery 公开演示的原创 React / Three.js 实现，未包含需要购买的 Pro 源代码。
