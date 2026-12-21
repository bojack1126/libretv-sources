# LibreTV & FongMi 自动测活点播源

每周日北京时间 04:00 由 GitHub Actions 自动抓源、实测搜索与 m3u8 播放地址、按延迟排序，最多保留 **28** 个最快可用源（适配 Cloudflare Workers 免费版 50 次子请求上限）。

- **最近更新时间**：`2026-12-21T09:49:13.609Z`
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
| 1 | 最大资源① | `632 ms` | `http://zuidazy.me/api.php/provide/vod` |
| 2 | 电影天堂 | `669 ms` | `http://caiji.dyttzyapi.com/api.php/provide/vod` |
| 3 | 虎牙资源 | `768 ms` | `https://www.huyaapi.com/api.php/provide/vod` |
| 4 | 金鹰资源 | `792 ms` | `http://jyzyapi.com/provide/vod/from/jinyingm3u8` |
| 5 | 360资源② | `813 ms` | `https://360zyzz.com/api.php/provide/vod` |
| 6 | U酷影视 | `816 ms` | `https://api.ukuapi88.com/api.php/provide/vod` |
| 7 | 红牛资源 | `872 ms` | `https://www.hongniuzy2.com/api.php/provide/vod` |
| 8 | 豪华资源 | `877 ms` | `https://hhzyapi.com/api.php/provide/vod` |
| 9 | 优质资源 | `880 ms` | `https://api.yyzy-tv.vip/inc/apijson.php` |
| 10 | 无尽资源 | `902 ms` | `https://api.wujinapi.me/api.php/provide/vod` |
| 11 | 魔都动漫 | `943 ms` | `https://caiji.moduapi.cc/api.php/provide/vod` |
| 12 | 魔都资源 | `993 ms` | `https://www.mdzyapi.com/api.php/provide/vod` |
| 13 | iKun资源 | `1003 ms` | `https://ikunzyapi.com/api.php/provide/vod` |
| 14 | U酷资源② | `1042 ms` | `https://api.ukuapi.com/api.php/provide/vod` |
| 15 | 非凡资源 | `1043 ms` | `https://api.ffzyapi.com/api.php/provide/vod` |
| 16 | 最大资源② | `1044 ms` | `https://api.zuidapi.com/api.php/provide/vod` |
| 17 | 光速资源 | `1072 ms` | `https://api.guangsuapi.com/api.php/provide/vod` |
| 18 | 360资源① | `1110 ms` | `https://360zy.com/api.php/provide/vod` |
| 19 | 速播资源 | `1163 ms` | `https://subocaiji.com/api.php/provide/vod` |
| 20 | 极速资源 | `1290 ms` | `https://jszyapi.com/api.php/provide/vod` |
| 21 | 暴风资源 | `1316 ms` | `https://bfzy2.tv/api.php/provide/vod` |
| 22 | 量子资源① | `1351 ms` | `http://cj.lziapi.com/api.php/provide/vod/from/lzm3u8` |
| 23 | 新浪资源 | `1368 ms` | `https://api.xinlangapi.com/xinlangapi.php/provide/vod` |
| 24 | 非凡资源② | `1478 ms` | `https://ffzy5.tv/api.php/provide/vod` |
| 25 | 暴风资源 | `1546 ms` | `https://bfzyapi.com/api.php/provide/vod` |
| 26 | 爱奇艺资源 | `1834 ms` | `https://iqiyizyapi.com/api.php/provide/vod` |
| 27 | 量子资源② | `2077 ms` | `https://cj.lzcaiji.com/api.php/provide/vod` |
| 28 | 如意资源 | `2265 ms` | `https://cj.rycjapi.com/api.php/provide/vod` |
