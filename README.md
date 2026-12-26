# LibreTV & FongMi 自动测活点播源

每周日北京时间 04:00 由 GitHub Actions 自动抓源、实测搜索与 m3u8 播放地址、按延迟排序，最多保留 **28** 个最快可用源（适配 Cloudflare Workers 免费版 50 次子请求上限）。

- **最近更新时间**：`2026-12-26T23:29:33.914Z`
- **候选总数**：40
- **实测通过**：28（保留前 28 个）

## 订阅地址

- **LibreTV（GitHub Raw）**：`https://raw.githubusercontent.com/bojack1126/libretv-sources/main/sources.json`
- **LibreTV（jsDelivr 国内加速）**：`https://cdn.jsdelivr.net/gh/bojack1126/libretv-sources@main/sources.json`
- **FongMi 影视 / TVBox（GitHub Raw）**：`https://raw.githubusercontent.com/bojack1126/libretv-sources/main/fongmi.json`
- **FongMi 影视 / TVBox（jsDelivr 国内加速）**：`https://cdn.jsdelivr.net/gh/bojack1126/libretv-sources@main/fongmi.json`
- **电视直播 M3U（mytv-android，GitHub Raw）**：`https://raw.githubusercontent.com/bojack1126/libretv-sources/main/live.m3u`
- **电视直播 M3U（mytv-android，jsDelivr 国内加速）**：`https://cdn.jsdelivr.net/gh/bojack1126/libretv-sources@main/live.m3u`

## 当前可用点播源（按延迟升序）

| # | 名称 | 延迟 | API 地址 |
| ---: | :--- | ---: | :--- |
| 1 | 红牛资源 | `201 ms` | `https://www.hongniuzy2.com/api.php/provide/vod` |
| 2 | 无尽资源 | `292 ms` | `https://api.wujinapi.me/api.php/provide/vod` |
| 3 | 虎牙资源 | `315 ms` | `https://www.huyaapi.com/api.php/provide/vod` |
| 4 | 豪华资源 | `322 ms` | `https://hhzyapi.com/api.php/provide/vod` |
| 5 | 最大资源② | `342 ms` | `https://api.zuidapi.com/api.php/provide/vod` |
| 6 | 魔都动漫 | `377 ms` | `https://caiji.moduapi.cc/api.php/provide/vod` |
| 7 | 魔都资源 | `464 ms` | `https://www.mdzyapi.com/api.php/provide/vod` |
| 8 | 新浪资源 | `523 ms` | `https://api.xinlangapi.com/xinlangapi.php/provide/vod` |
| 9 | 优质资源 | `524 ms` | `https://api.yyzy-tv.vip/inc/apijson.php` |
| 10 | U酷资源② | `526 ms` | `https://api.ukuapi.com/api.php/provide/vod` |
| 11 | 最大资源① | `549 ms` | `http://zuidazy.me/api.php/provide/vod` |
| 12 | U酷影视 | `549 ms` | `https://api.ukuapi88.com/api.php/provide/vod` |
| 13 | 非凡资源② | `590 ms` | `https://ffzy5.tv/api.php/provide/vod` |
| 14 | 360资源② | `591 ms` | `https://360zyzz.com/api.php/provide/vod` |
| 15 | 光速资源 | `599 ms` | `https://api.guangsuapi.com/api.php/provide/vod` |
| 16 | 电影天堂 | `760 ms` | `http://caiji.dyttzyapi.com/api.php/provide/vod` |
| 17 | iKun资源 | `779 ms` | `https://ikunzyapi.com/api.php/provide/vod` |
| 18 | 极速资源 | `835 ms` | `https://jszyapi.com/api.php/provide/vod` |
| 19 | 暴风资源 | `871 ms` | `https://bfzy2.tv/api.php/provide/vod` |
| 20 | 金鹰资源 | `934 ms` | `http://jyzyapi.com/provide/vod/from/jinyingm3u8` |
| 21 | 非凡资源 | `1058 ms` | `https://api.ffzyapi.com/api.php/provide/vod` |
| 22 | 量子资源① | `1106 ms` | `http://cj.lziapi.com/api.php/provide/vod/from/lzm3u8` |
| 23 | 暴风资源 | `1144 ms` | `https://bfzyapi.com/api.php/provide/vod` |
| 24 | 速播资源 | `1156 ms` | `https://subocaiji.com/api.php/provide/vod` |
| 25 | 360资源① | `1365 ms` | `https://360zy.com/api.php/provide/vod` |
| 26 | 如意资源 | `1484 ms` | `https://cj.rycjapi.com/api.php/provide/vod` |
| 27 | 量子资源② | `1754 ms` | `https://cj.lzcaiji.com/api.php/provide/vod` |
| 28 | 爱奇艺资源 | `2699 ms` | `https://iqiyizyapi.com/api.php/provide/vod` |
