# 淝水之战

[下载最终版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/videos-2026-11-29/05-feishui.mp4) · [返回成片目录](../../README.md) · [通用制作流程](../../制作流程.md)

**107.6 秒 · 1920 × 1080 / 60 fps · 214.5 MB**

绘卷战史，军阵退让、渡河与战后年表

## 原片对应关系

- 原文件名　淝水之战最终版.mp4
- Release 文件　05-feishui.mp4
- SHA-256　72694a72ebb73b5a5b6cfba154ffe247e8127161e44afc9c710c4f1035fc8363

## 发布素材

[横版封面](./%E6%B7%9D%E6%B0%B4%E4%B9%8B%E6%88%98%E6%A8%AA%E7%89%88%E5%B0%81%E9%9D%A2.png) · [竖版封面](./%E6%B7%9D%E6%B0%B4%E4%B9%8B%E6%88%98%E7%AB%96%E7%89%88%E5%B0%81%E9%9D%A2.png) · [发布文案](./%E6%B7%9D%E6%B0%B4%E4%B9%8B%E6%88%98%E5%8F%91%E5%B8%83%E6%96%87%E6%A1%88.md) · [整曲重拍表](./%E6%B7%9D%E6%B0%B4%E4%B9%8B%E6%88%98%E6%95%B4%E6%9B%B2%E9%87%8D%E6%8B%8D%E8%A1%A8.csv) · [画面与音效卡点表](./%E6%B7%9D%E6%B0%B4%E4%B9%8B%E6%88%98%E7%94%BB%E9%9D%A2%E4%B8%8E%E9%9F%B3%E6%95%88%E5%8D%A1%E7%82%B9%E8%A1%A8.csv)

## 制作记录

以下命令与工程入口对应本机制作工程。

《60秒绘卷·中国史》卷三，1080p、60 fps，时长 107.567 秒。用洛涧告捷、秦军退阵和晋军渡河三个动作串起前后经过。黄河以南战场地图与两岸军阵均为示意，标记用于讲述方位和行进，不代表兵力数量或精确古道。

- `public/cues.json` 保存分镜、历史文案及动作音效。
- `public/battlefield.mjs` 绘制推进地图、涨落水线和两岸阵形。`public/film.mjs` 负责镜头衔接、草木、鹤影、渡河步卒、战后年表和速记卡。可编辑的音效脚本为 `synthesize_audio.py`。
- 同一份 184.831 秒音源实测为 112.80 BPM。全曲表包含 87 个小节重拍，区分局部起音与网格推算。成片实际使用 31 个有局部起音的重拍。60 fps 下的时间量化误差最大为 8.33 毫秒。
- 军鼓、磬、拨弦、风声和入水音由代码合成，从各动作帧对应的采样位置起声。成片无解说。

安装 Node.js、Chrome、FFmpeg 后运行 `npm ci`。浏览器预览运行 `npm run preview`，Remotion Studio 运行 `npm run studio` 并选择 Feishui 合成。

1. `node analyze-beats.mjs "../素材/若如初见Vibe氛围版.m4a" "outputs/节拍分析.json"`
2. `node build-edit-grid.mjs`
3. `python synthesize_audio.py`（需要 NumPy）
4. `npm run render`（输出到 `outputs/淝水之战待检.mp4` 并做完整解码检查）

史料索引见发布文案（见本机工程）。
