/* GitHub Trending 快照 · 2026-12-16
 * 数据来源：https://github.com/trending?since=daily&spoken_language_code=zh
 *           https://github.com/trending?since=daily
 * 采集时间：2026-12-16 12:06 GMT+8
 * 说明：stars / today 为采集时刻页面展示值（weekly 段的 today 为本周新增星标）；
 *       intro 为基于 README 的导读（全球版为中文编译）；img 为 README 配图转存后的本地 jpg。
 * 由 tools/build-data.js 生成，请勿手工编辑。
 */
window.GH_TRENDING = window.GH_TRENDING || {};
window.GH_TRENDING["2026-12-16"] = {
 "date": "2026-12-16",
 "label": "2026 年 12 月 16 日",
 "weekday": "星期三",
 "collectedAt": "2026-12-16 12:06 GMT+8",
 "sources": {
  "zh": "https://github.com/trending?since=daily&spoken_language_code=zh",
  "global": "https://github.com/trending?since=daily"
 },
 "zh": [
  {
   "owner": "gaotianliuyun",
   "name": "gao",
   "lang": "JavaScript",
   "stars": 8410,
   "today": 16,
   "desc": "FongMi影视和tvbox配置文件，如果喜欢，请Fork自用。使用前请仔细阅读仓库说明，一旦使用将被视为你已了解。",
   "intro": "从昨天第 14 升到第 1，增量却只有 +16，比昨天榜首 gfriends 的 +29 还冷。README 几乎全是免责声明加配置清单：0707.json 走 FongMi 影视多线接口，0821.json 在饭太硬配置上加了点播源与直播线路，0825/0826/0827 分别取自 Panda Groove、饭太硬、FongMi 的 jar 包，js.json 接道长 drpy 资源，XYQ.json 来自香雅情，cat 源暂停更新。后半段附了四款推荐播放器（FongMi/TV、TVBoxOS、takagen99 Box、CatVodOpen）和饭太硬、okjack 等各路配置地址。总星标 8,410。",
   "tag": "TVBox 配置合集"
  },
  {
   "owner": "ruanyf",
   "name": "weekly",
   "lang": "—",
   "stars": 110158,
   "today": 110,
   "desc": "科技爱好者周刊，每周五发布",
   "intro": "位次从第 15 跳到第 2，增量 +110 与昨天完全同值，页面快照大概率还没刷新，不下涨跌判断。README 是刊期目录：最新第 423 期《密码学发生了什么事》，往前 422 期《Anthropic 员工怎么看待 AI》、421 期《AI 的疯狂造富》、420 期《最分心的一年》。周五发布，投稿走 issue；讨论区的《谁在招人》是免费的程序员招聘帖。星标 110,158。",
   "tag": "科技周刊 第 423 期"
  },
  {
   "owner": "lss233",
   "name": "kirara-ai",
   "lang": "Python",
   "stars": 19419,
   "today": 31,
   "desc": "🤖 可 DIY 的 多模态 AI 聊天机器人 | 🚀 快速接入 微信、 QQ、Telegram、等聊天平台 | 🦈支持DeepSeek、Grok、Claude、Ollama、Gemini、OpenAI | 工作流系统、网页搜索、AI画图、人设调教、虚拟女仆、语音对话 |",
   "intro": "增量从 +5 回到 +31（6 倍），位次第 4 → 第 3。README 正文不长，主要是徽章、项目手册入口和社区群（QQ 二群已满、三群在扩）；仓库描述把能力列得很全：支持 DeepSeek、Grok、Claude、Ollama、Gemini、OpenAI，接入微信、QQ、Telegram，带工作流系统、网页搜索、AI 画图、人设调教和语音对话，定位是「可 DIY 的多模态 AI 聊天机器人」。配图是一张横版项目图。总星标 19,419。",
   "tag": "多模态聊天机器人",
   "img": "assets/img/2026-12-16/lss233__kirara-ai.jpg",
   "imgW": 1024,
   "imgH": 422
  },
  {
   "owner": "fmz200",
   "name": "wool_scripts",
   "lang": "Vim Snippet",
   "stars": 6201,
   "today": 52,
   "desc": "收集一些Loon、Surge、QuantumultX、ShadowRocket、Egern的配置与去广告规则。",
   "intro": "增量 +16 → +52（3 倍多），位次第 8 → 第 4，是中文榜今天涨幅最明显的存量项目。收集 Loon、Surge、QuantumultX、ShadowRocket、Egern 的配置与去广告规则，README 强调每个配置文件开头都写了使用说明、使用前先看；常见问题里专门解释抖音 IP 归属地——以前要家宽 IP 才生效，现在「稍微干净的 IP 就可以」，并教用 ipinfo.io 看 ASN 类型。总星标 6,201。",
   "tag": "iOS 去广告规则集",
   "img": "assets/img/2026-12-16/fmz200__wool_scripts.jpg",
   "imgW": 614,
   "imgH": 155
  },
  {
   "owner": "Anduin2017",
   "name": "HowToCook",
   "lang": "—",
   "stars": 104837,
   "today": 43,
   "desc": "Programmer's guide about how to cook at home.",
   "intro": "增量 +43，与昨天 +44 基本持平，位次第 6 → 第 5。缘起写得很有意思：网上菜谱写法千奇百怪，经常中途莫名多出材料，对习惯形式语言的程序员极其不友好，于是用清晰精准的描述重写常见菜做法。菜谱站 howtocook.aiursoft.com 可直接浏览，本地部署用 aiursoft/howtocookviewer 镜像、映射 5000 端口，默认账号 admin / Admin@123456!，启动后 30 分钟内自动索引；贡献方式就是照「示例菜」模板改完提 PR。星标 104,837。",
   "tag": "程序员做饭指南"
  },
  {
   "owner": "521xueweihan",
   "name": "HelloGitHub",
   "lang": "Python",
   "stars": 195487,
   "today": 258,
   "desc": "分享 GitHub 上有趣、入门级的开源项目。Share interesting, entry-level open source projects on GitHub.",
   "intro": "今天中文榜唯一破两百的条目，+258（昨天 +285），位次第 7 → 第 6，连续第二天居中文增量首位。每月 28 号以月刊形式更新，内容分有趣入门级项目、开源书籍、实战项目、企业级项目几类，最新已到第 128 期，官网 hellogithub.com 与公众号可看更好排版。距 12 月 28 日发刊还有 12 天，今天的热度更像发刊后的长尾。总星标 195,487。",
   "tag": "开源月刊 第 128 期"
  },
  {
   "owner": "higress-group",
   "name": "higress",
   "lang": "Go",
   "stars": 9976,
   "today": 6,
   "desc": "🤖 AI Gateway | AI Native API Gateway",
   "intro": "新进第 7，增量 +6。CNCF Sandbox 项目，自我定位从「AI Gateway」升级为「AI Native API Gateway」，官网 higress.ai、文档站 higress.cn。README 顶部导航直接指向 MCP Server QuickStart、Wasm 插件市场、架构文档和 Roadmap，可见重心已经从传统 API 网关转到给大模型应用做流量入口、插件扩展和 MCP 托管。总星标 9,976。",
   "tag": "AI 原生 API 网关",
   "img": "assets/img/2026-12-16/higress-group__higress.jpg",
   "imgW": 960,
   "imgH": 290
  },
  {
   "owner": "hiroi-sora",
   "name": "Umi-OCR",
   "lang": "Python",
   "stars": 49484,
   "today": 32,
   "desc": "OCR software, free and offline. 开源、免费的离线OCR软件。支持截屏/批量导入图片，PDF文档识别，排除水印/页眉页脚，扫描/生成二维码。内置多国语言库。",
   "intro": "增量 +26 → +32，位次第 11 → 第 8。免费开源的批量离线 OCR，支持 Windows 7 x64 与 Linux x64，解压即用、无需联网；自带离线识别引擎和多国语言库，支持截图 OCR、批量导入、PDF 识别、二维码、公式识别，还能按排版解析输出顺序、用「忽略区域」排除水印文字、把扫描件转成双层可搜索 PDF，并提供命令行与 HTTP 接口给外部调用。下载走蓝奏云与 GitHub 双通道。总星标 49,484。",
   "tag": "离线 OCR 工具"
  },
  {
   "owner": "xiaojieonly",
   "name": "Ehviewer_CN_SXJ",
   "lang": "C",
   "stars": 30515,
   "today": 42,
   "desc": "ehviewer，用爱发电，快乐前行",
   "intro": "增量 +65 → +42，位次第 18 → 第 9。E-Hentai 的 Android 浏览器，README 开头就强调「本 APP 有且仅在 GitHub 更新，所有自诩官网的均属虚假信息」。更新日志很勤：12 月 9 日紧急发布 2.0.2.11，修详情页雪碧图预览裁切错位、给预览图请求补 Headers 防图床拒绝、下载失败先重试原地址再换源并识别被劫持链接、下载超时默认改 10 秒、内存不足不再崩溃，Android Gradle 插件升到 9.5.3。星标 30,515。",
   "tag": "E-Hentai 安卓客户端",
   "img": "assets/img/2026-12-16/xiaojieonly__Ehviewer_CN_SXJ.jpg",
   "imgW": 512,
   "imgH": 512
  },
  {
   "owner": "gfriends",
   "name": "gfriends",
   "lang": "—",
   "stars": 3094,
   "today": 21,
   "desc": "媒体服务器演员头像仓库",
   "intro": "昨天榜首，今天退到第 10，增量 +29 → +21。README 顶部的徽章显示库内已有 104,740 张头像、自动更新日期正是今天（2026-12-16）、GfriendBot 状态 Working。Emby/Jellyfin 用户不用手动下载，官方 Gfriends Inputer 全平台可用，另有 MDCx、JavScraper、MetaTube 等第三方刮削工具接它的数据源，Plex 也有单独方案。星标 3,094。",
   "tag": "媒体库头像库"
  },
  {
   "owner": "aoaostar",
   "name": "legado",
   "lang": "HTML",
   "stars": 8612,
   "today": 43,
   "desc": "阅读APP书源",
   "intro": "增量 +35 → +43，位次第 9 → 第 11（榜单扩容后被挤后一位）。「阅读」APP 的书源、订阅源、净化规则、排版与主题合集，AGPL-3.0；Git 仓库不支持一键导入，要跳 legado.aoaostar.com。README 里全量书源显示同步成功 3,907 条、最后同步时间 2026-12-16 01:44，XIU2 精品书源 22 条单独列出。总星标 8,612。",
   "tag": "阅读 APP 书源合集"
  },
  {
   "owner": "jeecgboot",
   "name": "JeecgBoot",
   "lang": "Java",
   "stars": 48799,
   "today": 9,
   "desc": "一款免费开源的 AI 低代码平台，也是 AI 时代构建复杂业务系统的开源基座！权限、多租户、工作流、报表、大屏、AI 知识库等通用能力开箱即用，AI 只需生成业务差异部分。AI Skills 一句话生成完整系统——建表、前后端代码、菜单权限、BPM 流程、表单、报表、大屏全自动。内置 AI 应用平台（聊天、知识库、流程编排、MCP），兼容主流大模型",
   "intro": "新进第 12，增量 +9。当前版本 3.9.6（2026-11-05），Apache-2.0 个人与企业均可免费商用。卖点是把 AI 摆到正中间：AI Skills 号称一句话生成完整系统——建表、前后端代码、菜单权限、BPM 流程、表单、报表、大屏全自动；内置 AI 应用平台（聊天、知识库、流程编排、MCP），兼容主流大模型，权限、多租户、工作流、报表等通用能力开箱即用。README 还在推新品 Prompt2App。星标 48,799。",
   "tag": "AI 低代码平台",
   "img": "assets/img/2026-12-16/jeecgboot__JeecgBoot.jpg",
   "imgW": 1024,
   "imgH": 630
  },
  {
   "owner": "ccfos",
   "name": "nightingale",
   "lang": "Go",
   "stars": 13585,
   "today": 5,
   "desc": "Open-source, self-hosted alerting for metrics, logs, and databases. Includes a built-in AI agent and MCP server.",
   "intro": "新进第 13，增量 +5。夜莺把告警规则、事件处理和通知路由收进一处：直接接你已有的 Prometheus、VictoriaMetrics、Elasticsearch、Loki、ClickHouse，再把告警送到 Slack、PagerDuty、Flashduty 等团队工具。自托管、Apache-2.0，带内置 AI agent 与 MCP server；规则按业务组组织、按团队分权限，UI 和 API 都能管。README 有中、英、日、俄四语版本和架构图。总星标 13,585。",
   "tag": "开源告警平台",
   "img": "assets/img/2026-12-16/ccfos__nightingale.jpg",
   "imgW": 648,
   "imgH": 720
  },
  {
   "owner": "EhTagTranslation",
   "name": "Database",
   "lang": "PowerShell",
   "stars": 1105,
   "today": 2,
   "desc": "EhTagTranslation 项目的翻译数据。",
   "intro": "新进第 14，增量 +2。EhTagTranslation 项目的译文数据库，采用 CC BY-NC-SA 协议，给 E-Hentai 的标签做中文翻译；README 基本是一面徽章墙，按 all、reclass、female、male、mixed、location、language、group 等分类链到 ehtt.vercel.app 的浏览页。作为纯数据仓库能上榜，多半是配套翻译工具近期在更新。总星标 1,105。",
   "tag": "标签翻译数据库"
  },
  {
   "owner": "lxgw",
   "name": "LxgwWenKai",
   "lang": "Python",
   "stars": 27541,
   "today": 13,
   "desc": "An open-source Chinese font derived from Fontworks' Klee One. 一款开源中文字体，基于 FONTWORKS 出品字体 Klee One 衍生。",
   "intro": "新进第 15，增量 +13。基于 FONTWORKS 的 Klee One 衍生的开源中文字体。README 一上来不是介绍字形，而是一大段 CAUTION：淘宝、小红书、闲鱼有人倒卖包括本字体在内的开源字体，卖单款直接违反 OFL 1.1 第 1 条（字体软件及独立组件不得单独出售），多款 OFL 字体打包卖属于「聚合豁免」但钱不会流向作者；主题商店通常只对企业开放；即日起不再提供 Magisk 字体模块，加字通道已关闭，字形问题统一走 Issue #14。总星标 27,541。",
   "tag": "霞鹜文楷字体",
   "img": "assets/img/2026-12-16/lxgw__LxgwWenKai.jpg",
   "imgW": 1024,
   "imgH": 576
  },
  {
   "owner": "gdy666",
   "name": "lucky",
   "lang": "Go",
   "stars": 8470,
   "today": 4,
   "desc": "软硬路由公网神器,ipv6/ipv4 端口转发,反向代理,DDNS,WOL,ipv4 stun内网穿透,cron,acme,rclone,ftp,webdav,filebrowser",
   "intro": "新进第 16，增量 +4。Lucky（Wanji）是给个人和家庭网络用的 Web 管理面板，最初为在路由器上把公网 IPv6 流量转到内网 IPv4 设备而写，也能跑在 NAS 和服务器上；功能表覆盖 DDNS、反向代理、重定向、静态站点、TCP/UDP 端口转发、SSL 证书签发续期，以及 STUN、Cloudflared、FRP 打洞，还有 WebDAV、Samba、FTP 文件服务。README 特别声明：仓库源码只到 1.4.10，后续版本不再开源，不应被称作开源软件。星标 8,470。",
   "tag": "内网穿透与反代工具"
  },
  {
   "owner": "antvis",
   "name": "X6",
   "lang": "TypeScript",
   "stars": 6789,
   "today": 2,
   "desc": "🚀 JavaScript diagramming library that uses SVG and HTML for rendering.",
   "intro": "新进第 17，增量 +2。蚂蚁 AntV 出品的图编辑与可视化引擎，用 SVG + HTML 渲染，主打低成本定制和开箱即用的内置扩展，适合快速搭 DAG 图、ER 图、流程图、拓扑图这类应用。README 提供英文与简体中文两版，顶部是文档、快速上手、图示例、FAQ 与模板入口。总星标 6,789。",
   "tag": "图编辑可视化引擎"
  },
  {
   "owner": "haizlin",
   "name": "fe-interview",
   "lang": "JavaScript",
   "stars": 26237,
   "today": 1,
   "desc": "前端面试每日 3+1，以面试题来驱动学习，提倡每日学习与思考，每天进步一点！每天早上5点纯手工发布面试题（死磕自己，愉悦大家），6000+道前端面试题全面覆盖，HTML/CSS/JavaScript/Vue/React/Nodejs/TypeScript/ECMAScritpt/Webpack/Jquery/小程序/软技能……",
   "intro": "新进第 18，增量只有 +1，是今天中文榜最冷的一条。前端面试「每日 3+1」，每天早上 5 点手工发题，题库号称 6000+ 道：HTML、CSS、JS、软技能各 1200+，专题里 Vue 296+、React 338+、Node 90+、ECMAScript 45+、webpack 13+。有意思的是 README 顶部先挂了一条推荐——作者做的羽毛球比赛系统「点点赛」。总星标 26,237。",
   "tag": "前端面试题库",
   "img": "assets/img/2026-12-16/haizlin__fe-interview.jpg",
   "imgW": 430,
   "imgH": 430
  },
  {
   "owner": "firerpa",
   "name": "lamda",
   "lang": "Python",
   "stars": 8828,
   "today": 3,
   "desc": "Android Full-Stack Device Control Platform: WebRTC/H.264 remote desktop, UI/OCR/image-matching automation, one-click MITM, built-in Frida, proxy/VPN/frp/P2P networking, MCP/Agent, 160+ APIs, designed for multi-device clusters and engineered deployments.",
   "intro": "新进第 19，增量 +3。FIRERPA Android 把安卓设备控制做成一体化平台：服务端直接跑在设备上、无额外运行时依赖，支持多代 Android、有 root 无 root 都能用；PC 端用 Python 客户端统一调 UI 自动化、OCR 与图像匹配、WebRTC/H.264 远程桌面、一键 MITM 抓包、内置 Frida Hook、代理/VPN/frp/P2P 组网、AI agent 和 MCP，号称 160+ API。对标的是把 Appium、mitmproxy、frida-server、adb、uiautomator2 拼起来的那套方案。星标 8,828。",
   "tag": "安卓自动化控制平台",
   "img": "assets/img/2026-12-16/firerpa__lamda.jpg",
   "imgW": 1024,
   "imgH": 562
  },
  {
   "owner": "iDvel",
   "name": "rime-ice",
   "lang": "Lua",
   "stars": 20710,
   "today": 18,
   "desc": "Rime 配置：雾凇拼音 | 长期维护的简体词库",
   "intro": "增量 +30 → +18，位次第 13 → 第 20。开箱即用的简体中文 Rime 配置，全拼与双拼方案齐全，词库长期维护、完全离线，适配小狼毫 Weasel、鼠须管 Squirrel、Fcitx5、iBus 等几乎所有 Rime 应用。安装三步：下载 full.zip（有南大镜像加速）、清空用户目录后解压进去、重新部署；F4 切换方案，也可用 plum 命令行安装。总星标 20,710。",
   "tag": "雾凇拼音 Rime 配置",
   "img": "assets/img/2026-12-16/iDvel__rime-ice.jpg",
   "imgW": 1024,
   "imgH": 313
  },
  {
   "owner": "immersive-translate",
   "name": "immersive-translate",
   "lang": "—",
   "stars": 20017,
   "today": 7,
   "desc": "沉浸式双语网页翻译扩展 , 支持输入框翻译， 鼠标悬停翻译， PDF, Epub, 字幕文件, TXT 文件翻译 - Immersive Dual Web Page Translation Extension",
   "intro": "新进第 21，增量 +7。沉浸式翻译在网页里同时呈现原文与译文，保留阅读上下文：整页、划词、悬停、输入框都能翻，文档支持 PDF（保留原排版）、EPUB、TXT、HTML 与字幕，另有视频/会议字幕、图片与漫画翻译，翻译引擎可按需切换或接自定义 API。README 专门写了隐私口径——请求加密传输，官方服务范围内内容不用于训练 AI 模型。本仓库主要用于发布 Release 版本和收 issue。星标 20,017。",
   "tag": "双语网页翻译扩展"
  }
 ],
 "global": [
  {
   "owner": "BitterSecurity",
   "name": "Decepticon",
   "lang": "Python",
   "stars": 16407,
   "today": 1685,
   "desc": "Autonomous Hacking Agent for Red Team",
   "intro": "新进即登顶全球榜第 1，+1,685，总星标 16,407。定位是自主红队（Autonomous Red Team）Agent，README 开头先自嘲「又一个 AI 黑客？我猜它跑个 nmap 然后写份报告」，随后交代路线图：正把 Decepticon 全部移植到 Rust，同时在写 Windows、Linux、macOS 桌面应用；桌面版比预想慢，所以先把内部在用的 Web 工作区做成可自托管版本放出，另提供开源 CLI demo。",
   "tag": "自主红队渗透 Agent"
  },
  {
   "owner": "heygen-com",
   "name": "hyperframes",
   "lang": "TypeScript",
   "stars": 107059,
   "today": 3193,
   "desc": "Open-source AI video editor: edit your own footage, or create and remake any video with Claude Code, Codex or the free Studio app. Write HTML, render MP4. By HeyGen.",
   "intro": "增量从 +1,514 翻倍到 +3,193，是今天全场最高，但位次第 1 → 第 2（榜首 Decepticon 只有 +1,685）。HeyGen 出品：描述一段视频、上传素材或复刻喜欢的视频，得到可以逐帧修改的工程；底层是 Apache-2.0 的开源框架，把 HTML、CSS、JS、媒体和可定位动画确定性地渲染成 MP4——「写 HTML，渲染视频，为 agent 而生」。可用 CLI、Claude Code / Codex / Cursor 的 skills 或 Studio 桌面端，要求 Node ≥ 22.19。总星标 107,059。",
   "tag": "HeyGen 开源 AI 视频编辑器",
   "img": "assets/img/2026-12-16/heygen-com__hyperframes.jpg",
   "imgW": 800,
   "imgH": 450
  },
  {
   "owner": "NousResearch",
   "name": "hermes-agent",
   "lang": "Python",
   "stars": 273109,
   "today": 672,
   "desc": "The agent that grows with you",
   "intro": "位次第 9 → 第 3，增量 +671 → +672，几乎纹丝不动，排名上升纯粹是榜单换血。Nous Research 出品的「会自我改进」的 agent：内置学习循环，能从经验里造 skills、在使用中改进、跨会话记住你是谁，还能检索自己过去的对话。5 美元的 VPS、GPU 集群或无服务器环境都能跑，不绑在笔记本上——可以在 Telegram 里指挥云上的它干活；模型随意换，Nous Portal、OpenRouter、OpenAI 或自建端点，一条 `hermes model` 切换。星标 273,109。",
   "tag": "自进化 AI Agent"
  },
  {
   "owner": "horizon-rust",
   "name": "horizon",
   "lang": "Rust",
   "stars": 14126,
   "today": 1216,
   "desc": "Minecraft 26.3 rewritten in Rust.",
   "intro": "增量从 +85 暴涨到 +1,216（14 倍），位次守住第 4，是留榜里涨幅最猛的。用 Rust 从零重写 Minecraft 26.3：能直接打开现有存档、连原版和第三方服务器，需要自备 Java 版；官方下载只认 playhorizon.dev 和仓库 Releases。自带模组系统（缩放、小地图）与光影，地形加载到 1,024 区块、支持 HDR、手柄、动态光源，另有低内存、秒启动的专用服务端。基准对比对象是装了 Sodium、Lithium、FerriteCore、ImmediatelyFast 的 Java 版。星标 14,126。",
   "tag": "Rust 重写 Minecraft",
   "img": "assets/img/2026-12-16/horizon-rust__horizon.jpg",
   "imgW": 764,
   "imgH": 176
  },
  {
   "owner": "obra",
   "name": "superpowers",
   "lang": "Shell",
   "stars": 338633,
   "today": 588,
   "desc": "An agentic skills framework & software development methodology that works.",
   "intro": "新进第 5，+588，总星标 338,633。一套给 coding agent 用的完整软件开发方法论，建在可组合的 skills 之上：agent 一看到你在做东西，不会直接开写，而是先退一步问清你到底要做什么，把规格拆成能读完的小块给你确认。安装入口铺得很广——Claude Code、Antigravity、Codex App/CLI、Cursor、Devin CLI、Factory Droid、Gemini CLI、GitHub Copilot CLI、Grok Build CLI、Kimi Code、OpenCode、Pi、Qwen Code、Hermes Agent、Muse 等十余种。",
   "tag": "Agent 技能开发方法论"
  },
  {
   "owner": "mksglu",
   "name": "context-mode",
   "lang": "JavaScript",
   "stars": 41318,
   "today": 968,
   "desc": "Free, local plugin that keeps tool output out of your coding agent's context window. Sandbox and SQLite FTS5 search, 99% fewer bytes in context. Works with Claude Code, Codex, Pi, OMP, OpenCode, Gemini CLI, Copilot CLI and 4 more agents. Zero telemetry.",
   "intro": "留榜唯一下跌的一条，+1,527 → +968，位次第 2 → 第 6，但 968 仍排全榜第四。免费本地插件，给 11 个 coding agent 用，思路是把工具输出挡在上下文窗口之外，用沙箱加 SQLite FTS5 检索，号称上下文里的字节少 99%，零遥测；README 自述 41K star、120 万 npm 下载（读取于 2026-12-16）。许可证 ELv2；另有一个独立的托管服务 Context Mode Gateway，做长会话召回和跨会话记忆。总星标 41,318。",
   "tag": "Agent 上下文减负插件",
   "img": "assets/img/2026-12-16/mksglu__context-mode.jpg",
   "imgW": 1024,
   "imgH": 512
  },
  {
   "owner": "shiyu-coder",
   "name": "Kronos",
   "lang": "Python",
   "stars": 49507,
   "today": 76,
   "desc": "Kronos: A Foundation Model for the Language of Financial Markets",
   "intro": "新进第 7，+76，总星标 49,507。首个开源的金融 K 线（candlestick）基础模型，用 45 个以上全球交易所的数据训练；decoder-only 架构，两阶段：专用 tokenizer 先把连续的多维 OHLC 数据量化，再自回归建模，专门对付金融数据高噪声的特性。2025 年 11 月被 AAAI 2026 接收，论文在 arXiv 2508.02739，已放出微调脚本，Hugging Face 与在线 Demo 都有，README 带中文等八种语言。",
   "tag": "金融 K 线基础模型",
   "img": "assets/img/2026-12-16/shiyu-coder__Kronos.jpg",
   "imgW": 856,
   "imgH": 1024
  },
  {
   "owner": "mattpocock",
   "name": "skills",
   "lang": "Shell",
   "stars": 348484,
   "today": 953,
   "desc": "Skills for Real Engineers. Straight from my .agents directory.",
   "intro": "新进第 8，+953，距千星只差 47，总星标 348,484。Matt Pocock 把自己每天用的 agent skills 公开了，口号是「为真正的工程，不是 vibe coding」：他批评 GSD、BMAD、Spec-Kit 这类方案接管整个流程的同时也拿走了控制权，让流程里的 bug 更难查；这些 skills 刻意做小、好改、可组合，任何模型都能用。30 秒安装，Claude Code 插件市场、Codex marketplace、Copilot 等各有命令，作者的 newsletter 有约 6 万开发者。",
   "tag": "真实工程技能包",
   "img": "assets/img/2026-12-16/mattpocock__skills.jpg",
   "imgW": 738,
   "imgH": 388
  },
  {
   "owner": "danieldaeschle",
   "name": "rusty-teams",
   "lang": "Rust",
   "stars": 1967,
   "today": 621,
   "desc": "A fast, native Microsoft Teams chat client.",
   "intro": "新进第 9，+621，总星标 1,967，是榜上体量最小但增速最猛的项目之一。用 Rust 2024 + GPUI 写的原生 Microsoft Teams 客户端，跑在 Windows、Linux、macOS 上，登录即用、公司租户直接可用；非官方，走的是和 Teams 网页版相同的 Web API。从本地缓存启动再用 Teams 实时 socket 同步，不接触密码，微软会话留在登录浏览器 profile 里，Google Calendar 的 refresh token 存系统钥匙串。",
   "tag": "Rust 原生 Teams 客户端"
  },
  {
   "owner": "openai",
   "name": "plugins",
   "lang": "JavaScript",
   "stars": 9301,
   "today": 106,
   "desc": "OpenAI Plugins",
   "intro": "新进第 10，+106，总星标 9,301。OpenAI 官方的 Codex 插件示例集：每个插件放在 plugins/<name>/ 下，必须有 .codex-plugin/plugin.json 清单，可选带 skills/、.app.json、.mcp.json、agents/、commands/、hooks.json、assets/ 等。默认市场清单在 .agents/plugins/marketplace.json，API key 登录用户另有一份 api_marketplace.json。示例覆盖 figma、notion、build-ios-apps、build-macos-apps、build-web-apps、expo、netlify、remotion、google-slides。",
   "tag": "Codex 插件示例集"
  }
 ],
 "note": "今天两条榜同时大换血，方向却相反。中文榜从 18 条补回 21 条，总量反而从 1,139 掉到 718（-37%）：留榜的 11 条 656 → 666 几乎原地不动，新进来的 10 条合计只有 52 星、平均 5.2 星，且清一色是早已成名的老仓库回流（higress、JeecgBoot、nightingale、EhTagTranslation、霞鹜文楷、lucky、X6、fe-interview、lamda、沉浸式翻译）。掉出的 7 条里 LangBot 一条就占 +356，把它摘掉后昨日同口径 783、今天 718，仍是 -8.3%。榜首 gao 只有 +16，比昨天榜首 gfriends 的 +29 还冷；21 条里 9 条不到 10 星，三位数的只剩 HelloGitHub（+258）和 ruanyf/weekly（+110）。全球榜相反：条数从 12 缩到 10（原始 11 条，剔除 1 条成人内容聚合客户端），总量 6,656 → 10,078（+51.4%），留榜 4 条 3,797 → 6,049（+59.3%），新进 6 条贡献 4,029。hyperframes 从 +1,514 翻倍到 +3,193，是全场最高却只排第 2——第 1 的 Decepticon 是 +1,685，位次和速度继续脱钩；horizon 从 +85 涨到 +1,216，14 倍。留榜唯一下跌的是 context-mode（+1,527 → +968），hermes-agent 几乎没动（+671 → +672）却从第 9 升到第 3，纯粹是榜单换血顶上来的。结构上，全球 10 条里 8 条是 AI/agent：红队渗透（Decepticon）、视频生成（hyperframes）、自进化 agent（hermes-agent）、技能包（superpowers、mattpocock/skills、openai/plugins）、上下文减负（context-mode），再加金融 K 线模型 Kronos；两条非 AI 是 Rust 重写的 Minecraft（horizon）和原生 Teams 客户端（rusty-teams）。中文榜则几乎被影音阅读工具链包场：gao、Ehviewer、gfriends、legado、Umi-OCR、lucky、rime-ice、wool_scripts、HowToCook，全是「装完就能用」的生活类项目。"
};
