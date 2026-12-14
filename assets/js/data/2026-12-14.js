/* GitHub Trending 快照 · 2026-12-14
 * 数据来源：https://github.com/trending?since=daily&spoken_language_code=zh
 *           https://github.com/trending?since=daily
 * 采集时间：2026-12-14 12:08 GMT+8
 * 说明：stars / today 为采集时刻页面展示值（weekly 段的 today 为本周新增星标）；
 *       intro 为基于 README 的导读（全球版为中文编译）；img 为 README 配图转存后的本地 jpg。
 * 由 tools/build-data.js 生成，请勿手工编辑。
 */
window.GH_TRENDING = window.GH_TRENDING || {};
window.GH_TRENDING["2026-12-14"] = {
 "date": "2026-12-14",
 "label": "2026 年 12 月 14 日",
 "weekday": "星期一",
 "collectedAt": "2026-12-14 12:08 GMT+8",
 "sources": {
  "zh": "https://github.com/trending?since=daily&spoken_language_code=zh",
  "global": "https://github.com/trending?since=daily"
 },
 "zh": [
  {
   "owner": "langbot-app",
   "name": "LangBot",
   "lang": "Python",
   "stars": 24504,
   "today": 798,
   "desc": "AI agents that work in your chats - 让 AI 在对话里干活 / Workflow、Agent、Knowledge、Plugins / Bots for Discord / Slack / LINE / Telegram / WeChat(企业微信, 企微智能机器人, 公众号) / 飞书 / 钉钉 / QQ / WhatsApp / Matrix e.g. Integrated with ChatGPT(GPT), DeepSeek, Dify, n8n, Langflow, Coze, Claude, Gemini, GLM, Ollama, SiliconFlow, Kimi, openclaw / hermes agent, Multica",
   "intro": "连续第二天坐中文榜第 1，但增量从 +927 降到 +798，全球榜则整条掉出。README 这版换成了英文主稿，开篇就把上手压缩成三步：挑一个聊天软件、选一个模型、发一条测试消息。落点是 Slack、Discord、Telegram、微信、QQ、飞书、钉钉这些群，机器人靠你的社区文档回答问题、帮团队搜内部资料、摘要讨论；在 Dify、n8n、Coze 里搭好的 agent 也能直接接进群。总星标 24,504。",
   "tag": "机器人平台",
   "img": "assets/img/2026-12-14/langbot-app__LangBot.jpg",
   "imgW": 548,
   "imgH": 548
  },
  {
   "owner": "xiaojieonly",
   "name": "Ehviewer_CN_SXJ",
   "lang": "C",
   "stars": 30417,
   "today": 83,
   "desc": "ehviewer，用爱发电，快乐前行",
   "intro": "从昨天第 8 升到第 2，是今天中文榜第二高增速（+83）。E-Hentai 的 Android 客户端，12 月 9 日刚发 2.0.2.11 紧急更新，修的全是取图链路上的硬问题：雪碧图预览裁切错位、图片请求缺 Headers 被图床拒、下载失败先重试原地址再换源、识别被劫持的图片链接、取图地址失败时从多页查看器补 pToken，下载超时改成 10 秒、DNS 查询也加了超时。README 第一行专门挂了声明：本 APP 有且仅在 GitHub 更新，所有自诩官网的均属虚假信息。",
   "tag": "图站客户端",
   "img": "assets/img/2026-12-14/xiaojieonly__Ehviewer_CN_SXJ.jpg",
   "imgW": 512,
   "imgH": 512
  },
  {
   "owner": "gfriends",
   "name": "gfriends",
   "lang": "—",
   "stars": 3056,
   "today": 81,
   "desc": "媒体服务器演员头像仓库",
   "intro": "新进第 3，也是全榜第三高增速。给 Emby、Jellyfin、Plex 这类媒体服务器供演员头像的资源库，目标是先凑数量、再谈质量，并给出成套导入方案。快速开始列了四条路：官方维护的 Gfriends Inputer（全平台、兼容仓库所有特性）、改自 MDC 的图形化刮削工具 MDCx、Emby/Jellyfin 的 JavScraper 插件、插件前后端分离的 MetaTube。README 里还特意注明一句：本仓库与韩国女团 GFRIEND 无关。",
   "tag": "头像仓库"
  },
  {
   "owner": "ScottSloan",
   "name": "Bili23-Downloader",
   "lang": "Python",
   "stars": 9940,
   "today": 35,
   "desc": "开源、免费、跨平台的 B 站视频下载工具，支持多线程加速、音视频分离、弹幕元数据获取、自定义命名与分类等功能。Open Source, Free, Cross-Platform Bilibili Video Downloader.",
   "intro": "从昨天第 14 升到第 4。跨平台 B 站下载器，界面走 Fluent Design、浅深色可切、Win7 也支持，会记住窗口位置和大小。能拿 8K、4K、HDR、杜比视界，音质到 Hi-Res 无损和杜比全景声，编码可选 AVC/HEVC/AV1，选不到时会醒目提示实际会用哪个。弹幕出 xml/ass/json，字幕出 srt/lrc/txt/ass/json，能把 ass 弹幕嵌进 mkv；顺手生成 Kodi、Jellyfin、Emby 认的 NFO，命名模板可视化编辑。",
   "tag": "B 站下载器",
   "img": "assets/img/2026-12-14/ScottSloan__Bili23-Downloader.jpg",
   "imgW": 1024,
   "imgH": 512
  },
  {
   "owner": "fmz200",
   "name": "wool_scripts",
   "lang": "Vim Snippet",
   "stars": 6133,
   "today": 10,
   "desc": "收集一些Loon、Surge、QuantumultX、ShadowRocket、Egern的配置与去广告规则。",
   "intro": "新进第 5，增量 +10。Loon、Surge、QuantumultX、Shadowrocket、Egern 的配置与去广告规则合集，README 里有两段不太常见的内容。一是明确请人不要在中国大陆的任何平台传播（链接、评论、发帖都算）；二是解释了为什么有些很热门的 App 没人做去广告规则——广告和非广告内容混在同一次响应里返回，要去干净就得 MITM 解析响应体，而部分域名禁止 MITM。已知去不干净的名单里点了抖音、今日头条、滴答清单。",
   "tag": "去广告规则",
   "img": "assets/img/2026-12-14/fmz200__wool_scripts.jpg",
   "imgW": 614,
   "imgH": 155
  },
  {
   "owner": "ruanyf",
   "name": "weekly",
   "lang": "—",
   "stars": 109958,
   "today": 109,
   "desc": "科技爱好者周刊，每周五发布",
   "intro": "第 6 位，比昨天降一位，但增量从 +88 涨到 +109，是连续第三期上行。周五发刊，今天周一，正好是发刊后第三天。最新第 423 期《密码学发生了什么事》，往前第 422 期《Anthropic 员工怎么看待 AI》、421 期《AI 的疯狂造富》。讨论区那个免费的《谁在招人》招聘帖还在跑，在 issue 14058。总星标 109,958。",
   "tag": "科技周刊"
  },
  {
   "owner": "gaotianliuyun",
   "name": "gao",
   "lang": "JavaScript",
   "stars": 8383,
   "today": 2,
   "desc": "FongMi影视和tvbox配置文件，如果喜欢，请Fork自用。使用前请仔细阅读仓库说明，一旦使用将被视为你已了解。",
   "intro": "新进第 7，增量只有 +2，属于榜尾被带上来的。FongMi 影视、TVBox、猫影视的配置文件集合，按日期命名：0707 是多线接口、0821 在饭太硬基础上加了点播源和直播线路、0826 全用饭太硬的 jar、0827 来自 fongmi、js 取自道长 drpy、XYQ 来自香雅情。README 大半篇幅是免责声明：仅用于测试和学习研究、禁止商用、请勿在境内使用、24 小时内删除。",
   "tag": "影视配置"
  },
  {
   "owner": "aoaostar",
   "name": "legado",
   "lang": "HTML",
   "stars": 8542,
   "today": 45,
   "desc": "阅读APP书源",
   "intro": "从昨天第 17 升到第 8，增量 +45。给「阅读」APP 用的书源、订阅源、净化规则、排版配置、主题和在线朗读引擎合集。因为 Git 仓库不支持一键导入，正文全部导到 legado.aoaostar.com，每条源都给直链和 legado:// 一键导入协议。全量书源 3,907 条，最近一次同步是 12 月 12 日 21 点，另有 XIU2 精品源 22 条、破冰源 128 条这类精选分组。",
   "tag": "阅读书源"
  },
  {
   "owner": "521xueweihan",
   "name": "HelloGitHub",
   "lang": "Python",
   "stars": 194998,
   "today": 244,
   "desc": "分享 GitHub 上有趣、入门级的开源项目。Share interesting, entry-level open source projects on GitHub.",
   "intro": "新进第 9，+244 是中文榜第二高增速。每月 28 号以月刊形式更新，已经出到第 128 期，内容分有趣入门项目、开源书籍、实战项目、企业级项目几类。它的榜单轨迹值得记：12 月 12 日带 +223 掉出中文榜，13 日整条缺席，今天带着 +244 回到第 9。总星标 194,998，是今天中文榜星数最多的仓库。",
   "tag": "开源月刊"
  },
  {
   "owner": "MaaAssistantArknights",
   "name": "MaaAssistantArknights",
   "lang": "C++",
   "stars": 25105,
   "today": 23,
   "desc": "《明日方舟》小助手，全日常一键长草！| A one-click tool for the daily tasks of Arknights, supporting all clients.",
   "intro": "从昨天第 22（末位）升到第 10。明日方舟小助手，靠图像识别一键做完日常：理智作战并把掉落上传企鹅物流和一图流、智能基建换班（自动算干员效率、支持跨设施组合、也能自定义排班）、自动公招、肉鸽自动刷源石锭、选 JSON 作业文件自动抄作业。养成材料识别结果能导出到企鹅物流刷图规划。对外还给了 C、Python、Java、Rust、Go 多种接口，方便自己接。",
   "tag": "游戏助手",
   "img": "assets/img/2026-12-14/MaaAssistantArknights__MaaAssistantArknights.jpg",
   "imgW": 512,
   "imgH": 512
  },
  {
   "owner": "rebase-network",
   "name": "who-is-hiring",
   "lang": "HTML",
   "stars": 1944,
   "today": 0,
   "desc": "这个仓库是由 Rebase 社区创建的，为区块链行业以及其他各行各业的企业和团队提供招聘信息披露机会，所有招聘信息都将在 Rebase 社区的所有媒体上进行发表。这都是免费的！",
   "intro": "新进第 11，增量 0。Rebase 社区维护的招聘信息板，区块链行业为主也收其他行业，发 issue 描述职位就会自动上榜，同时发到社区所有媒体，不收费。README 给求职者的提示只有两条：写清薪酬范围、写清职责。其余是免责声明——信息由招聘方自行发布，社区只负责排版和编辑，对真实性不负责。",
   "tag": "招聘信息板"
  },
  {
   "owner": "sngyai",
   "name": "Sequoia-X",
   "lang": "Python",
   "stars": 9280,
   "today": 11,
   "desc": "A股自动选股系统 — 多种技术形态自动扫描，收盘后自动运行并推送飞书",
   "intro": "新进第 12。V2 版本从零重构，设计原则是 OOP 架构、向量化计算、增量数据更新，每天收盘后自动选股并推飞书群。行情默认走 TickFlow 的免费日 K（不需要 API Key），备用 BaoStock、AkShare、Tushare Pro 可自行排序，历史和增量行情落本地 SQLite。内置七个策略：海龟突破（20 日新高 + 成交额过亿 + 阳线防诱多）、均线放量、高而窄旗形、涨停洗盘回踩确认、上升趋势跌停反包、欧奈尔 RPS 突破、定增公告监控。",
   "tag": "A 股选股"
  },
  {
   "owner": "qd-today",
   "name": "templates",
   "lang": "—",
   "stars": 1646,
   "today": 0,
   "desc": "基于开源新版 QD 框架站发布的公共har模板库，仅供示例",
   "intro": "新进第 13，增量 0。QD 框架的公共 HAR 模板库，作用是教人怎么写自动签到模板，模板全部开源、仅供学习参考。发布方式已经改了：不再建议 push 或 PR，改成发 issue（选 HAR 模板发布）、GitHub Actions 自动开 PR、审核后合并，改模板也直接在原 issue 里编辑。README 写明使用公共模板产生的任何问题需自行承担。",
   "tag": "签到模板"
  },
  {
   "owner": "maotoumao",
   "name": "MusicFree",
   "lang": "TypeScript",
   "stars": 29758,
   "today": 81,
   "desc": "插件化、定制化、无广告的免费音乐播放器",
   "intro": "新进第 14，增量 +81。插件化播放器，本体不带任何平台的音源，搜索、播放、歌单导入全靠插件，本地音乐可直接播；支持 Android 与 HarmonyOS，手机竖横屏、平板、折叠屏、车机宽屏各有专门布局，桌面版也已发布。README 用两个警告框说清两件事：应用市场里叫 MusicFree 的是套名广告软件；示例插件仓库过滤掉了所有 VIP、试听、付费歌曲，以后也不会提供破解插件。",
   "tag": "音乐播放器"
  },
  {
   "owner": "RayWangQvQ",
   "name": "BiliBiliToolPro",
   "lang": "C#",
   "stars": 9262,
   "today": 5,
   "desc": "B 站（bilibili）自动任务工具，支持docker、青龙、k8s等多种部署方式。全面拥抱AI。敏感肌也能用。",
   "intro": "新进第 15，增量 +5。多账号 B 站日常自动化，跑的是平台 API：扫码登录与 Cookie 更新、每日经验、直播间与漫画活动、大会员福利、B 币券充电、批量取关，每项任务可单独配置。Web 面板管账号、配置、定时和执行日志，也能用 Console 配自选调度器跑，支持 Docker、青龙、k8s 多种部署。README 明确写了仅供学习测试，别在 issue 里贴 Cookie。",
   "tag": "B 站任务",
   "img": "assets/img/2026-12-14/RayWangQvQ__BiliBiliToolPro.jpg",
   "imgW": 1024,
   "imgH": 576
  },
  {
   "owner": "firerpa",
   "name": "lamda",
   "lang": "Python",
   "stars": 8819,
   "today": 8,
   "desc": "Android Full-Stack Device Control Platform: WebRTC/H.264 remote desktop, UI/OCR/image-matching automation, one-click MITM, built-in Frida, proxy/VPN/frp/P2P networking, MCP/Agent, 160+ APIs, designed for multi-device clusters and engineered deployments.",
   "intro": "从昨天第 21 升到第 16。服务端直接跑在手机上，不加额外运行时依赖，有无 root 都能用，支持多代 Android。PC 端一个 Python 客户端就把 UI 自动化、浏览器远程桌面（MJPEG 与 H.264，帧率最高 60fps，分辨率码率可调）、抓包、Frida Hook、代理与 P2P 组网、MCP 全串起来，公开 160 多个 API。README 自己点明定位：替代 Appium、mitmproxy、frida-server、adb、uiautomator2 的拼装方案。",
   "tag": "安卓控制台",
   "img": "assets/img/2026-12-14/firerpa__lamda.jpg",
   "imgW": 1024,
   "imgH": 562
  },
  {
   "owner": "gdy666",
   "name": "lucky",
   "lang": "Go",
   "stars": 8464,
   "today": 6,
   "desc": "软硬路由公网神器,ipv6/ipv4 端口转发,反向代理,DDNS,WOL,ipv4 stun内网穿透,cron,acme,rclone,ftp,webdav,filebrowser",
   "intro": "新进第 17，增量 +6。起点很小——把公网 IPv6 的流量转发到内网 IPv4 设备，现在长成一个家用网络工具箱：DDNS、Web 反向代理、重定向、静态站、TCP/UDP 端口转发、SSL 证书签发续期、STUN/Cloudflared/FRP 打洞、WebDAV、WOL，跑在路由器、NAS 或普通服务器上都行。README 顶上有一条容易漏掉的声明：仓库源码只覆盖到 1.4.10，之后的版本不打算开源，别把新版本当开源软件描述。",
   "tag": "网络工具"
  },
  {
   "owner": "Anduin2017",
   "name": "HowToCook",
   "lang": "—",
   "stars": 104768,
   "today": 39,
   "desc": "Programmer's guide about how to cook at home.",
   "intro": "从昨天第 2 掉到第 18，但增量反而从 +30 涨到 +39。给程序员写的菜谱，出发点是网上菜谱写法千奇百怪、中间莫名冒出新材料，对习惯形式语言的人不友好。除了菜还有搭建环境那一层：如何洗碗、如何选择现在吃什么、去腥、焯水、炒与煎、凉拌、用刀，连高压锅和空气炸锅都单独成篇。有可视化站点，也能 docker 一键起本地服务（默认账号 admin，起步后 30 分钟内自动索引）。",
   "tag": "做饭指南"
  }
 ],
 "global": [
  {
   "owner": "mksglu",
   "name": "context-mode",
   "lang": "JavaScript",
   "stars": 39314,
   "today": 1059,
   "desc": "Free, local plugin that keeps tool output out of your coding agent's context window. Sandbox and SQLite FTS5 search, 99% fewer bytes in context. Works with Claude Code, Codex, Pi, OMP, OpenCode, Gemini CLI, Copilot CLI and 4 more agents. Zero telemetry.",
   "intro": "连续第二天全球第 1，但增量第三天减速：+1,274 降到 +1,059。README 首屏的数字自己更新了——39K stars、110 万 npm 下载。原理没变：工具调用在本地沙箱里跑，完整输出留在本机 SQLite 索引里，只把 agent 要的那一段交回去，号称省掉 99% 的字节。免费插件和收费的 Gateway 托管服务已经明确切开，后者把同一套思路从工具输出扩到整段会话。",
   "tag": "上下文插件",
   "img": "assets/img/2026-12-14/mksglu__context-mode.jpg",
   "imgW": 1024,
   "imgH": 512
  },
  {
   "owner": "DietrichGebert",
   "name": "ponytail",
   "lang": "JavaScript",
   "stars": 212240,
   "today": 1316,
   "desc": "Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote.",
   "intro": "从昨天第 10 直接跳到第 2，是今天唯一明显加速的头部：+1,109 涨到 +1,316。这版叫 Ponytail 5，从底层重写，README 顶上的成绩单是代码 -53%、时间 -41%、成本 -26%、token -45%，同时 98% 的风险逻辑带测试（不用它是 68%）。基准是 Claude Code 里同一个 agent 开与不开的对比：39 个任务、含一个真实的 FastAPI + React 仓库、Opus 5.5、每个跑 5 次；六个安全任务（SQL 注入、路径穿越、伪造 token、限流、畸形 CSV、缓存）30 次全过。",
   "tag": "Agent 方法论",
   "img": "assets/img/2026-12-14/DietrichGebert__ponytail.jpg",
   "imgW": 895,
   "imgH": 1024
  },
  {
   "owner": "cloudflare",
   "name": "security-audit-skill",
   "lang": "JavaScript",
   "stars": 87163,
   "today": 820,
   "desc": "A coding-agent skill for multi-phase security audits with independently verified, machine-readable findings",
   "intro": "从第 6 升到第 3，但增量几乎腰斩：+1,416 砍到 +820，是今天全球最大跌幅。这是 Cloudflare 那套漏洞挖掘流水线的起点，现在长成六阶段工作流、多个隔离 agent 在沙箱里复现问题，报告里每个缺陷都给攻击路径、影响、修法和第二个独立 agent 的复核结论。README 也把成本摊开：中等规模仓库全量审计 1 到 2.5 小时、17 到 51 美元（medium 档）。",
   "tag": "安全审计"
  },
  {
   "owner": "koala73",
   "name": "worldmonitor",
   "lang": "TypeScript",
   "stars": 94311,
   "today": 604,
   "desc": "Open-source real-time global intelligence dashboard, REST API, and MCP server — live geopolitics, conflicts, shipping chokepoints, markets, and country risk.",
   "intro": "从第 7 升到第 4，增量 607 到 604，几乎没动，是留榜里最稳的一条。实时全球情报看板：新闻聚合、地缘政治与冲突、航运咽喉、市场行情、国家风险，塞进一个态势感知界面。入口很多——网页版（还有科技、金融、大宗、能源等分版）、Tauri 桌面版、npx 直接起的终端看板、CLI、以及 pip 与 npm 的 SDK。总星标 94,311。",
   "tag": "情报看板",
   "img": "assets/img/2026-12-14/koala73__worldmonitor.jpg",
   "imgW": 1024,
   "imgH": 666
  },
  {
   "owner": "KeygraphHQ",
   "name": "shannon",
   "lang": "TypeScript",
   "stars": 53530,
   "today": 83,
   "desc": "Shannon is an AI pentester for web applications and APIs. It analyzes your source code, identifies attack vectors, and executes real exploits to prove vulnerabilities before they reach production.",
   "intro": "新进第 5，增量 +83。跟第 3 那条是同一件事的两端：security-audit 读代码出报告，shannon 动手打——分析源码找攻击路径，然后在真实环境里执行利用，直到漏洞被证明存在，口号是 no exploit, no report。npx @keygraph/shannon 起交互式引导，走完配置就能跑第一次渗透。README 里还给了 llms.txt 和 llms-full.txt，方便别的 agent 直接读它。",
   "tag": "AI 渗透测试",
   "img": "assets/img/2026-12-14/KeygraphHQ__shannon.jpg",
   "imgW": 1024,
   "imgH": 468
  },
  {
   "owner": "AlexsJones",
   "name": "llmfit",
   "lang": "Rust",
   "stars": 40302,
   "today": 202,
   "desc": "Hundreds of models & providers. One command to find what runs on your hardware.",
   "intro": "新进第 6，+202 是今天新面孔里的最高增量。扫一遍 CPU 核数、系统内存、独显核显、显存和统一内存架构（NVIDIA CUDA、Apple Silicon、AMD ROCm、Intel OneAPI），告诉你这台机器舒服跑得动哪些开源模型、哪种量化。这版加了两块：集群模式，指着 K8s 集群或 Ray 面板算最大能服务多大的模型、哪些卡会被张量或流水并行占住、能撑多少并发；以及基准回传，本机实测 tok/s 直接从 TUI 提 PR 回项目。",
   "tag": "硬件适配"
  },
  {
   "owner": "NousResearch",
   "name": "hermes-agent",
   "lang": "Python",
   "stars": 271751,
   "today": 576,
   "desc": "The agent that grows with you",
   "intro": "从第 9 升到第 7，增量 +342 涨到 +576，1.7 倍，是留榜里第二个加速的。它主打自带学习闭环：从任务里造技能、用的时候继续改技能、定期提醒自己把知识存下来、用 FTS5 加 LLM 摘要翻自己过去的会话、跨会话攒一个越来越细的用户模型。5 美元的 VPS 就能跑，也能架在 GPU 集群上，人在 Telegram 里说话、活干在云端 VM 上。模型随换，hermes model 一条命令，不用改代码。",
   "tag": "自改进 Agent"
  },
  {
   "owner": "shiyu-coder",
   "name": "Kronos",
   "lang": "Python",
   "stars": 49136,
   "today": 67,
   "desc": "Kronos: A Foundation Model for the Language of Financial Markets",
   "intro": "新进第 8。第一个开源的 K 线基座模型，训练数据来自 45 个以上交易所。两段式设计：专用 tokenizer 先把连续多维的 OHLCV 量化成分层离散 token，再用大的自回归 Transformer 在这些 token 上预训练，所以同一个模型能干多种量化任务。论文已被 AAAI 2026 接收，8 月放出了微调脚本，在线 demo 展示的是 BTC/USDT 未来 24 小时的预测。",
   "tag": "金融基座模型",
   "img": "assets/img/2026-12-14/shiyu-coder__Kronos.jpg",
   "imgW": 856,
   "imgH": 1024
  },
  {
   "owner": "MervinPraison",
   "name": "PraisonAI",
   "lang": "Python",
   "stars": 10354,
   "today": 31,
   "desc": "Private AI agents for highly regulated teams, and for anyone who wants AI on their own computer. Open-source Python agent framework that runs fully offline.",
   "intro": "新进第 9，增量 +31。跑在自己电脑上、可以完全离线的 agent 框架，200 万次下载、一年 600 多个 release、80 多位贡献者。拆成六个可单独装的包：praisonaiagents 管团队、工作流、记忆、工具；bot 把 agent 挂到 Telegram、Discord、Slack、WhatsApp 上 24 小时值守；code 在终端里改代码；mcp 接 Cursor 和 Claude Desktop；train 在自有 GPU 上微调；dashboard 一把装齐。面向银行、保险、医院的 Private AI 还在早期访问。",
   "tag": "本地 Agent 框架",
   "img": "assets/img/2026-12-14/MervinPraison__PraisonAI.jpg",
   "imgW": 578,
   "imgH": 191
  },
  {
   "owner": "antoniaci",
   "name": "blackbird",
   "lang": "Python",
   "stars": 10971,
   "today": 67,
   "desc": "An OSINT tool to search for accounts by username and email in social networks.",
   "intro": "新进第 10，增量 +67。按用户名或邮箱在 600 多个平台上查账号的 OSINT 工具，数据源是 WhatsMyName 这类社区项目，主打低误报率。附带的 AI 分析免费、有每日额度，只把命中的站点名发出去、不传敏感数据，返回一份行为与技术画像。结果能导 PDF 和 CSV，一条 CLI 走完查询、过滤、分析、导出。",
   "tag": "OSINT 工具",
   "img": "assets/img/2026-12-14/antoniaci__blackbird.jpg",
   "imgW": 988,
   "imgH": 1024
  },
  {
   "owner": "abhinavxd",
   "name": "libredesk",
   "lang": "Go",
   "stars": 4317,
   "today": 134,
   "desc": "Open-source, self-hosted customer support desk in a single binary. A lightweight alternative to Intercom, Zendesk, Chatwoot.",
   "intro": "新进第 11，+134，星数只有 4,317，是今天全球榜最小的仓库，也是唯一一个纯业务工具。单二进制的自托管客服系统，把邮件、网页实时聊天、WhatsApp 三路会话收进一个共享收件箱，用团队、标签、自定义状态和稍后处理来分拣。带多语言知识库、拿知识库回答问题的 AI 助手（答不了转人工）、坐席 copilot、SLA 与 CSAT、宏与按规则自动分配、OIDC 单点登录，还有 API 与 webhook。",
   "tag": "客服台"
  }
 ],
 "note": "两条榜今天都在换人，但换的方向正好相反。中文榜从 22 条缩到 18 条，总量却从 1,325 涨到 1,580（+19.2%）——原因不是 LangBot，它反而从 +927 降到 +798；把它摘掉，其余部分从 398 涨到 782，接近翻倍。翻倍靠的是十张新面孔，其中四条直接服务于看片听歌：gfriends 给媒体服务器供演员头像、gao 是 TVBox 影视配置、MusicFree 是插件化播放器、BiliBiliToolPro 刷 B 站日常任务。再看整榜，Ehviewer、Bili23、legado、HowToCook 也都在，十八条里有八条属于同一套「自建影音书库」的工具链，再加上 wool_scripts 的 iOS 去广告规则——今天的中文榜不是被 AI 撑起来的，是被一整套家用内容工具撑起来的。全球榜反过来在松油门：昨日 11 条合计 8,044 星，今天收录的 11 条只有 4,959（-38.4%），而昨天就在榜上的 5 条自己从 4,748 掉到 4,375（-7.9%）。最明显的是两个给 agent 上锁的头部——security-audit-skill 从 +1,416 砍到 +820，context-mode 从 +1,274 降到 +1,059，agent 护栏这一波开始见顶。接位置的是六个具体行业的工具：渗透测试（shannon）、硬件适配（llmfit）、金融 K 线（Kronos）、OSINT 查号（blackbird）、本地 agent 框架（PraisonAI）、单二进制客服台（libredesk），增量全在 31 到 202 之间，一条破千的都没有。唯一的例外是 ponytail：从第 10 跳到第 2，+1,109 涨到 +1,316，也是方法论，但换成 Ponytail 5 的实测成绩说话了——代码少 53%、时间少 41%、成本少 26%、token 少 45%，同时 98% 的风险逻辑带测试（不用它是 68%）。另：全球榜原始 12 条中有 1 条为成人内容聚合客户端，本站不予收录，故全球卡片为 11 条，条数可对账。日历上今天是周一，ruanyf/weekly 周五发刊后第三天 +85 涨到 +109，三期连涨；HelloGitHub 12-12 掉出后带着 +244 回到第 9。"
};
