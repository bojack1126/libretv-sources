# LibreTV & FongMi 自动测活点播源

每周日北京时间 04:00 由 GitHub Actions 自动抓源、实测搜索与 m3u8 播放地址、按延迟排序，最多保留 **28** 个最快可用源（适配 Cloudflare Workers 免费版 50 次子请求上限）。

- **最近更新时间**：`2026-12-21T09:52:23.625Z`
- **候选总数**：40
- **实测通过**：28（保留前 28 个）

## 订阅地址

- **LibreTV（GitHub Raw）**：`https://raw.githubusercontent.com/bojack1126/libretv-sources/main/sources.json`
- **LibreTV（jsDelivr 国内加速）**：`https://cdn.jsdelivr.net/gh/bojack1126/libretv-sources@main/sources.json`
- **FongMi 影视 / TVBox（GitHub Raw）**：`https://raw.githubusercontent.com/bojack1126/libretv-sources/main/fongmi.json`
- **FongMi 影视 / TVBox（jsDelivr 国内加速）**：`https://cdn.jsdelivr.net/gh/bojack1126/libretv-sources@main/fongmi.json`

## 当前可用点播源（按延迟升序）

| # | 名称 | 延迟 | API 地址 |
| ---: | :--- | ---: | :--- |
| 1 | 无尽资源 | `183 ms` | `https://api.wujinapi.me/api.php/provide/vod` |
| 2 | 最大资源① | `262 ms` | `http://zuidazy.me/api.php/provide/vod` |
| 3 | 红牛资源 | `285 ms` | `https://www.hongniuzy2.com/api.php/provide/vod` |
| 4 | 最大资源② | `293 ms` | `https://api.zuidapi.com/api.php/provide/vod` |
| 5 | U酷影视 | `322 ms` | `https://api.ukuapi88.com/api.php/provide/vod` |
| 6 | 虎牙资源 | `369 ms` | `https://www.huyaapi.com/api.php/provide/vod` |
| 7 | 豪华资源 | `375 ms` | `https://hhzyapi.com/api.php/provide/vod` |
| 8 | U酷资源② | `394 ms` | `https://api.ukuapi.com/api.php/provide/vod` |
| 9 | 新浪资源 | `414 ms` | `https://api.xinlangapi.com/xinlangapi.php/provide/vod` |
| 10 | 魔都动漫 | `466 ms` | `https://caiji.moduapi.cc/api.php/provide/vod` |
| 11 | 非凡资源② | `491 ms` | `https://ffzy5.tv/api.php/provide/vod` |
| 12 | 优质资源 | `516 ms` | `https://api.yyzy-tv.vip/inc/apijson.php` |
| 13 | 360资源② | `577 ms` | `https://360zyzz.com/api.php/provide/vod` |
| 14 | 金鹰资源 | `582 ms` | `http://jyzyapi.com/provide/vod/from/jinyingm3u8` |
| 15 | 电影天堂 | `595 ms` | `http://caiji.dyttzyapi.com/api.php/provide/vod` |
| 16 | 魔都资源 | `630 ms` | `https://www.mdzyapi.com/api.php/provide/vod` |
| 17 | 极速资源 | `682 ms` | `https://jszyapi.com/api.php/provide/vod` |
| 18 | 360资源① | `768 ms` | `https://360zy.com/api.php/provide/vod` |
| 19 | 速播资源 | `774 ms` | `https://subocaiji.com/api.php/provide/vod` |
| 20 | iKun资源 | `775 ms` | `https://ikunzyapi.com/api.php/provide/vod` |
| 21 | 光速资源 | `793 ms` | `https://api.guangsuapi.com/api.php/provide/vod` |
| 22 | 暴风资源 | `913 ms` | `https://bfzy2.tv/api.php/provide/vod` |
| 23 | 暴风资源 | `1132 ms` | `https://bfzyapi.com/api.php/provide/vod` |
| 24 | 量子资源① | `1343 ms` | `http://cj.lziapi.com/api.php/provide/vod/from/lzm3u8` |
| 25 | 非凡资源 | `1523 ms` | `https://api.ffzyapi.com/api.php/provide/vod` |
| 26 | 量子资源② | `1584 ms` | `https://cj.lzcaiji.com/api.php/provide/vod` |
| 27 | 如意资源 | `1688 ms` | `https://cj.rycjapi.com/api.php/provide/vod` |
| 28 | 爱奇艺资源 | `2397 ms` | `https://iqiyizyapi.com/api.php/provide/vod` |
