/* GitHub Trending 快照 · 2026-12-15
 * 数据来源：https://github.com/trending?since=daily&spoken_language_code=zh
 *           https://github.com/trending?since=daily
 * 采集时间：2026-12-15 12:07 GMT+8
 * 说明：stars / today 为采集时刻页面展示值（weekly 段的 today 为本周新增星标）；
 *       intro 为基于 README 的导读（全球版为中文编译）；img 为 README 配图转存后的本地 jpg。
 * 由 tools/build-data.js 生成，请勿手工编辑。
 */
window.GH_TRENDING = window.GH_TRENDING || {};
window.GH_TRENDING["2026-12-15"] = {
 "date": "2026-12-15",
 "label": "2026 年 12 月 15 日",
 "weekday": "星期二",
 "collectedAt": "2026-12-15 12:07 GMT+8",
 "sources": {
  "zh": "https://github.com/trending?since=daily&spoken_language_code=zh",
  "global": "https://github.com/trending?since=daily"
 },
 "zh": [
  {
   "owner": "gfriends",
   "name": "gfriends",
   "lang": "—",
   "stars": 3081,
   "today": 29,
   "desc": "媒体服务器演员头像仓库",
   "intro": "从昨天的第 3 升到第 1，增量却只有 +29（昨天 +81），是近期最冷的中文榜首。README 写得很直白：给 Emby、Jellyfin、Plex 这类媒体服务器补演员头像的仓库，以抓取官方高质量大图为主，自动化抓取加部分人工筛选。一般用户不用手动下载，官方维护的 Gfriends Inputer 全平台可用，另有 MDCx、JavScraper、MetaTube、JAVnfoMoviesImporter 等第三方刮削工具接它的数据源。投稿头像走 Content 下优先级最高的 HandStorage 目录，按日文姓名命名 jpg。总星标 3,081。",
   "tag": "媒体库头像库"
  },
  {
   "owner": "fanmingming",
   "name": "live",
   "lang": "JavaScript",
   "stars": 29149,
   "today": 12,
   "desc": "✯ 可直连访问的电视/广播图标库与相关工具项目 ✯ 🔕 永久免费 直连访问 完整开源 不断完善的台标 支持IPv4/IPv6双栈访问 🔕",
   "intro": "新进第 2，+12，但家底有 29,149 星。一个可直连访问的电视、广播图标库加配套工具：台标按 live.fanmingming.cn/tv/{name}.png 与 /radio/{name}.png 调用，另给空白 m3u 模板让人填上自己的直播源再挂到 GitHub Pages 订阅。工具面很杂：EPG 接口、Bing 每日图、m3u8 在线下载、TXT 与 M3U 互转、M3U8 Web Player。主域名由 GitHub Pages 构建、CloudFlare 兜底，镜像站跑在 CloudFlare Pages；项目不存任何流媒体内容。",
   "tag": "直播源图标库"
  },
  {
   "owner": "langbot-app",
   "name": "LangBot",
   "lang": "Python",
   "stars": 24820,
   "today": 356,
   "desc": "AI agents that work in your chats - 让 AI 在对话里干活 / Workflow、Agent、Knowledge、Plugins / Bots for Discord / Slack / LINE / Telegram / WeChat(企业微信, 企微智能机器人, 公众号) / 飞书 / 钉钉 / QQ / WhatsApp / Matrix e.g. Integrated with ChatGPT(GPT), DeepSeek, Dify, n8n, Langflow, Coze, Claude, Gemini, GLM, Ollama, SiliconFlow, Kimi, openclaw / hermes agent, Multica",
   "intro": "连续两天坐镇第 1 之后跌到第 3，增量从 +798 砍半到 +356，是今天中文榜降温的主要来源。README 保持英文主稿，场景分四块：给 Discord、Telegram、QQ 群当社区管理员，按社区文档回答问题；接 Slack、飞书、钉钉、企微帮团队搜内部资料、摘要讨论；用定时或平台事件触发工作流，接 n8n 或拖可视化画布；把产品手册、FAQ、报价塞进知识库做客服机器人。Dify 里搭好的 agent 也能直接接到频道里，模型和平台都不绑死。",
   "tag": "机器人平台",
   "img": "assets/img/2026-12-15/langbot-app__LangBot.jpg",
   "imgW": 548,
   "imgH": 548
  },
  {
   "owner": "lss233",
   "name": "kirara-ai",
   "lang": "Python",
   "stars": 19384,
   "today": 5,
   "desc": "🤖 可 DIY 的 多模态 AI 聊天机器人 | 🚀 快速接入 微信、 QQ、Telegram、等聊天平台 | 🦈支持DeepSeek、Grok、Claude、Ollama、Gemini、OpenAI | 工作流系统、网页搜索、AI画图、人设调教、虚拟女仆、语音对话 |",
   "intro": "新进第 4，+5，19,384 星。README 给它的定位是「可 DIY 的多模态 AI 聊天机器人」：平台侧覆盖 QQ、Telegram、企业微信、微信公众号、OneBot，Discord 与飞书在重构中；模型侧列了 OpenAI、DeepSeek、Claude、Gemini、Qwen、豆包、Kimi、Mistral 等；能力清单有图片发送、关键词触发、人格设定、条件触发、管理员指令、绘图（SD、Flux、Midjourney）、语音回复、多轮对话、自定义工作流、插件机制和 Web 管理后台。还内置了 Frpc 内网穿透，并开放 /v1/chat HTTP 接口给别的平台接入。",
   "tag": "多模态聊天机器人",
   "img": "assets/img/2026-12-15/lss233__kirara-ai.jpg",
   "imgW": 1024,
   "imgH": 422
  },
  {
   "owner": "MaaAssistantArknights",
   "name": "MaaAssistantArknights",
   "lang": "C++",
   "stars": 25112,
   "today": 20,
   "desc": "《明日方舟》小助手，全日常一键长草！| A one-click tool for the daily tasks of Arknights, supporting all clients.",
   "intro": "从第 10 升到第 5，增量 +20（昨 +23）。MAA 基于图像识别一键接管《明日方舟》日常：理智作战与掉落上传企鹅物流、智能基建换班并支持自定义排班、自动公招、识别干员与养成材料、一键访问好友收信用、肉鸽自动刷源石锭，还能载入作业 JSON 自动抄作业。国服之外国际服、日服、韩服、繁中服的大部分功能已支持；提供 CLI 供 Linux、macOS、Windows 脚本调用，并有 C、Python、Java、Rust、Go、TypeScript 等多语言接口，新框架已拆到 MaaFramework。",
   "tag": "方舟小助手",
   "img": "assets/img/2026-12-15/MaaAssistantArknights__MaaAssistantArknights.jpg",
   "imgW": 512,
   "imgH": 512
  },
  {
   "owner": "Anduin2017",
   "name": "HowToCook",
   "lang": "—",
   "stars": 104807,
   "today": 44,
   "desc": "Programmer's guide about how to cook at home.",
   "intro": "从榜尾第 18 回到第 6，+39 → +44。出发点很程序员：网上的菜谱写法千奇百怪、材料来路不明，于是用更精确清晰的描述重整常见菜的做法，靠社区一起维护。仓库分「搭建环境」和「菜谱」两大块：先教厨房准备、洗碗、选择吃什么、高压锅与空气炸锅用法、焯水炒煎蒸煮，再按素菜、荤菜、主食等列出几百道菜。菜谱有可视化站点 howtocook.aiursoft.com，也能用 Docker 一条命令在本地起服务，默认账号 admin。",
   "tag": "程序员做饭指南"
  },
  {
   "owner": "521xueweihan",
   "name": "HelloGitHub",
   "lang": "Python",
   "stars": 195254,
   "today": 285,
   "desc": "分享 GitHub 上有趣、入门级的开源项目。Share interesting, entry-level open source projects on GitHub.",
   "intro": "从第 9 升到第 7，增量 +244 → +285，连涨第三天，是中文榜增量最高的一条。每月 28 号以月刊形式更新，内容分有趣入门级的开源项目、开源书籍、实战项目和企业级项目，最新已出到第 128 期，往期从第 1 期起全部列表可查。口号是「兴趣是最好的老师」，官网和公众号提供更好排版；仓库内以 CC BY-NC-ND 4.0 许可发布，也接受读者推荐或自荐项目。",
   "tag": "开源月刊"
  },
  {
   "owner": "fmz200",
   "name": "wool_scripts",
   "lang": "Vim Snippet",
   "stars": 6173,
   "today": 16,
   "desc": "收集一些Loon、Surge、QuantumultX、ShadowRocket、Egern的配置与去广告规则。",
   "intro": "从第 5 退到第 8，+10 → +16。面向 Loon、Surge、QuantumultX、Shadowrocket、Egern 几款 iOS 代理工具的配置与去广告规则合集，每个配置文件开头都写了用法。README 花了很长篇幅讲常见问题：抖音改 IP 为什么需要住宅 IP、为什么有些热门 App 没人做去广告规则（域名禁止 MITM 就改不了响应体），并列出已知无法完全去广告的 App，如抖音、头条、豆瓣信息流、虎牙、番茄小说和大部分银行类。另附 icons 图标集与 BoxJS 订阅。",
   "tag": "去广告规则",
   "img": "assets/img/2026-12-15/fmz200__wool_scripts.jpg",
   "imgW": 614,
   "imgH": 155
  },
  {
   "owner": "aoaostar",
   "name": "legado",
   "lang": "HTML",
   "stars": 8570,
   "today": 35,
   "desc": "阅读APP书源",
   "intro": "从第 8 退到第 9，+45 → +35。给「阅读」App 用的书源、订阅源、净化规则、排版、主题和在线朗读引擎合集。README 提醒 Git 仓库不支持一键导入，要一键导入得去 legado.aoaostar.com。书源按分组列出条数与同步状态：全量书源 3,907 条、XIU2 精品 22 条、破冰 128 条、关耳女频 86 条、shidahuilang 939 条、酷安@三舞313 1,554 条、酷安@开源阅读软件 2,117 条，最近一次同步在 2026-12-14 晚间。",
   "tag": "阅读书源"
  },
  {
   "owner": "AstrBotDevs",
   "name": "AstrBot",
   "lang": "Python",
   "stars": 48425,
   "today": 48,
   "desc": "AI Agent Assistant & development framework that integrates lots of IM platforms, LLMs, plugins and AI feature, and can be your openclaw alternative. ✨",
   "intro": "新进第 10，+48，是八张新面孔里增量最高的一条，总星 48,425。定位是全合一 Agent 聊天机器人平台，接 QQ、微信、飞书、钉钉、Telegram、Slack 等主流即时通讯软件，给个人、开发者和团队搭聊天机器人、智能客服、自动化助手或企业知识库。README 强调四点：内置 agent harness、3,000+ 插件一键安装、Agent 沙箱把代码和 shell 调用隔离执行并按会话复用资源、自带 Web ChatUI；部署支持脚本一键、Docker、桌面应用和雨云云托管，文档有七种语言。",
   "tag": "Agent 聊天平台"
  },
  {
   "owner": "hiroi-sora",
   "name": "Umi-OCR",
   "lang": "Python",
   "stars": 49456,
   "today": 26,
   "desc": "OCR software, free and offline. 开源、免费的离线OCR软件。支持截屏/批量导入图片，PDF文档识别，排除水印/页眉页脚，扫描/生成二维码。内置多国语言库。",
   "intro": "新进第 11，+26，总星 49,456。免费开源、可批量的离线 OCR 软件，支持 Windows 7 x64 与 Linux x64，发布包解压即用、不联网。功能分五块：截图 OCR（带排版解析，按正确顺序输出文字）、批量 OCR（可设忽略区域排除水印）、PDF 扫描件提取文字或转成双层可搜索 PDF、二维码扫码与生成、公式识别。引擎可在 Rapid-OCR 与 Paddle-OCR 之间切换，也能通过 Scoop 安装；提供命令行和 HTTP 接口供外部程序调用，界面支持多国语言。",
   "tag": "离线 OCR"
  },
  {
   "owner": "Moriafly",
   "name": "SaltPlayerSource",
   "lang": "—",
   "stars": 7834,
   "today": 15,
   "desc": "A multi-platform local music player in continuous development since 2020, serving over one million users. This repository is used for issue tracking and official Android package releases.",
   "intro": "新进第 12，+15，7,834 星。这是 Salt Player（椒盐音乐）的发布、反馈与公告仓库，不是完整源码库。Android 版要求 6.0 以上，支持 arm64-v8a 与 armeabi-v7a，渠道分标准包（GitHub Releases、酷安）和 Google Play 渠道包——后者由 Google 签名发布，与标准包不兼容，更新策略也不同。桌面端已上架 Microsoft Store 与 Steam，iPhone、iPad 走 App Store。README 还解释了版本文件名规则，例如 10.5.0.2-release-2024091902-moriafly-arm64-v8a 各段的含义。",
   "tag": "本地音乐播放器"
  },
  {
   "owner": "iDvel",
   "name": "rime-ice",
   "lang": "Lua",
   "stars": 20698,
   "today": 30,
   "desc": "Rime 配置：雾凇拼音 | 长期维护的简体词库",
   "intro": "新进第 13，+30，20,698 星。一份开箱即用的 Rime 简体中文输入配置：包含全拼与自然码、小鹤、搜狗、微软、智能 ABC、紫光、拼音加加、9 键等双拼方案，外加长期维护的百万中英词库——8105 常用字表、41448 字的 Unihan 大字表（默认不启用）、base/ext/tencent 三档词库、约 2 万词的英文词库和手搓 Emoji。适配小狼毫、鼠须管、Fcitx5、iBus，安装只有三步：清空用户目录、复制文件、重新部署；F4 随时切方案或开关功能。",
   "tag": "雾凇拼音",
   "img": "assets/img/2026-12-15/iDvel__rime-ice.jpg",
   "imgW": 1024,
   "imgH": 313
  },
  {
   "owner": "gaotianliuyun",
   "name": "gao",
   "lang": "JavaScript",
   "stars": 8396,
   "today": 11,
   "desc": "FongMi影视和tvbox配置文件，如果喜欢，请Fork自用。使用前请仔细阅读仓库说明，一旦使用将被视为你已了解。",
   "intro": "从第 7 掉到第 14，增量 +2 → +11。收集 FongMi 影视、TVBox 和猫影视可用的配置文件：0707、0821、0825、0826、0827、js、XYQ、cat 等 JSON 分别对应不同 jar 来源与点播、直播、解析组合，README 注明每个文件的出处，并推荐了 FongMi TV、TVBoxOS、Box、CatVodOpen 几个客户端。开头是一大段免责声明，强调仅供测试与学习研究、不得商用、须在 24 小时内删除；仓库本身只做索引，不托管内容。",
   "tag": "影视配置"
  },
  {
   "owner": "ruanyf",
   "name": "weekly",
   "lang": "—",
   "stars": 110050,
   "today": 110,
   "desc": "科技爱好者周刊，每周五发布",
   "intro": "从第 6 掉到第 15，但增量 +109 → +110，几乎没变，发刊后第三天仍然守住三位数。阮一峰《科技爱好者周刊》，每周五发布，记录一周值得分享的科技内容，也接受文章、软件、资源投稿（走 issue）；讨论区置顶的《谁在招人》是免费的程序员招聘帖。README 就是一份完整目录：最新第 423 期《密码学发生了什么事》，往前第 422 期《Anthropic 员工怎么看待 AI》，2026 年从第 380 期起逐期可查，2025 年及更早也整理在册。",
   "tag": "科技周刊"
  },
  {
   "owner": "xifangczy",
   "name": "cat-catch",
   "lang": "JavaScript",
   "stars": 23646,
   "today": 30,
   "desc": "猫抓 浏览器资源嗅探扩展 / cat-catch Browser Resource Sniffing Extension",
   "intro": "新进第 16，+30，23,646 星。猫抓（cat-catch）是一款浏览器资源嗅探扩展，把当前页面加载的音视频等资源筛出来列成表。Chrome、Edge、Firefox 与 Edge Android 都有安装入口，也能开发者模式加载源码或拖 crx 安装；1.0.17 起要求 Chromium 93 以上，完整体验建议 104 以上。依赖 hls.js、mux.js、mpd-parser、StreamSaver.js 等库，数据全在本地处理、不含跟踪器。许可证 1.0 为 MIT、2.0 改为 GPLv3，并设有让站长申请加入「避免抓取列表」的 Opt-Out 流程。",
   "tag": "资源嗅探扩展",
   "img": "assets/img/2026-12-15/xifangczy__cat-catch.jpg",
   "imgW": 600,
   "imgH": 600
  },
  {
   "owner": "jynew",
   "name": "jynew",
   "lang": "C#",
   "stars": 9019,
   "today": 2,
   "desc": "JinYongLegend-like RPG Game Framework with full Modding support and 10+ hours playable samples of game.",
   "intro": "新进第 17，+2，9,019 星。《群侠传，启动！》是一个用 C# 写成的开源武侠 RPG 游戏框架，致敬经典《金庸群侠传》，官方已宣布正式完结。仓库附带可玩的样例工程《渡城残魂传》——扮演灵魂附身小乞丐的莫桥山庄掌门解开自己死因，也开放 MOD 制作并支持上传创意工坊。README 明确所有素材仅限本项目及 MOD 使用，未经许可不得用于其他场景；另提供了开发者手册、包体下载、授权列表与致谢名单，iOS 国区因版号原因不提供下载。",
   "tag": "武侠 RPG 框架",
   "img": "assets/img/2026-12-15/jynew__jynew.jpg",
   "imgW": 550,
   "imgH": 180
  },
  {
   "owner": "xiaojieonly",
   "name": "Ehviewer_CN_SXJ",
   "lang": "C",
   "stars": 30470,
   "today": 65,
   "desc": "ehviewer，用爱发电，快乐前行",
   "intro": "从第 2 跌到第 18，+83 → +65，但仍是中文榜增量第二。E-Hentai 的 Android 端浏览器，读正式版号 2.0.2.11，2026-12-09 的紧急更新修了一批稳定性问题：新版雪碧图预览裁切错位、预览图请求补齐 Headers 避免图床拒绝、下载失败先重试原地址超时再换源并识别被劫持链接、默认下载超时改为 10 秒、DNS 查询加超时、内存不足时不再直接崩溃，Android Gradle 插件升到 9.5.3。安装包分百度云、夸克、蓝奏、GitHub 与种子下载，README 强调只在 GitHub 更新。",
   "tag": "EhViewer 客户端",
   "img": "assets/img/2026-12-15/xiaojieonly__Ehviewer_CN_SXJ.jpg",
   "imgW": 512,
   "imgH": 512
  }
 ],
 "global": [
  {
   "owner": "heygen-com",
   "name": "hyperframes",
   "lang": "TypeScript",
   "stars": 104741,
   "today": 1514,
   "desc": "Open-source AI video editor: edit your own footage, or create and remake any video with Claude Code, Codex or the free Studio app. Write HTML, render MP4. By HeyGen.",
   "intro": "新进即登顶全球第 1，+1,514，总星 104,741。HeyGen 开源的 AI 视频编辑器：描述一段视频、带上自己的素材、或者重制喜欢的片段，产出的不是黑盒成片，而是能逐帧改的真实工程——要更大的标题、更快的剪辑或新字幕，只改那一处。底层是一个 Apache 2.0 的开源框架，把 HTML、CSS、JavaScript、媒体文件和可寻址动画确定性地渲染成 MP4，不需要 React。四种用法：浏览器里的 HyperFrames Studio、桌面 App、给 Claude Code / Codex / Cursor 用的 skills 或 hyperframes CLI，以及作为托管工作流的渲染内核。",
   "tag": "AI 视频编辑器",
   "img": "assets/img/2026-12-15/heygen-com__hyperframes.jpg",
   "imgW": 800,
   "imgH": 450
  },
  {
   "owner": "mksglu",
   "name": "context-mode",
   "lang": "JavaScript",
   "stars": 40472,
   "today": 1527,
   "desc": "Free, local plugin that keeps tool output out of your coding agent's context window. Sandbox and SQLite FTS5 search, 99% fewer bytes in context. Works with Claude Code, Codex, Pi, OMP, OpenCode, Gemini CLI, Copilot CLI and 4 more agents. Zero telemetry.",
   "intro": "从全球第 1 退到第 2，增量却从 +1,059 涨到 +1,527（+44%），比榜首 hyperframes 还多 13 颗。README 首屏数据又刷新了：40K stars、120 万 npm 下载（2026-12-15 读取）。原理不变——给 11 个编码 agent 用的免费本地插件，把文件读取、命令执行、网页抓取这些重输出放进本地沙箱跑，完整结果留在本机 SQLite 索引（~/.context-mode 下每个项目一个库），只把 agent 点名要的那段交回上下文。插件永久免费、数据不出本机；跨会话记忆与检索则是另一个独立收费的 Gateway 托管服务。",
   "tag": "上下文插件",
   "img": "assets/img/2026-12-15/mksglu__context-mode.jpg",
   "imgW": 1024,
   "imgH": 512
  },
  {
   "owner": "abhinavxd",
   "name": "libredesk",
   "lang": "Go",
   "stars": 5067,
   "today": 768,
   "desc": "Open-source, self-hosted customer support desk in a single binary. A lightweight alternative to Intercom, Zendesk, Chatwoot.",
   "intro": "从昨天的第 11 一举冲到第 3，增量 +134 → +768，5.7 倍，是留榜五条里涨幅最大的一条；昨天它还是全榜星数最少（4,317）的仓库。单二进制、自托管的客服系统：一个共享收件箱收拢邮件、网页实时聊天和 WhatsApp（走 Meta Cloud API）三路会话，用团队、标签、自定义状态和稍后处理分拣，带可搜索的多语言帮助中心。AI 能拿知识库答在线提问、答不了转人工，也给坐席起草回复、摘要会话；另有规则自动化、宏、按坐席容量自动分配、SLA 预警、CSAT 评分，以及细粒度权限和 Google / Microsoft 单点登录。",
   "tag": "自托管客服台"
  },
  {
   "owner": "horizon-rust",
   "name": "horizon",
   "lang": "Rust",
   "stars": 13093,
   "today": 85,
   "desc": "Minecraft 26.3 rewritten in Rust.",
   "intro": "新进第 4，+85，13,093 星。用 Rust 从零重写的 Minecraft 26.3，能直接打开原版存档、连原版与 Horizon 服务器、走局域网或用邀请码分享世界，也能自己开服。原版内容覆盖生存、创造、硬核与全部维度，地形、生物、村民、红石保持一致；额外给了 1,024 区块视距、HDR、手柄支持、动态光源、自带模组系统（缩放、小地图）和光影包，另有主打低内存、秒启动的专用服务器。前提是自备一份 Minecraft Java 版 26.3，且只能从 playhorizon.dev 或本仓库 Releases 下载；性能对比对象是打了 Sodium、Lithium 等优化模组的 Java 版。",
   "tag": "Rust 版 MC",
   "img": "assets/img/2026-12-15/horizon-rust__horizon.jpg",
   "imgW": 764,
   "imgH": 176
  },
  {
   "owner": "openai",
   "name": "skills",
   "lang": "Python",
   "stars": 29947,
   "today": 95,
   "desc": "Skills Catalog for Codex",
   "intro": "新进第 5，+95，29,947 星。README 顶部挂着醒目的弃用提示：新示例请转到 OpenAI Plugins 仓库，给 Codex 加自己的技能则看 Build plugins 指南。仓库本身是 Codex 的技能目录——Agent Skills 指的是装满指令、脚本和资源的文件夹，agent 能自己发现并调用，写一次到处用。.system 目录下的技能会随最新版 Codex 自动安装，curated 与 experimental 技能则在 Codex 里用 $skill-installer 按名称、文件夹名或 GitHub 目录地址安装，装完重启生效。每个技能的许可证写在自己的 LICENSE.txt 里。",
   "tag": "Codex 技能目录"
  },
  {
   "owner": "Alishahryar1",
   "name": "free-claude-code",
   "lang": "Python",
   "stars": 80128,
   "today": 496,
   "desc": "Use Claude Code, Codex, Antigravity, VSCode, Pi, and OpenCode (and 6 other harnesses) for free (1.3B+ free tokens) from your terminal, app, IDE, or phone, and now from the browser with native browser sessions (multi-harness + multi-model) like OpenClaw (voice supported + ToS friendly)",
   "intro": "新进第 6，+496，80,128 星。README 先声明与 Anthropic 无关、未被其背书。它做的事是把 12 种编码 harness——Claude Code、Codex、Pi、OpenCode、Cline、Hermes、DeepSeek Harness、Grok Build、Muse Code、Aider、Antigravity CLI、VS Code Chat——路由到 61 家 provider 的模型上，免费、付费、订阅、本地都行，同时保留原生流式输出、工具调用和交错思考；Claude Code 里的 Fable、Opus、Sonnet、Haiku 可以分别指到不同模型。对外有 Anthropic Messages、OpenAI Chat Completions、OpenAI Responses、Gemini 四种 API 入口，号称每月 1.3B+ 免费 token、用 RTK 与 Headroom 省下最高 90% 用量，还带自动重试等抗故障机制，终端、桌面端、IDE、Discord/Telegram 手机端都能用。",
   "tag": "模型路由层",
   "img": "assets/img/2026-12-15/Alishahryar1__free-claude-code.jpg",
   "imgW": 1024,
   "imgH": 544
  },
  {
   "owner": "AlexsJones",
   "name": "llmfit",
   "lang": "Rust",
   "stars": 40836,
   "today": 547,
   "desc": "Hundreds of models & providers. One command to find what runs on your hardware.",
   "intro": "从第 6 到第 7，增量 +202 → +547，2.7 倍，是留榜里连续第二天加速的一条。工具本身很收敛：扫一遍 CPU、内存、显卡与显存、加速器配置，告诉你这台机器能舒服跑哪些开源大模型、选哪种量化。README 这版主推两块新功能：集群模式，对着 Kubernetes 集群、Ray 面板或手写 cluster.toml 去排 vLLM 能服务的模型变体，按当下空闲的卡算副本与多模型混布，并估算并发会话数，TUI 里按 K 就行；还有基准回传，本机实测 tok/s 直接从 TUI 提 PR 回项目，合并后同硬件的用户不用自己测就能看到带 ✓ 的实测数据。",
   "tag": "硬件适配"
  },
  {
   "owner": "KeygraphHQ",
   "name": "shannon",
   "lang": "TypeScript",
   "stars": 54161,
   "today": 673,
   "desc": "Shannon is an AI pentester for web applications and APIs. It analyzes your source code, identifies attack vectors, and executes real exploits to prove vulnerabilities before they reach production.",
   "intro": "名次从第 5 掉到第 8，增量却从 +83 暴涨到 +673，8.1 倍，是留榜五条里倍数最高的一条——榜单位次和热度再次对不上。Shannon 是面向 Web 应用与 API 的自主 AI 渗透测试员：读源码、找攻击路径、然后在真实环境里执行利用来证明漏洞，口号是「没有利用，就没有报告」。本仓库是完整的开源 agent，在本地命令行跑，启动器会引导完成配置和第一次渗透。README 这版新增了直接扫 git worktree、给慢模型端点调扫描限速、开扫前检查 OpenAI cyber access，另有 GitHub Actions 集成、BYOK、SARIF 输出，以及给别的 agent 读的 llms.txt 与 llms-full.txt。",
   "tag": "AI 渗透测试",
   "img": "assets/img/2026-12-15/KeygraphHQ__shannon.jpg",
   "imgW": 1024,
   "imgH": 468
  },
  {
   "owner": "NousResearch",
   "name": "hermes-agent",
   "lang": "Python",
   "stars": 272396,
   "today": 671,
   "desc": "The agent that grows with you",
   "intro": "从第 7 到第 9，增量 +576 → +671。Nous Research 的自改进 agent，卖点是内置学习闭环：复杂任务后自动造技能、使用中继续改技能、定期提醒自己把知识落盘、用 FTS5 加 LLM 摘要检索自己过去的会话、跨会话维护一个越来越细的用户模型（Honcho 辩证式建模），兼容 agentskills.io 开放标准。$5 的 VPS 能跑，也能上 GPU 集群，空闲时几乎不花钱，人在 Telegram 里说话、活干在云 VM 上。终端是完整 TUI，支持多行编辑、斜杠命令补全、流式工具输出；Telegram、Discord、Slack、WhatsApp、Signal 和 CLI 共用一个网关进程；内置 cron 定时任务，模型用 hermes model 一条命令随换。",
   "tag": "自改进 Agent"
  },
  {
   "owner": "qbittorrent",
   "name": "qBittorrent",
   "lang": "C++",
   "stars": 42656,
   "today": 45,
   "desc": "qBittorrent BitTorrent client",
   "intro": "新进第 10，+45，总星 42,656。用 C++ 和 Qt 写的 BitTorrent 客户端，底层是 libtorrent（libtorrent-rasterbar），目标是做其他 BT 客户端的好替代品：快、稳、原生支持 Unicode、功能齐全。README 很短，重点提了 peer 国家解析用的是 DB-IP 的 IP to Country Lite 数据库（CC BY 4.0 许可），以及自 v3.3.4 起所有源码包和二进制都有 PGP 签名，当前密钥为 4096R/5B7CC9A2；安装与许可证分别看仓库里的 INSTALL 和 COPYING。",
   "tag": "BT 客户端"
  },
  {
   "owner": "openai",
   "name": "openai-cookbook",
   "lang": "Jupyter Notebook",
   "stars": 78196,
   "today": 61,
   "desc": "Examples and guides for using the OpenAI API",
   "intro": "新进第 11，+61，78,196 星。OpenAI 官方维护的示例代码与指南仓库，覆盖用 OpenAI API 完成各类常见任务，统一入口在 cookbook.openai.com。运行示例需要 OpenAI 账号和 API key，设好环境变量 OPENAI_API_KEY，或者在仓库根目录放一个 .env 文件，多数 IDE 会自动读取。示例以 Python notebook 为主，但思路可以迁移到任何语言；MIT 许可，另附一批社区推荐的周边工具、指南和课程链接。",
   "tag": "API 示例集"
  },
  {
   "owner": "Genymobile",
   "name": "scrcpy",
   "lang": "C",
   "stars": 157920,
   "today": 174,
   "desc": "Display and control your Android device",
   "intro": "新进第 12，+174，是七张新面孔里除 hyperframes、free-claude-code 之外增量最高的一条，总星 157,920。当前版 v5.1，通过 USB 或 TCP/IP 把安卓设备的画面和声音镜像到电脑，并用键鼠直接控制，不需要 root，设备上也不留任何安装物，Linux、Windows、macOS 都能跑。指标写得具体：30~120 帧、1080p 以上、35~70 毫秒延迟、约 1 秒出首帧。功能包括 Android 11+ 音频转发、录制、虚拟显示、熄屏镜像、双向复制粘贴、Android 12+ 摄像头镜像、Linux 下 V4L2 摄像头、HID 物理键鼠模拟、手柄与 OTG 模式。README 顶部警告本仓库是唯一官方来源。",
   "tag": "安卓投屏控制",
   "img": "assets/img/2026-12-15/Genymobile__scrcpy.jpg",
   "imgW": 427,
   "imgH": 600
  }
 ],
 "note": "两条榜今天各走各的，但都指向同一件事：总量在降温，留榜的在回暖。中文榜 18 条不变，总量从 1,580 掉到 1,139（-27.9%），可这 441 星的缺口几乎全是 LangBot 一条——它从 +798 砍到 +356，从第 1 滑到第 3；把 LangBot 摘掉，其余部分昨天 782、今天 783，一天下来几乎原地不动。18 条里换掉 8 条，新面孔清一色是早已成名的老仓库回流：fanmingming/live（直播图标与 m3u 工具）、lss233/kirara-ai、AstrBot、Umi-OCR、Salt Player、雾凇拼音、猫抓、群侠传，八条合计只贡献 168 星，最高的不过是 AstrBot 的 +48。结构上倒有个巧合：LangBot、kirara-ai、AstrBot 三个聊天机器人平台同时挤进前 12，加上 HelloGitHub 的 +285 和 HowToCook 的 +44，中文榜今天几乎全是「装在自己机器上用」的东西。榜首 gfriends 只靠 +29 登顶，是近期最冷的第 1。全球榜反过来：11 条变 12 条，总量 4,959 涨到 6,656（+34.2%），真正出力的是昨天就在榜上的 5 条——合计从 2,054 翻倍到 4,186（+103.8%）。libredesk 从第 11 冲到第 3，+134 变 +768（5.7 倍），昨天还是全榜最小的仓库；shannon +83 变 +673（8.1 倍）名次却从第 5 掉到第 8；llmfit +202 变 +547；context-mode 从第 1 退到第 2，但 +1,059 涨到 +1,527，第 2 的增量反超第 1 的 hyperframes（+1,514）13 颗。新面孔七条补进 2,470 星：HeyGen 把视频工具开源成 hyperframes 拿走第 1，free-claude-code +496，其余五条——scrcpy、openai/skills、horizon、openai-cookbook、qBittorrent——都是老牌项目回榜，和昨天清一色 agent 护栏的榜单正好换了口味。另：全球榜原始 13 条中仍有 1 条为成人内容聚合客户端，本站不收录，故全球卡片 12 条，条数可对账。"
};
