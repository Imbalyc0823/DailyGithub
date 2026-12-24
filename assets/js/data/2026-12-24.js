/* GitHub Trending 快照 · 2026-12-24
 * 数据来源：https://github.com/trending?since=daily&spoken_language_code=zh
 *           https://github.com/trending?since=daily
 * 采集时间：2026-12-24 12:06 GMT+8
 * 说明：stars / today 为采集时刻页面展示值（weekly 段的 today 为本周新增星标）；
 *       intro 为基于 README 的导读（全球版为中文编译）；img 为 README 配图转存后的本地 jpg。
 * 由 tools/build-data.js 生成，请勿手工编辑。
 */
window.GH_TRENDING = window.GH_TRENDING || {};
window.GH_TRENDING["2026-12-24"] = {
 "date": "2026-12-24",
 "label": "2026 年 12 月 24 日",
 "weekday": "星期四",
 "collectedAt": "2026-12-24 12:06 GMT+8",
 "sources": {
  "zh": "https://github.com/trending?since=daily&spoken_language_code=zh",
  "global": "https://github.com/trending?since=daily"
 },
 "zh": [
  {
   "owner": "ruanyf",
   "name": "weekly",
   "lang": "—",
   "stars": 111079,
   "today": 135,
   "desc": "科技爱好者周刊，每周五发布",
   "intro": "第 10 → 第 1，+130 → +135，仍是中文榜唯一破百的两条之一。README 记录：这是每周五发布、记录一周值得分享的科技内容的周刊，欢迎投稿文章/软件/资源，讨论区另有免费的《谁在招人》程序员招聘帖；2026 年已出到第 424 期《Awesome 仓库不再 awesome》，近几期标题包括《密码学发生了什么事》《Anthropic 员工怎么看待 AI》《AI 的疯狂造富》《最分心的一年》。周五发刊后第六天，增量还在往上走。",
   "tag": "科技爱好者周刊"
  },
  {
   "owner": "sngyai",
   "name": "Sequoia-X",
   "lang": "Python",
   "stars": 9503,
   "today": 62,
   "desc": "A股自动选股系统 — 多种技术形态自动扫描，收盘后自动运行并推送飞书",
   "intro": "稳守第 2，+61 → +62。README 介绍 Sequoia-X V2 是面向 A 股市场的量化选股系统，按现代 Python 工程化标准从零重构：OOP 架构、向量化计算、增量数据更新，每日收盘后自动选股并推送飞书。默认从 TickFlow 免费日 K 服务取数，也可切 BaoStock、AkShare 或 Tushare Pro 并自配备用顺序，行情存本地 SQLite；内置海龟突破、均线放量、高窄旗形、涨停洗盘、跌停反包、欧奈尔 RPS 突破、定增监控七个策略，支持 Docker Compose 与 crontab 每个交易日 19:15 自动运行。",
   "tag": "A股量化选股 V2"
  },
  {
   "owner": "Johnshall",
   "name": "Shadowrocket-ADBlock-Rules-Forever",
   "lang": "—",
   "stars": 33189,
   "today": 31,
   "desc": "提供多款 Shadowrocket 规则，拥有强劲的广告过滤功能。每日 8 时重新构建规则。",
   "intro": "第 7 → 第 3，+37 → +31。原作者 h2y 停更后由作者接手维护，每天北京时间 8:00 重新构建发布。规则是纯文本、不含任何代理功能，只规定哪些网站直连、哪些走代理：黑名单转自最新 GFWList 与 Greatfire 屏蔽域名，去广告合并 EasyList、EasyList China、Peter Lowe 与乘风规则，另加 iOS 端网页/App/视频广告的自定义规则；提供黑名单、白名单、国内外划分、全局直连/全局代理、回国、仅去广告与懒人配置等多套方案，可用快捷指令每天自动更新，并重构了 top500 网站连接情况表。",
   "tag": "Shadowrocket 规则",
   "img": "assets/img/2026-12-24/Johnshall__Shadowrocket-ADBlock-Rules-Forever.jpg",
   "imgW": 1024,
   "imgH": 615
  },
  {
   "owner": "521xueweihan",
   "name": "HelloGitHub",
   "lang": "Python",
   "stars": 197584,
   "today": 317,
   "desc": "分享 GitHub 上有趣、入门级的开源项目。Share interesting, entry-level open source projects on GitHub.",
   "intro": "第 20 → 第 4，+304 → +317，连续第八天破百，并与 ruanyf/weekly 成为今天中文榜唯二破百。README 介绍：HelloGitHub 分享 GitHub 上有趣、入门级的开源项目，每月 28 号以月刊形式更新，内容涵盖有趣入门项目、开源书籍、实战项目与企业级项目，官网 hellogithub.com 与公众号同步，目前最新为第 128 期——距 12 月 28 日发第 129 期还有四天，增量提前抬起来了。",
   "tag": "月刊式开源项目分享"
  },
  {
   "owner": "AstrBotDevs",
   "name": "AstrBot",
   "lang": "Python",
   "stars": 48750,
   "today": 39,
   "desc": "在任意聊天工具中打造你想要的 AI Agent。/ The building blocks for your AI agent in every chat. / AstrBot is an AI Agent Assistant & development framework that integrates lots of IM platforms, LLMs, plugins and AI feature. ✨",
   "intro": "第 18 → 第 5，+43 → +39。README 用一句话定位：在任意聊天工具中打造你想要的 AI Agent —— 一套把多种 IM 平台、大模型、插件与 AI 能力串起来的 Agent 助手与开发框架。仓库提供简体中文、繁體中文、日本語、Français、Español、Русский 多语言说明，Python 3.12+，发了版本徽章与 DeepWiki 问答入口。",
   "tag": "IM 里的 AI Agent 框架"
  },
  {
   "owner": "maotoumao",
   "name": "MusicFree",
   "lang": "TypeScript",
   "stars": 30329,
   "today": 84,
   "desc": "插件化、定制化、无广告的免费音乐播放器",
   "intro": "第 3 → 第 6，+86 → +84。README：插件化、定制化、无广告的免费音乐播放器，支持 Android 与 HarmonyOS，适配手机、平板、折叠屏与车机横屏，桌面版也已推出。本体不集成任何平台音源，搜索、播放、歌单、歌词全部靠插件；支持本地音乐（含 m4b 有声书）、歌词缓存与译文、均衡器、自定义主题、WebDAV 备份。作者特别声明：应用市场同名软件是套名的广告软件，收费版均为假冒，示例插件会过滤 VIP 与付费歌曲。",
   "tag": "插件化免费音乐播放器"
  },
  {
   "owner": "RapidAI",
   "name": "RapidOCR",
   "lang": "Python",
   "stars": 8903,
   "today": 17,
   "desc": "📄 Awesome OCR multiple programing languages toolkits based on ONNX Runtime, OpenVINO, MNN, PaddlePaddle, TensorRT and PyTorch.",
   "intro": "从第 19 回到第 7，+6 → +17，把前两天的低位补了回来。README：完全开源、免费的 OCR 工具，多平台、多语言、可快速离线部署，默认支持中英文；它源于把 PaddleOCR 的模型转成兼容性更好的 ONNX 格式以简化并加速推理部署，并在 Python、C++、Java、C# 等多语言上做跨平台移植。可跑在 ONNX Runtime、OpenVINO、MNN、PaddlePaddle、TensorRT、PyTorch 等引擎上，名字取 Rapid（操作简单、响应快）、Good & Economical（低资源、高性价比）、Intelligent（深度学习识别）三层意思。",
   "tag": "多端离线 OCR 工具"
  },
  {
   "owner": "521xueweihan",
   "name": "GitHub520",
   "lang": "Python",
   "stars": 30818,
   "today": 29,
   "desc": "😘 让你“爱”上 GitHub，解决访问时图裂、加载慢的问题。（无需安装）",
   "intro": "第 15 → 第 8，+38 → +29。README：不用安装任何程序，只改本地 hosts，5 分钟解决 GitHub 访问慢和图片加载不出来的问题；raw.hellogithub.com/hosts 与 hosts.json 两个地址不访问 GitHub 也能拿到最新内容，文件里每小时更新一次 IP 映射（今天抓到的版本是 2026-12-24T10:11:57+08:00）。README 顶部挂着赞助提示：服务器 2026-12-31 到期，续费需要 831 元/年。",
   "tag": "GitHub hosts 自动更新",
   "img": "assets/img/2026-12-24/521xueweihan__GitHub520.jpg",
   "imgW": 1024,
   "imgH": 644
  },
  {
   "owner": "krahets",
   "name": "hello-algo",
   "lang": "Python",
   "stars": 133558,
   "today": 69,
   "desc": "《Hello 算法》：动画图解、一键运行的数据结构与算法教程。支持简中、繁中、English、日本語，提供 Python, Java, C++, C, C#, JS, Go, Swift, Rust, Ruby, Kotlin, TS, Dart 等代码实现",
   "intro": "从第 1 退到第 9，但 +45 → +69 反倒涨了 53%——位次掉了、速度没掉。README：《Hello 算法》是一本开源免费、新手友好的数据结构与算法入门教程，全书动画图解、代码可一键运行，提供简体中文、繁體中文、English、日本語、Русский、한국어 多语言版本，以及 Python、Java、C++、C、C#、JavaScript、Go、Swift、Rust、Ruby、Kotlin、TypeScript、Dart 十三门语言的代码实现；推荐语来自清华邓俊辉教授与李沐，文本与代码以 CC BY-NC-SA 4.0 授权。",
   "tag": "动画图解算法教程",
   "img": "assets/img/2026-12-24/krahets__hello-algo.jpg",
   "imgW": 1024,
   "imgH": 408
  },
  {
   "owner": "Moriafly",
   "name": "SaltPlayerSource",
   "lang": "—",
   "stars": 7887,
   "today": 9,
   "desc": "A multi-platform local music player in continuous development since 2020, serving over one million users. This repository is used for issue tracking and official Android package releases.",
   "intro": "新进第 10，+9。Salt Player（椒盐音乐）的发布、反馈与公告仓库。README：一款本地音乐播放器，2020 年起持续开发，服务超百万用户；Android 6.0+ 支持 arm64-v8a 与 armeabi-v7a，分标准包与 Google Play 渠道包（签名不同、互不兼容，更新策略不同），另有 iPhone/iPad、Windows 微软商店与 Steam 版，Windows 文档在 SPW 仓库。README 还详细写了 APK 版本号命名规则（主版本.次版本.补丁.紧急修复 + release/beta/alpha + 构建时间 + 渠道 + 架构），并提醒只从官方渠道下载。",
   "tag": "椒盐音乐发布仓库"
  },
  {
   "owner": "d2l-ai",
   "name": "d2l-zh",
   "lang": "Python",
   "stars": 83112,
   "today": 18,
   "desc": "《动手学深度学习》：面向中文读者、能运行、可讨论。中英文版被70多个国家的500多所大学用于教学。",
   "intro": "第 5 → 第 11，+22 → +18。README：《动手学深度学习》中文版，面向中文读者、能运行、可讨论，中英文版被 70 多个国家的 500 多所大学用于教学；主张学以致用，在同一处讲清概念、数学与工程实现，所有代码可运行，并配论坛答疑。第二版在 zh.d2l.ai，另附伯克利 STAT 157 课程的中文课件，推荐语有韩家炜、Bernhard Schölkopf、周志华、张潼、黄仁勋、余凯等。",
   "tag": "动手学深度学习",
   "img": "assets/img/2026-12-24/d2l-ai__d2l-zh.jpg",
   "imgW": 440,
   "imgH": 336
  },
  {
   "owner": "lxgw",
   "name": "LxgwWenKai",
   "lang": "Python",
   "stars": 27654,
   "today": 15,
   "desc": "An open-source Chinese font derived from Fontworks' Klee One. 一款开源中文字体，基于 FONTWORKS 出品字体 Klee One 衍生。",
   "intro": "新进第 12，+15。README：基于 FONTWORKS Klee One 衍生的开源中文字体，OFL 1.1 协议。作者在开头置顶提醒：单款字体在电商平台被倒卖直接违反 OFL；多款 OFL 字体打包成合集属「聚合豁免」可以转售，但钱不会流向作者；若单位法务不认 OFL，建议改用其他可开授权证明的字体。家族版本很全：完整版、屏幕阅读版、轻便版、GB、TC、韩文版 LXGW WenKai KR，以及与 Ysabeau Office 搭配的 LXGW Bright；Magisk 模块已停止维护，改为提供模板项目。",
   "tag": "霞鹜文楷开源字体",
   "img": "assets/img/2026-12-24/lxgw__LxgwWenKai.jpg",
   "imgW": 1024,
   "imgH": 576
  },
  {
   "owner": "wanglin2",
   "name": "mind-map",
   "lang": "JavaScript",
   "stars": 13318,
   "today": 7,
   "desc": "SimpleMindMap（思绪思维导图）：一个强大的思维导图。A powerful mind map.",
   "intro": "新进第 13，+7。README：思绪思维导图（SimpleMindMap）分两部分——开源 JS 库与闭源客户端。本仓库里的 Web 库不依赖任何框架，可快速开发 Web 思维导图产品，基于 Vue2 + ElementUI 的 Web 版支持操作本地文件、可当在线版或自部署，但官方注明已停止维护；闭源客户端与插件仍在积极更新：无限文件与自由节点、思维导图/逻辑图/目录/组织/时间轴/鱼骨/表格等结构、上百主题与 AI 生成主题，可导入 XMind、FreeMind、Markdown，导出 PNG、SVG、PDF 等，并支持 AI 配置、WebDAV 云同步。",
   "tag": "SimpleMindMap 思维导图",
   "img": "assets/img/2026-12-24/wanglin2__mind-map.jpg",
   "imgW": 1024,
   "imgH": 681
  },
  {
   "owner": "JoeanAmier",
   "name": "TikTokDownloader",
   "lang": "JavaScript",
   "stars": 18298,
   "today": 28,
   "desc": "抖音 / TikTok 平台作品下载/数据采集工具",
   "intro": "第 14 名不变，+34 → +28。README：抖音 / TikTok 平台作品下载与数据采集工具，历史名 TikTokDownloader，现已更名 DouK-Downloader；支持下载抖音视频/图集/实况与最高画质文件、TikTok 视频/图集，批量下载账号作品、收藏夹与合集，采集作品评论、热榜、搜索与账号详细数据，下载直播拉流（可调 ffmpeg），数据存 CSV/XLSX/SQLite；带 Web UI 与 Web API（127.0.0.1:5555/docs），支持多线程、断点续传、剪贴板监听与代理。作者计划在 6.0 版本彻底重构并支持 GUI。",
   "tag": "抖音/TikTok 下载采集",
   "img": "assets/img/2026-12-24/JoeanAmier__TikTokDownloader.jpg",
   "imgW": 512,
   "imgH": 512
  },
  {
   "owner": "zizifn",
   "name": "edgetunnel",
   "lang": "JavaScript",
   "stars": 9402,
   "today": 9,
   "desc": "Running V2ray inside edge/serverless runtime",
   "intro": "第 11 → 第 15，+8 → +9；根目录至今没有有效 README，只能按仓库描述和结构写：在 edge/serverless 运行时里运行 V2ray 的脚本方案，借 Cloudflare Workers/Pages 一类边缘环境转发流量，仓库只放单文件脚本与部署说明，没有正式文档。",
   "tag": "Edge 函数跑 V2ray"
  },
  {
   "owner": "Evil0ctal",
   "name": "Douyin_TikTok_Download_API",
   "lang": "Python",
   "stars": 22126,
   "today": 37,
   "desc": "🚀 自托管的抖音、TikTok 数据采集与无水印视频下载 API，支持 AI agent 通过 MCP 调用与离线语音转文字，Docker 一键部署。| Self-hosted TikTok & Douyin scraper and no-watermark video downloader — async REST API, MCP server for AI agents, CLI and web console, plus offline speech-to-text for downloaded videos. Self-healing identity pool, PostgreSQL archive, one docker compose up.",
   "intro": "第 12 → 第 16，+29 → +37，涨 28%。README：自托管的抖音 / TikTok 数据采集与无水印视频下载 API，一句 docker compose up 起全栈；自带会自我修复的身份池，对外提供异步 REST API、给 AI agent 用的 MCP 服务器、CLI 与 Web 控制台。可抓取作品、作者、评论、音乐、话题、直播、热榜与搜索结果，下载无水印视频和图集，数据落在自己的 PostgreSQL；已下载的视频还能在同一台机器上离线转成文字。开源免费，无注册、无配额。",
   "tag": "自托管抖音 TikTok API",
   "img": "assets/img/2026-12-24/Evil0ctal__Douyin_TikTok_Download_API.jpg",
   "imgW": 800,
   "imgH": 800
  },
  {
   "owner": "fanmingming",
   "name": "live",
   "lang": "JavaScript",
   "stars": 29212,
   "today": 11,
   "desc": "✯ 可直连访问的电视/广播图标库与相关工具项目 ✯ 🔕 永久免费 直连访问 完整开源 不断完善的台标 支持IPv4/IPv6双栈访问 🔕",
   "intro": "新进第 17，+11。README：可直连访问的电视/广播图标库与相关工具项目，永久免费、支持 IPv4/IPv6 双栈；台标按 live.fanmingming.cn/tv/{name}.png 与 /radio/{name}.png 调用。附带一串小工具：EPG 接口 e.xml、Bing 每日图片、m3u8 在线下载、TXT 转 M3U、M3U 转 TXT、M3U8 Web Player。m3u 订阅需自备可用的直播源并托管到自己的 GitHub Pages，项目本身不存储任何流媒体内容。",
   "tag": "电视广播图标库"
  },
  {
   "owner": "ScottSloan",
   "name": "Bili23-Downloader",
   "lang": "Python",
   "stars": 10224,
   "today": 36,
   "desc": "开源、免费、跨平台的 B 站视频下载工具，支持多线程加速、音视频分离、弹幕元数据获取、自定义命名与分类等功能。Open Source, Free, Cross-Platform Bilibili Video Downloader.",
   "intro": "第 6 → 第 18，+44 → +36。README：开源、免费、跨平台的 B 站视频下载工具，兼容 Windows（含 Win 7）、Linux、macOS，Fluent Design 界面可切深浅色并记住窗口位置。支持投稿视频、番剧、电影、课程、互动视频、音乐、UP 主空间、收藏夹、每周必看、稍后再看、历史记录等类型，多线程 + 断点续传 + 失败自动重排队；画质最高 8K/HDR/杜比视界，音质支持 Hi-Res 无损与杜比全景声，弹幕与字幕可嵌入 mkv，自动生成 Kodi/Jellyfin/Emby 的 NFO 元数据；内置 MCP 服务器，可让 AI 客户端解析链接并创建下载任务。",
   "tag": "B 站视频下载器",
   "img": "assets/img/2026-12-24/ScottSloan__Bili23-Downloader.jpg",
   "imgW": 1024,
   "imgH": 512
  },
  {
   "owner": "iDvel",
   "name": "rime-ice",
   "lang": "Lua",
   "stars": 20880,
   "today": 33,
   "desc": "Rime 配置：雾凇拼音 | 长期维护的简体词库",
   "intro": "第 16 → 第 19，+22 → +33，涨 50%。README：雾凇拼音是一份开箱即用的简体中文 Rime 配置，词库长期维护、完全离线、跨平台；含全拼（雾凇拼音）与自然码、小鹤、微软、搜狗、智能 ABC、拼音加加、紫光、九键等双拼方案，以及百万级中英词库（8105 常用字 + base/ext/tencent 词库 + 约 2 万英文词 + 手搓 Emoji）。适配小狼毫 Weasel、鼠须管 Squirrel、Fcitx5、iBus 等几乎所有 Rime 应用，下载 full.zip 覆盖用户目录重新部署即可，也可用 plum 命令行安装。",
   "tag": "雾凇拼音 Rime 配置",
   "img": "assets/img/2026-12-24/iDvel__rime-ice.jpg",
   "imgW": 1024,
   "imgH": 313
  },
  {
   "owner": "XIU2",
   "name": "CloudflareSpeedTest",
   "lang": "Go",
   "stars": 30749,
   "today": 13,
   "desc": "🌩「自选优选 IP」测试 Cloudflare CDN 延迟和速度，获取最快 IP ！当然也支持其他 CDN / 多个解析 IP 的网站 ~",
   "intro": "新进第 20，+13。README：国外很多网站用 Cloudflare CDN，但分给中国内地访客的 IP 延迟高、丢包多、速度慢；Cloudflare 公开了全部 IP 段，这个 Go 工具就是用来测延迟和下载速度、挑出对自己最快的 IP（IPv4 + IPv6），也支持其他 CDN 或多个解析 IP 的网站（需自备下载测速地址）。Windows 直接双击 cfst.exe，或 scoop 安装，另提供 GitHub Releases 与蓝奏云下载；README 提醒 Cloudflare 已明文禁止代理方式使用。",
   "tag": "Cloudflare 优选 IP"
  },
  {
   "owner": "zhayujie",
   "name": "CowAgent",
   "lang": "Python",
   "stars": 48479,
   "today": 14,
   "desc": "Open-source personal AI assistant & Agent Harness. Plans tasks, runs tools and skills, self-evolves with memory and knowledge. Multi-agent, multi-model, multi-channel. Lightweight, extensible, one-line install.",
   "intro": "新进第 21，+14。README：原名 chatgpt-on-wechat，现正式更名 CowAgent —— 开源的个人 AI 助手与 Agent Harness，多模型、多渠道（Web、桌面、移动端与各大 IM）、多 Agent、轻量可扩展。它能拆解复杂任务并循环调用工具与技能直到完成，支持后台与定时任务以及关键步骤审批；记忆分上下文、每日、核心三层，配 Deep Dream 自动蒸馏和关键词 + 向量混合检索；知识自动整理成 Markdown wiki 与可视化知识图谱，还能复盘对话来改进技能（Self-Evolution）；数据存在本地并可跨设备同步。",
   "tag": "开源个人 AI 助手",
   "img": "assets/img/2026-12-24/zhayujie__CowAgent.jpg",
   "imgW": 1024,
   "imgH": 454
  }
 ],
 "global": [
  {
   "owner": "mlflow",
   "name": "mlflow",
   "lang": "Python",
   "stars": 29624,
   "today": 14,
   "desc": "The open source AI engineering platform for agents, LLMs, and ML models. MLflow enables teams of all sizes to debug, evaluate, monitor, and optimize production-quality AI applications while controlling costs and managing access to models and data.",
   "intro": "空降第 1，但只有 +14，是今天全球榜「位次与增量最脱节」的一条——第 18 名 NOCA 的 +2,957 是它的 211 倍。README：MLflow 是最大的开源 AI 工程平台，面向 agent、LLM 与 ML 模型，帮各种规模的团队调试、评估、监控并优化生产级 AI 应用，同时控制成本、管理模型与数据访问；月下载量超过 6,000 万。核心能力包括生产级 tracing 可观测、评测与监控、Prompt 管理（registry）与自动优化，以及管理成本与模型访问的 AI Gateway；整套平台可用 Docker、Kubernetes 或任意云自托管。",
   "tag": "AI 工程平台",
   "img": "assets/img/2026-12-24/mlflow__mlflow.jpg",
   "imgW": 1024,
   "imgH": 691
  },
  {
   "owner": "pydantic",
   "name": "pydantic",
   "lang": "Python",
   "stars": 30236,
   "today": 34,
   "desc": "Data validation using Python type hints",
   "intro": "新进第 2，+34。README：用 Python 类型注解做数据校验的事实标准库——用纯 Python 定义数据该长什么样，再交给 Pydantic 校验，快、可扩展，对 linter、IDE 友好。V2 是彻底重写，带来大量新特性与性能提升，也有破坏性变更；同时内置最新版 V1 方便渐进迁移（from pydantic import v1）。README 顺带推广同门的 AI 可观测与评测平台 Logfire，并提供 llms.txt 供大模型读取文档。",
   "tag": "Python 类型校验"
  },
  {
   "owner": "apache",
   "name": "kafka",
   "lang": "Java",
   "stars": 34477,
   "today": 17,
   "desc": "Apache Kafka - A distributed event streaming platform",
   "intro": "新进第 3，+17。README：Apache Kafka 是开源分布式事件流平台，被数千家公司用于高性能数据管道、流式分析、数据集成与关键业务应用。构建与测试使用 Java 17 和 25，clients 与 streams 模块的 release 参数设为 11、其余为 17 以保证最低版本兼容；Scala 只支持 2.13。./gradlew jar 打 JAR，另有 srcJar、javadoc、scaladoc、单元/集成测试与单测重跑等常用命令。",
   "tag": "分布式事件流平台"
  },
  {
   "owner": "solidjs",
   "name": "solid",
   "lang": "TypeScript",
   "stars": 37219,
   "today": 1,
   "desc": "A declarative, efficient, and flexible JavaScript library for building user interfaces.",
   "intro": "新进第 4，+1，是今天两条榜所有仓库里最低的增量。README：Solid 是声明式的 JavaScript UI 库，不用虚拟 DOM——构建时把 JSX 模板编译成真实 DOM 操作，靠细粒度响应式更新；组件函数只在挂载时运行一次，响应是「按表达式」而不是「按重渲染」，计数器里 {doubled()} 只编译成一个受追踪的更新点。README 给出 createSignal 写法与编译后的代码对照，官网、文档、教程与 Playground 齐全。",
   "tag": "细粒度响应式 UI 库"
  },
  {
   "owner": "sveltejs",
   "name": "svelte",
   "lang": "JavaScript",
   "stars": 90257,
   "today": 24,
   "desc": "web development for the rest of us",
   "intro": "新进第 5，+24。README：Svelte 是构建 Web 应用的一种新方式——它是编译器，把声明式组件转换成高效的 JavaScript，精准地更新 DOM。项目以 MIT 协议开源，开发完全依靠志愿者，通过 Open Collective 接受赞助以覆盖托管等开销；路线图、贡献指南与 svelte 包都在仓库内，官网 svelte.dev 有完整教程与文档。",
   "tag": "编译时前端框架",
   "img": "assets/img/2026-12-24/sveltejs__svelte.jpg",
   "imgW": 1024,
   "imgH": 256
  },
  {
   "owner": "golang",
   "name": "go",
   "lang": "Go",
   "stars": 138429,
   "today": 45,
   "desc": "The Go programming language",
   "intro": "新进第 6，+45，是新进 18 条基础设施里增量最高的一条。README：Go 是一门开源编程语言，旨在让构建简单、可靠、高效的软件变得容易；官方仓库是 go.googlesource.com/go 的镜像，源码以 BSD 风格许可发布。二进制发行版在 go.dev/dl，也支持源码安装；项目用 issue tracker 只收 bug 报告与提案，提问建议去 Go wiki。README 里的 Gopher 形象由 Renee French 绘制，采用 CC BY 4.0 授权。",
   "tag": "Go 编程语言"
  },
  {
   "owner": "dmlc",
   "name": "xgboost",
   "lang": "C++",
   "stars": 29190,
   "today": 5,
   "desc": "Scalable, Portable and Distributed Gradient Boosting (GBDT, GBRT or GBM) Library, for Python, R, Java, Scala, C and more. Runs on single machine, Hadoop, Spark, Dask, Flink and DataFlow",
   "intro": "新进第 7，+5。README：XGBoost 是优化的分布式梯度提升库，设计目标是高效、灵活、可移植，在 Gradient Boosting 框架下实现 GBDT/GBM 并行树提升，能又快又准地解决大量数据科学问题；同一套代码可跑在 Kubernetes、Hadoop、SGE、Dask、Spark、PySpark 等分布式环境，处理数十亿样本。Apache-2 许可，代表论文为《XGBoost: A Scalable Tree Boosting System》，提供 Python、R、Java、Scala、C 等接口。",
   "tag": "梯度提升库 XGBoost"
  },
  {
   "owner": "vllm-project",
   "name": "vllm",
   "lang": "Python",
   "stars": 99451,
   "today": 55,
   "desc": "A high-throughput and memory-efficient inference and serving engine for LLMs",
   "intro": "新进第 8，+55。README：vLLM 是快速、易用、省钱的 LLM 推理与服务库，源自 UC Berkeley Sky Computing Lab，现由 2,000 多名贡献者维护。速度来自 PagedAttention 管理 KV 内存、连续批处理、chunked prefill、前缀缓存，以及 FP8、NVFP4、INT8/INT4、GPTQ/AWQ、GGUF 等量化方案和 FlashAttention、FlashInfer 等内核；支持投机解码与分离式 prefill/decode。兼容 OpenAI 与 Anthropic Messages API 及 gRPC，支持 200 多种模型架构和 NVIDIA/AMD/Intel GPU、TPU、昇腾、Apple Silicon 等硬件。",
   "tag": "高吞吐 LLM 推理引擎",
   "img": "assets/img/2026-12-24/vllm-project__vllm.jpg",
   "imgW": 1024,
   "imgH": 294
  },
  {
   "owner": "n8n-io",
   "name": "n8n",
   "lang": "TypeScript",
   "stars": 215200,
   "today": 139,
   "desc": "Fair-code workflow automation platform with native AI capabilities. Combine visual building with custom code, self-host or cloud, 400+ integrations.",
   "intro": "新进第 9，+139，是新进 18 条里唯一破百、也是第二条（除 RuView）三位数。README：n8n 是 fair-code 的工作流自动化平台，把可视画布与自定义代码结合，可自托管也可用云版；主打 AI 原生：用你自己的数据、模型和工具搭建并运营多步 AI agent，可接 OpenAI、Anthropic、Google 或开源模型并随时切换，提供人工审批、审计日志与权限控制，1,500+ 集成、9,000+ 工作流模板；可通过 JavaScript、Python 和 npm 包扩展。一句 curl -fsSL https://get.n8n.io | sh 或 docker run 就能起在 5678 端口，采用 Sustainable Use License。",
   "tag": "AI 工作流自动化平台",
   "img": "assets/img/2026-12-24/n8n-io__n8n.jpg",
   "imgW": 1024,
   "imgH": 256
  },
  {
   "owner": "electron",
   "name": "electron",
   "lang": "C++",
   "stars": 124548,
   "today": 17,
   "desc": "Build cross-platform desktop apps with JavaScript, HTML, and CSS",
   "intro": "新进第 10，+17。README：Electron 让你用 JavaScript、HTML 和 CSS 编写跨平台桌面应用，底层基于 Node.js 与 Chromium，Visual Studio Code 和大量桌面应用都构建在它之上。npm install electron --save-dev 即可作为开发依赖安装，每个版本提供 macOS（Ventura+）、Windows（10+）与 Linux 的 x64/arm64 二进制，平台支持尽量与 Chromium 对齐；推荐用 Electron Fiddle 做小实验、看 API 示例、试不同版本，文档提供多语言翻译。",
   "tag": "跨平台桌面框架"
  },
  {
   "owner": "eslint",
   "name": "eslint",
   "lang": "JavaScript",
   "stars": 27787,
   "today": 4,
   "desc": "Find and fix problems in your JavaScript code.",
   "intro": "新进第 11，+4。README：ESLint 是识别并报告 ECMAScript/JavaScript 代码模式的工具，用 Espree 解析、基于 AST 匹配，完全可插拔——每条规则都是一个插件，运行时还能再加。要求 Node.js ^20.19、^22.13 或 >=24，用 TypeScript 类型定义需要 TS 5.3+；npm init @eslint/config@latest 初始化配置，npx eslint yourfile.js 即可检查，官网有配置指南与规则列表。",
   "tag": "JavaScript 代码检查",
   "img": "assets/img/2026-12-24/eslint__eslint.jpg",
   "imgW": 460,
   "imgH": 460
  },
  {
   "owner": "ruvnet",
   "name": "RuView",
   "lang": "Rust",
   "stars": 110138,
   "today": 649,
   "desc": "π RuView turns commodity WiFi signals into real-time spatial intelligence, vital sign monitoring, and presence detection — all without a single pixel of video.",
   "intro": "新进第 12，+649，是新进 18 条里增量最高、也是唯一不属于老牌基础设施的新面孔，单条占了全部新进增量（1,236）的 52.5%。README：RuView 把普通 WiFi 信号变成实时空间智能——不靠摄像头和可穿戴设备，隔着墙、在全黑环境下也能检测人、测呼吸和心率、追踪移动、监控房间，作者说「只靠物理」。Rust 实现，原生接入 Home Assistant（一个 --mqtt 参数）、Apple Home、Google Home、Alexa 与 Matter Bridge，每个节点 21 个实体（11 个原始信号 + 10 个推断状态：有人睡着、可能痛苦、会议进行中、浴室占用、跌倒风险升高、跨房间移动等）外加 3 个 HA Blueprint。",
   "tag": "WiFi 信号做空间感知",
   "img": "assets/img/2026-12-24/ruvnet__RuView.jpg",
   "imgW": 640,
   "imgH": 427
  },
  {
   "owner": "gohugoio",
   "name": "hugo",
   "lang": "Go",
   "stars": 90927,
   "today": 14,
   "desc": "The world’s fastest framework for building websites.",
   "intro": "新进第 13，+14。README：Hugo 是用 Go 写的静态站点生成器，为速度与灵活而生，凭借高级模板系统和快速资源管线，几秒内就能渲染完整站点；模块化架构、多语言支持和强大的分类系统，使它常用于企业、政府、非营利、教育、新闻与活动站点，以及文档站、图片作品集、落地页和个人博客，也常被用来做简历。官方文档、安装方式与主题站 themes.gohugo.io 都从 README 链接出去。",
   "tag": "Go 静态站点生成器"
  },
  {
   "owner": "nextlevelbuilder",
   "name": "ui-ux-pro-max-skill",
   "lang": "Python",
   "stars": 168739,
   "today": 1249,
   "desc": "An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.",
   "intro": "留榜第 14（昨第 15），+432 → +1,249，几乎翻三倍，反超 NOCA 成为今天增量第一——却只排第 14。README：这是一个为跨平台、跨框架 UI/UX 提供设计智能的 AI skill，v2.0 的旗舰功能是 Design System Generator：一个 AI 推理引擎，分析项目需求后在几秒内生成完整、量身定制的设计系统；徽章显示 194 条 reasoning rules、80 种可搜索 UI 风格，文档支持 13 种语言，提供 npm 安装的 CLI，作者同时推广新的 3D 场景技能 3dviz。",
   "tag": "AI 设计系统技能包",
   "img": "assets/img/2026-12-24/nextlevelbuilder__ui-ux-pro-max-skill.jpg",
   "imgW": 1024,
   "imgH": 577
  },
  {
   "owner": "mongodb",
   "name": "mongo",
   "lang": "C++",
   "stars": 28801,
   "today": 7,
   "desc": "The MongoDB Database",
   "intro": "新进第 15，+7。README 很克制：mongod 是数据库服务器、mongos 是分片路由；安装方式给到官网下载、Homebrew 与 docker pull mongodb/mongodb-community-server，另有 mongosh 与 Compass 的安装说明；支持多种语言驱动。BSD 式许可的源码之外，2018 年 10 月 16 日之后发布的版本统一改为 SSPL v1。",
   "tag": "MongoDB 数据库"
  },
  {
   "owner": "keycloak",
   "name": "keycloak",
   "lang": "Java",
   "stars": 38636,
   "today": 23,
   "desc": "Open Source Identity and Access Management For Modern Applications and Services",
   "intro": "新进第 16，+23。README：Keycloak 是面向现代应用与服务的开源身份与访问管理——加认证、保护服务都很省事，不用自己存用户、做登录；提供用户联邦、强认证、用户管理与细粒度授权。下载发行包后 bin/kc.[sh|bat] start-dev 即可运行，或用 quay.io/keycloak/keycloak 镜像；文档在官网，安全问题按仓库安全策略私下报告。",
   "tag": "开源身份认证管理"
  },
  {
   "owner": "kalil0321",
   "name": "reverse-api-engineer",
   "lang": "Python",
   "stars": 8808,
   "today": 851,
   "desc": "Reverse engineer any website into a typed API client. Works with Claude Code, Codex, Cursor and OpenCode.",
   "intro": "留榜第 17（昨第 4），+324 → +851，翻 2.6 倍。README：把任意网站变成带类型的 API 客户端——你给一个网站和一个目标（比如「抓 Apple 全部职位」），浏览器（你自己开或让 AI agent 开）访问站点，流量录成 HAR，模型读流量并写出能用的客户端，支持 Python、JavaScript、TypeScript、Go、Java、C#、PHP、Ruby、C、PowerShell；不用再开 DevTools 抄 cURL。默认 Agent 模式走 Playwright/Chrome DevTools 的 MCP，手动模式用本地 Playwright，uv tool install reverse-api-engineer 安装。",
   "tag": "网站逆向成 API 客户端",
   "img": "assets/img/2026-12-24/kalil0321__reverse-api-engineer.jpg",
   "imgW": 1024,
   "imgH": 515
  },
  {
   "owner": "NVIDIA",
   "name": "NOCA",
   "lang": "Python",
   "stars": 11329,
   "today": 2957,
   "desc": "NVIDIA Open Computer Agent (NOCA): a computer-use agent and CLI for desktop, browser, and terminal workflows on isolated target machines.",
   "intro": "第 1 → 第 18，但 +2,518 → +2,957 仍是全榜最高，比榜首 mlflow 的 +14 高 211 倍。README：NOCA 是 NVIDIA Open Computer Agent，一套给研究者用的实验工具包，研究 AI agent 如何安全地操作桌面应用、浏览器与终端：在隔离目标机上跑任务、切换规划与执行所用模型、检查工具审批、录制动作与结果。NVIDIA OpenShell 提供 agent 运行的沙箱与文件系统/网络运行时控制。README 给出的基准里，Claude Opus 5.5 在 OSWorld 1.0 得 88.1%、OSWorld 2.1 得 44.4%，并演示了一个终端并行调度 8 台 VM 的任务。",
   "tag": "NVIDIA 电脑操作 Agent"
  },
  {
   "owner": "earendil-works",
   "name": "pi",
   "lang": "TypeScript",
   "stars": 129044,
   "today": 526,
   "desc": "AI agent toolkit: unified LLM API, agent loop, TUI, coding agent CLI",
   "intro": "第 17 → 第 19，+321 → +526。README：Pi 是一个极简、可扩展、能改成自己形状的 agent harness——用扩展、技能、Prompt 模板和主题来定制，打包成 Pi 包通过 npm 或 git 分享；默认跳过 sub-agent 和 plan mode，想要什么自己加或装社区包。可以交互式使用，也可以用 print/JSON 模式自动化、通过 RPC 控制，或用 TypeScript SDK 构建应用，OpenClaw 是它的真实集成案例。要求 Node.js 22.19+，一条 curl 安装脚本或 npm 全局安装即可，README 注明默认会自动关闭新贡献者的 issue 与 PR，维护者每天统一审阅。",
   "tag": "极简 Agent Harness",
   "img": "assets/img/2026-12-24/earendil-works__pi.jpg",
   "imgW": 1024,
   "imgH": 846
  },
  {
   "owner": "appwrite",
   "name": "appwrite",
   "lang": "TypeScript",
   "stars": 59259,
   "today": 34,
   "desc": "The open-source cloud for agents & devs. Including Auth, Databases, Storage, Functions, Messaging, Hosting, Realtime, WAF and more",
   "intro": "新进第 20，+34。README：Appwrite 自称「给 agent 和开发者的开源云」，是一个 MCP 与 agent 优先的平台：把 Auth、Databases、Storage、Functions、Messaging、Realtime、Hosting、WAF 等模块统一在一起，从原型一路撑到生产规模。内置 MCP，Cursor、Claude Code、Codex 等可直接操作线上的 Appwrite 项目，也可以把 SDK 集成进应用；既可托管云也可自托管。Auth 支持邮箱、短信、OAuth、匿名会话与魔法链接，数据库可选用托管的 PostgreSQL/MySQL。",
   "tag": "agent 优先的开源云"
  },
  {
   "owner": "alibaba",
   "name": "open-code-review",
   "lang": "Go",
   "stars": 60464,
   "today": 414,
   "desc": "Secure, fast, efficient, battle-tested at Alibaba's scale. Hybrid architecture code review tool: deterministic pipelines + LLM Agent, precise line-level comments, built-in multi-language ruleset (NPE, thread-safety, XSS, SQL injection), OpenAI & Anthropic compatible.",
   "intro": "第 10 → 第 21，但 +63 → +414，翻 6.6 倍。README：Open Code Review 原本是阿里巴巴内部官方的 AI 代码评审助手，两年里服务数万名开发者、发现数百万个代码缺陷，经大规模验证后孵化开源，配一个模型端点就能用。它读 Git diff，把改动文件交给带工具调用能力的 agent 和大模型，生成行级精确的结构化评审意见——agent 能读完整文件、搜索代码库、查看其他改动文件补充上下文，不止看 diff 表面；ocr scan 还能审整个文件或陌生目录。兼容 OpenAI 与 Anthropic，内置多语言规则集（NPE、线程安全、XSS、SQL 注入），README 带 Claude Code、Codex、Cursor、Kimi Code 等接入徽章。",
   "tag": "阿里开源 AI 代码评审"
  },
  {
   "owner": "mrdoob",
   "name": "three.js",
   "lang": "JavaScript",
   "stars": 122363,
   "today": 150,
   "desc": "JavaScript 3D Library.",
   "intro": "新进第 22，+150，是新进 18 条里增量第二高（仅次于 RuView）。README：three.js 的目标是做易用、轻量、跨浏览器的通用 3D 库，当前构建只含 WebGL 与 WebGPU 渲染器，SVG 和 CSS3D 渲染器作为 addon 提供。README 用二十来行代码演示场景、透视相机、几何立方体、材质、渲染器和循环动画；文档、示例、手册、迁移指南、论坛与 Discord 一应俱全，并提醒完整 clone 仓库历史约 2 GB，可用 --depth=1 减小体积。",
   "tag": "JavaScript 3D 库"
  },
  {
   "owner": "evanw",
   "name": "esbuild",
   "lang": "Go",
   "stars": 40340,
   "today": 4,
   "desc": "An extremely fast bundler for the web",
   "intro": "新进第 23，+4，排在末尾。README 开门见山：现在的 Web 构建工具比它们本该有的速度慢 10 到 100 倍，esbuild 的目标是开启构建工具性能的新纪元，同时做一个易用的现代打包器。主要特性：无需缓存的极速、内置 JavaScript/CSS/TypeScript/JSX、CLI/JS/Go 一套直白 API、同时打包 ESM 与 CommonJS、支持 CSS modules、tree shaking、压缩、source map、本地服务器、watch 模式与插件系统。",
   "tag": "极速 Web 打包器"
  }
 ],
 "note": "周四，两条榜第一次朝着完全相反的方向走。中文榜 22 → 21 条，总量 985 → 1,013（+2.8%）：留榜 15 条 909 → 944，掉出的 7 条只带走 99 星，新进的 6 条全是回流老面孔、合计 69 星；但头部突然抬头——ruanyf/weekly +130 → +135 从第 10 回到榜首，HelloGitHub +304 → +317 从第 20 升到第 4，两条合计 452 星占全榜 44.6%，是今天中文榜仅有的两只破百；hello-algo +45 → +69 反而从第 1 退到第 9。全球榜 21 → 23 条，总量却从 15,562 腰斩到 7,233（-53.5%）：16 条被换下（带走 11,904 星），新进的 18 条只带来 1,236 星，其中 17 条是成名多年的基础设施与框架——mlflow（+14）第 1、pydantic（+34）第 2、kafka（+17）第 3、solid（+1）第 4、svelte（+24）第 5、go（+45）第 6、xgboost（+5）第 7、vllm（+55）第 8、n8n（+139）第 9、electron（+17）第 10，直到 mongodb、keycloak、three.js、esbuild，唯一例外是 WiFi 空间感知项目 RuView（+649）；昨天那批 AI 榜只活下来 5 条，却全部加速——ui-ux-pro-max-skill +432 → +1,249、reverse-api-engineer +324 → +851、NVIDIA/NOCA +2,518 → +2,957、pi +321 → +526、alibaba/open-code-review +63 → +414，5 条合计 3,658 → 5,997（+63.9%）。这一天全球榜位次与增量彻底反着走：第 1 名 mlflow 只有 +14，第 18 名的 NOCA 是它的 211 倍，第 14 名的 ui-ux-pro-max-skill 反超榜首；中文榜的位次与增速倒还基本同步（位次-增速 Spearman 0.57，全球 -0.32）。"
};
