# 英伟达一月涨跌

[下载最终版 MP4](https://github.com/Jay168-ney/video-production-archive/releases/download/videos-2026-11-29/12-nvda-one-month.mp4) · [返回成片目录](../../README.md) · [通用制作流程](../../制作流程.md)

**23.4 秒 · 1920 × 1080 / 30 fps · 4.4 MB**

历史收盘价、交易卡与两段涨跌动效

## 原片对应关系

- 原文件名　英伟达一月涨跌最终版.mp4
- Release 文件　12-nvda-one-month.mp4
- SHA-256　79441404fcd4ab136e0cc021a974b8ab374a68d588eaf3fbfb0c4082087982f6

## 制作记录

以下命令与工程入口对应本机制作工程。

23.4 秒横屏行情回放。开场的旋转徽章、光标点击、倾斜交易卡与两段涨跌数字参考了 Polymarket 发布片的节奏。画面、行情卡片、配乐和旁白按 NVDA 的历史走势重新制作。[参考影片与镜头拆解](https://launchscene.app/v/polymarket-polymarket-bitcoin-up-or-down-5-minute-up-down-cr)

### 行情口径

取 2026 年 10 月 26 日至 11 月 24 日美东常规交易时段的 22 个日收盘价。11 月 25 日制作时，美股当天尚未收盘。逐日收盘价由两处历史行情交叉核对。[Twelve Data 历史行情](https://twelvedata.com/markets/543571/stock/nasdaq/nvda/historical-data) · [Stock Analysis 历史行情](https://stockanalysis.com/stocks/nvda/history/?period=daily)

| 美东交易日 | 收盘价 | 较上一交易日 | 相对模拟成本 |
| --- | ---: | ---: | ---: |
| 10/26 | $216.00 | — | 0.00% |
| 10/27 | $217.94 | +0.90% | +0.90% |
| 11/20 | $125.53 | −14.01% | −41.88% |
| 11/23 | $165.05 | +31.48% | −23.59% |
| 11/24 | $155.38 | −5.86% | −28.06% |

模拟于 10 月 26 日收盘以 216 美元买入 1 股，持有到 11 月 24 日收盘。期末浮亏 60.62 美元。单日涨跌用当日与前一交易日收盘价算，持仓盈亏用当日收盘价与买入价算。结果以美元计，未计交易费用、税费、股息与汇率。图中绿线为当日上涨，红线为当日下跌，虚线表示买入成本。

22 条行情原始快照和计算值保存在「素材/行情」。日期均为交易所当地日期。

### 编辑与导出

在「制作工程」运行 `npm ci` 还原固定版本依赖，再运行 `npm run preview`。编辑入口为 `src/index.tsx`，镜头在 `src/Scenes.tsx`，折线和标签由 `src/Chart.tsx` 根据行情快照绘制。运行 `npm run check` 可检查类型，运行 `npm run render` 可导出「渲染输出/待验收.mp4」。导出需要 FFmpeg。

「素材/声音」内含已对齐的 48 kHz 立体声混音及中文旁白分句。旁白文案在 `脚本/旁白.json`。重生成旁白需 Python 与 `edge-tts`，重混需 Python、NumPy、SciPy 与 FFmpeg。现成音轨可用于离线剪辑和出片。
