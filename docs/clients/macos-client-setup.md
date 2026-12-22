---
title: macOS 客户端安装与配置：Apple Silicon / Intel 选包、Gatekeeper 与终端代理
description: 针对 macOS 用户的代理客户端完整安装与配置指南，覆盖 M 系列芯片与 Intel 架构选包差异、Gatekeeper 隔离提示解决、Clash Verge Rev 与 Stash 等主流工具对比、系统代理与增强模式切换及 Terminal 代理设置。
category: 梯子客户端教程
intent: macOS 平台客户端安装与系统级配置
date: 2026-12-22
updated: 2026-12-22
faq:
  - q: Apple Silicon（M1/M2/M3/M4）和 Intel Mac 下载安装包有什么区别？
    a: Apple Silicon 芯片应选择文件名包含 aarch64 或 arm64 的 .dmg 安装包以获得原生性能与更低功耗；Intel 芯片老款 Mac 应选择 x64 或 x86_64 版本。若标注为 universal，则两者均可通用。
  - q: macOS 打开开源客户端时提示“已损坏，无法打开”怎么办？
    a: 这通常是 macOS Gatekeeper 对未进行苹果开发者公证的应用施加的隔离属性拦截。在确认安装包确实下载自官方 GitHub Releases 后，可在终端执行 xattr -cr /Applications/应用名.app 清除隔离属性再重新打开。
  - q: 为什么 macOS 退出代理软件或切换 Wi-Fi 后，Safari 或 Chrome 突然打不开网页？
    a: 常见原因是系统“网络 → 高级 → 代理”里残留了已退出的本地端口设置。重新打开客户端正常关闭一次，或手动前往系统设置将网页代理（HTTP/HTTPS）与 SOCKS 代理勾选关闭即可恢复。
---

# macOS 客户端安装与配置

在 macOS 上配置代理客户端，整体体验往往比 Windows 清爽不少，但苹果桌面系统拥有一套截然不同的底层机制：**双芯片架构并存（Apple Silicon 与 Intel）**、**严格的 Gatekeeper 应用公证拦截**、**原生 Network Extension VPN 扩展**，以及在公司 Wi-Fi、家庭宽带、扩展坞以太网和手机热点之间频繁切换时的网络接口重置逻辑。如果不了解这些系统特性，哪怕在 Windows 上早已驾轻就熟，换到 Mac 依然容易卡在“已损坏无法打开”、增强模式没反应、终端 `brew`/`git` 不走代理或合盖唤醒断流这些经典问题上。

本文专为 MacBook 与 iMac/Mac mini/Mac Studio 用户撰写，系统梳理官方下载核验、M 系列与 Intel 架构选包对照、主流客户端对比、Gatekeeper 放行步骤、订阅导入与规则分流、系统代理与增强/TUN 模式细节、zsh 终端快捷代理设置、高频报错排查表、日常维护建议以及七条深度常见问题解答。

## 一、确认 Mac 芯片架构与安装包选择对照表

挑选安装包之前，第一件事是确认你的 Mac 属于哪一代处理器架构。点击屏幕左上角的苹果图标 → 选择 **「关于本机」**，只需看清“芯片”或“处理器”那一行文字即可：

| 「关于本机」显示内容 | 硬件架构类型 | 应选择的安装包后缀 | 备注与选包提醒 |
| --- | --- | --- | --- |
| **芯片：Apple M1 / M2 / M3 / M4（含 Pro/Max/Ultra）** | Apple Silicon（ARM64） | `aarch64.dmg` 或 `arm64.dmg` | 近几年新购 Mac 几乎全属此类，务必选原生 ARM 包以获得更低待机功耗与更好兼容性 |
| **处理器：Intel Core i5 / i7 / i9 等** | x86_64（Intel） | `x64.dmg` 或 `amd64.dmg` | 2020 年及以前发布的 Intel 芯片老款 Mac 选用 |
| **同时提供 `universal.dmg` 选项** | 双架构通用包 | `universal.dmg` | 文件体积略大，但无论 Apple Silicon 还是 Intel Mac 都能原生运行 |

虽然 Apple Silicon Mac 能够借助 Rosetta 2 转译运行部分老旧 Intel 软件，但代理客户端属于需要全天候驻留后台、频繁处理系统网络回调的基础工具。**坚持下载原生 `aarch64` / `arm64` 安装包**，在长期续航、内存占用、系统扩展权限以及内核稳定性上都会更加理想。

## 二、macOS 主流客户端横向对比与获取渠道

macOS 生态的代理客户端大致分成两条路线：**一条是从 GitHub Releases 获取的免费开源桌面客户端，另一条是从非大陆区 App Store 获取的苹果生态原生客户端**。

| 客户端 | 推荐获取渠道 | 底层引擎 | 交互与功能特点 | 适合人群 |
| --- | --- | --- | --- | --- |
| **[Clash Verge Rev](/clients/clash-verge-rev-guide)** | GitHub Releases（`aarch64.dmg` / `x64.dmg`） | Mihomo | 开源免费、维护活跃，内置 Merge / Script 扩展与 TUN 服务模式 | 绝大多数 macOS 用户与免费开源党首选 |
| **[Stash](/clients/stash-client-guide)** | 外区 App Store（买断付费） | Clash 兼容引擎 | 原生 Swift 设计、系统集成度高，支持 iCloud 跨端同步配置 | 同时拥有 iPhone、iPad、Mac 的苹果全家桶用户 |
| **[sing-box](/clients/sing-box-basics)** | 外区 App Store 或 GitHub | sing-box | 现代轻量、原生支持 SRS 规则集与 macOS System Extension | 熟悉 JSON 配置、追求低资源占用的进阶用户 |
| **[Karing](/clients/karing-overview)** | GitHub Releases 或外区 App Store | sing-box | 免费、界面风格统一，同时兼容 Clash 与通用订阅格式 | 想在多设备之间保持零成本一致体验的新手 |
| **[Hiddify](/clients/hiddify-guide)** | GitHub Releases | sing-box | 开源跨平台、操作界面非常简洁 | 需求单纯、不爱折腾复杂规则的轻度用户 |

如果这是你第一次在 Mac 上折腾代理工具，可以直接按需求对号入座：

- 想要免费开源、社区资料最全、并且习惯导入 Clash YAML 订阅 → 直接选 **[Clash Verge Rev](/clients/clash-verge-rev-guide)**。
- 平时就常用外区 App Store，愿意为原生 Swift 界面和 iPhone/Mac 同步省心买单 → 优先评估 **[Stash](/clients/stash-client-guide)**。
- 需要兼容通用订阅且不想在不同设备间学习两套界面 → 可以看 **[Karing](/clients/karing-overview)**。

## 三、官方下载来源核验与安全底线

在 macOS 上同样要高度警惕仿冒网站和“破解版 DMG”。有些来路不明的中文软件分享站会提供所谓“Stash 免费永久激活版”“Clash 汉化特别版”，这类被破解重签名的安装包可能植入恶意脚本、窃取浏览器 Cookie、钥匙串密码或直接劫持你的订阅链接。

安全获取请严守两条线：

1. **开源客户端只认官方 GitHub Releases**：下载前核对浏览器地址栏确为 `github.com`，并仔细比对组织与仓库名（如 `clash-verge-rev/clash-verge-rev`）。优先选择标记 `Latest` 的正式版，避开测试版。
2. **商业原生客户端只认官方外区 App Store**：在 App Store 内核对开发者名称、应用评价和更新记录，通过自己注册的外区 Apple ID 购买或下载。绝对不要使用陌生人发布的“共享 Apple ID”登录 macOS 系统 iCloud，避免带来设备锁定与隐私泄露风险。

详细辨别方法可阅读 [验证官方客户端下载来源](/security/verify-official-client-downloads) 与 [如何管理配置与账号安全](/security/manage-configs-and-accounts-safely)。

## 四、首次安装与绕过 Gatekeeper 隔离提示的规范步骤

从 GitHub 下载 `.dmg` 文件后，双击挂载并**把应用图标完整拖入 `Applications`（应用程序）文件夹**。切忌直接在 `.dmg` 弹窗界面里双击运行，否则每次退出或重启都会丢失工作状态，也无法正常注册辅助服务。

由于多数免费开源软件没有向苹果缴纳年度开发者公证费用，首次从「启动台」或「应用程序」打开时，macOS Gatekeeper 极可能触发以下两种安全拦截之一：

### 情况一：提示“无法打开，因为无法验证开发者”
确认安装包确实来自官方 GitHub Releases 后：
1. 先点击弹窗里的「取消」或「好」。
2. 打开左上角苹果菜单 → **「系统设置」** → 左侧点击 **「隐私与安全性」**。
3. 在右侧向下滚动到「安全性」区域，会看到一条类似“已阻止使用 XXX，因为来自身份不明的开发者”的提示。
4. 点击右侧的 **「仍要打开」**，按弹窗输入你的 Mac 开机登录密码（或使用触控 ID），即可正常启动。

### 情况二：提示“XXX 已损坏，无法打开。你应该将它移到废纸篓”
看到“已损坏”三个字千万不要以为文件真的坏了——这只是 macOS 对未公证的外部下载应用打上了 `com.apple.quarantine` 隔离扩展属性。确认来源安全可靠后，打开 **「终端（Terminal）」**，执行对应应用的清除隔离属性命令（以 Clash Verge Rev 为例）：

```bash
xattr -cr /Applications/Clash\ Verge.app
```

注意事项：
- 如果你的应用名是别的（例如 `Karing.app`），把路径里的名字替换成应用程序文件夹里的实际名称即可；
- 如果应用名称中含有空格，必须在空格前加反斜杠 `\` 转义，或者直接把应用程序里的图标拖进终端窗口让它自动补全路径；
- 执行完成后终端不会输出任何成功提示，只需直接重新打开应用即可。

## 五、订阅导入、规则分流与日常权限设置

成功启动客户端后，按下面顺序跑通首次配置：

1. **检查系统时间**：打开「系统设置 → 通用 → 日期与时间」，确认 **「自动设定时间和日期」** 与 **「根据当前位置自动设定时区」** 处于开启状态。时间偏差过大会直接导致 TLS 证书校验失败。
2. **导入订阅并激活**：在 Clash Verge Rev 的「订阅（Profiles）」页粘贴 Clash 专用 YAML 订阅链接点击导入，导入完成后**务必单击选中该卡片使其高亮生效**，并右键编辑设置自动更新周期（例如每 `1440` 分钟自动同步一次）。Stash、Karing 等工具也在对应的配置/订阅栏导入。更细致的订阅操作可见 [如何导入订阅](/subscription/how-to-import-subscription)。
3. **保持在规则模式（Rule）**：日常工作学习保持 Rule 分流，让国内办公服务、网盘、流媒体、金融类站点继续直连，避免不必要的流量浪费与风控。
4. **允许必要的后台登录项**：在 macOS Ventura 及更新系统中，如果你开启了开机自启或安装 Helper 服务，系统可能会弹出“已在后台添加项目”的通知，或者在「系统设置 → 通用 → 登录项与扩展」中显示对应项目，保持允许状态即可确保服务正常工作。
5. **留意网络隐私权限弹窗**：如果是从外区 App Store 下载的 Stash 或 sing-box，首次点击连接时会弹出系统级的 **“XXX 想添加 VPN 配置”** 提示，点击「允许」并验证 Touch ID 或开机密码即可。这类基于苹果官方 Network Extension 框架的实现方式，整体比手动安装 Helper 更加贴合 macOS 的安全沙箱模型。

## 六、系统代理 vs 增强模式（TUN / VPN 扩展）深入对比

在 macOS 上同样存在“系统代理”和“TUN / 增强模式”两种流量接管方式，二者的行为差异直接关系到你的开发工具和桌面应用是否顺畅。

- **系统代理（System Proxy）**：客户端自动修改当前活跃网络服务（例如 Wi-Fi 或 USB 扩展坞以太网）的 HTTP、HTTPS 与 SOCKS 代理设置。Safari、Chrome、Edge、Arc 等主流浏览器以及遵循苹果 `CFNetwork` 接口的常规 App 会自动走代理。它非常省电、无额外权限要求，但 **Terminal 终端里的 Homebrew、Git、curl、pip、Docker 以及部分跨平台桌面客户端默认不读取它**。
- **TUN 模式 / 增强模式（utun 虚拟网卡）**：
  - 在 Clash Verge Rev 等 GitHub 开源桌面工具里，开启 TUN 前需要先在设置页安装并授权 **Service Mode（服务模式）**，随后内核会创建虚拟网卡 `utun` 接管整台 Mac 的 TCP 与 UDP 流量。
  - 在 Stash、sing-box 等原生 App Store 工具里，点击连接本身就是以系统 VPN 扩展的形式在内核层接管流量，不需要额外手动折腾 Helper 服务。

**给 Mac 用户的实用建议**：如果平时主要是浏览器查资料、收发邮件，**系统代理足够省电且干净**；如果你是开发者，经常在终端跑 `brew update`、`npm install`、拉取镜像或需要命令行工具与浏览器行为完全一致，可以选择开启 TUN / 增强模式，或者配合下面介绍的终端快捷函数按需开关代理。

## 七、Mac 终端（zsh）高效快捷代理配置

如果你不想为了偶尔在终端拉一次代码就全天开着 TUN 模式，可以在 macOS 默认的 `zsh` 配置文件中写入两个非常轻巧的切换函数。以后需要终端走代理时敲 `proxy_on`，不需要时敲 `proxy_off`，既不影响系统其他软件，也能避免永久写死环境变量带来的断网麻烦。

打开终端，输入 `open -e ~/.zshrc`（或用你顺手的编辑器打开 `~/.zshrc`），在文件末尾追加以下内容（请务必把端口号 `7897` 替换为你自己客户端设置里显示的实际本地混合端口）：

```bash
proxy_on() {
  export http_proxy="http://127.0.0.1:7897"
  export https_proxy="http://127.0.0.1:7897"
  export all_proxy="socks5://127.0.0.1:7897"
  echo "Mac 终端代理已开启 (127.0.0.1:7897)"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy
  echo "Mac 终端代理已关闭"
}
```

保存文件后，回到终端执行一次 `source ~/.zshrc` 让函数立即生效。以后只需在当前终端窗口执行：
- `proxy_on` → 该窗口内的 `curl`、`git`、`brew`、`pip`、`npm` 都会经由本地混合端口走规则分流；
- `proxy_off` → 立刻恢复直连；
- 或者直接关闭该终端标签页，临时变量也会自动销毁。

需要提醒的是：如果某款终端工具（例如部分旧版命令行程序）使用大写环境变量，也可以顺手把 `HTTP_PROXY`、`HTTPS_PROXY` 一起导出；而当你要访问公司内网或 `localhost` 开发服务时，记得确保 `no_proxy` 包含 `localhost,127.0.0.1`。

## 八、macOS 高频报错排查表

| 报错或异常现象 | 最常见根因 | 排查与解决方法 |
| --- | --- | --- |
| 打开应用提示“已损坏，无法打开” | Gatekeeper 给未公证的 GitHub 开源应用加上了隔离标记 | 确认来源可靠后，在终端执行 `xattr -cr /Applications/应用名.app` 再重开 |
| 客户端退出后 Safari / Chrome 彻底上不了网 | 系统「网络 → 代理」中残留了未清除的本地端口配置 | 打开「系统设置 → 网络 → 当前 Wi-Fi → 详细信息 → 代理」，关闭 HTTP、HTTPS 与 SOCKS 代理并点击好 |
| MacBook 合盖休眠唤醒后短暂连不上或刷不出网页 | 休眠期间 Wi-Fi 接口重建，老的长连接或路由尚未刷新 | 断开重连一次代理开关，或点击重启客户端内核让连接池重建 |
| 在公司、家里、手机热点之间切换网络后断流 | 系统代理只写到了原来的网络接口，或 DNS 缓存仍停留在旧环境 | 关一次系统代理再重开；必要时重启客户端或检查是否切换到了 USB 以太网扩展坞 |
| 菜单栏看不到客户端图标 | 新款刘海屏 MacBook 菜单栏图标过多，右侧图标被刘海区域遮挡 | 精简不必要的菜单栏常驻应用，或使用开源菜单栏收纳工具隐藏低频图标 |
| Clash Verge Rev 开启 TUN 模式报错或无法拉起 | 未安装或未授权 Service Mode，或旧版服务版本冲突 | 进入设置重新安装服务模式并输入开机密码；大版本升级后可先卸载服务再重装 |
| 外接公司远程办公 VPN 后所有网页无法访问 | 企业 VPN 与代理客户端的 `utun` 路由或 DNS 互相抢占 | 使用公司 VPN 期间先关闭代理客户端的 TUN / 增强模式，或明确把内网网段设为直连 |
| 公司内网或本地开发服务被错误送往代理 | 未在“忽略这些主机与域的代理设置”或规则覆写中排除内网域名 | 在系统代理排除列表或客户端 `Merge` 前置规则中加入内网域名与 `192.168.0.0/16` 等直连规则 |

如果遇到复杂的代理冲突或多工具抢占网络扩展问题，建议结合 [macOS 代理冲突修复](/troubleshooting/macos-proxy-conflict-fix) 与 [故障排查专题](/troubleshooting/) 深入核对。

## 九、macOS 进阶场景：Docker、Git、多网络接口与 iCloud 专用代理

很多 Mac 用户在跑通浏览器和基础终端之后，还会遇到几个苹果桌面生态特有的进阶场景，提前了解可以省掉大量排查时间：

### 1. macOS「网络服务」与「网络位置」的独立代理机制
和 Windows 全局共享一套代理设置不同，macOS 把 HTTP、HTTPS 和 SOCKS 代理分别保存在每一个独立的网络接口（例如 `Wi-Fi`、`USB 10/100/1000 LAN` 扩展坞网口、`Thunderbolt Bridge`、`iPhone USB` 热点）名下。如果你在公司插着扩展坞网线时异常退出了客户端，回到家里用 Wi-Fi 可能一切正常，但第二天一插回公司网线就会立刻全网断流。排查时请务必在「系统设置 → 网络」里**逐一检查当前正在使用的那个网络服务**，而不要只盯着 Wi-Fi 看。

### 2. Git 与 Docker Desktop 的单独配合
除了前文提到的 `proxy_on` 快捷函数外，如果你在 Mac 上经常克隆大型海外 Git 仓库，也可以按需临时设置 Git 代理并在用完后清除。对于 Docker Desktop for Mac，它默认运行在一个轻量 Linux 虚拟机中，即使你只开了 macOS 系统代理，有时拉取镜像仍会超时。通常可以在 Docker Desktop 的「Settings → Resources → Proxies」里填写本地混合端口，或者更省心地直接开启 macOS 端代理客户端的 TUN / 增强模式让虚拟网卡统一接管。

### 3. iCloud 专用代理（Private Relay）与 Safari 兼容
部分订阅了 iCloud+ 的用户在 Safari 里会默认启用「iCloud 专用代理」。它的本质也是苹果自家提供的双跳加密中继服务，如果与本地第三方代理客户端的分流规则同时运行，可能导致 Safari 访问某些海外站点变慢、地区识别混乱，或者规则分流完全不按预期生效。如果你已经主力使用代理客户端，建议在「系统设置 → Apple ID → iCloud → 专用代理」中将其关闭，或仅针对当前常用 Wi-Fi 取消“限制 IP 地址跟踪”以避免规则冲突。

## 十、macOS 日常维护与续航优化建议

1. **关注后台常驻与功耗**：如果同时装了多款代理软件，切记只在菜单栏保留一款活跃运行。在电池供电的外出办公场景下，优先使用系统代理模式而非全天开启重度脚本和频繁测速，能够显著减少后台唤醒次数。
2. **定期核对「网络位置」与多接口代理**：经常插拔 Type-C 扩展坞网线的用户，要记得 macOS 的代理设置是**按网络服务（Wi-Fi、以太网、iPhone USB 等）分别保存的**。有时 Wi-Fi 代理正常清理了，但扩展坞以太网里还留着旧端口，换回工位插上网线才发现断网，排查时记得切换到对应的网络服务查看。
3. **升级大版本 macOS 前先记下配置**：苹果每年秋季推出大版本 macOS 更新后，系统权限模型、Network Extension 行为或旧版 Helper 服务偶有兼容波动。提前备份好订阅地址与扩展规则，并在大版本升级后关注客户端官方 Releases 的适配说明，能少踩很多坑。
4. **谨慎对待 AirDrop 与隔空投送**：如果你开启了过于激进的 TUN 严格路由且未排除本地链路地址（如 `169.254.0.0/16` 或局域网网段），偶尔可能会影响局域网内的 AirDrop、通用控制或本地打印机发现。遇到这类现象时，先关闭 TUN 测试即可快速确认原因。
5. **保护本地订阅与隐私截图**：在 macOS 上截图（`Cmd + Shift + 4`）分享配置排查问题时，务必提前遮挡订阅链接、节点域名与公司内部网络地址。

## 十一、深度常见问题解答（FAQ）

### 1. 我刚买了 M4 芯片的新 MacBook，还能安装老教程里推荐的 Intel 版 Clash 吗？
不建议。虽然 Rosetta 2 能够让一部分旧版 Intel 软件勉强跑起来，但代理客户端及其底层内核长期驻留后台并涉及网络驱动与服务模式授权。强行使用 Intel 版不仅更耗电，还更容易在安装服务模式或开启 TUN 时触发架构不兼容报错。只要打开官方 Releases 选择 `aarch64.dmg` 或 `arm64.dmg`，就能获得最佳原生体验。

### 2. macOS 提示“无法打开，因为 Apple 无法检查其是否包含恶意软件”，和“已损坏”是一回事吗？
本质上都是 macOS Gatekeeper 对未通过苹果公证的外部下载应用进行的拦截，只是不同系统版本和校验状态下弹窗文案略有区别。在百分百确认安装包来自官方 GitHub Releases 的前提下，“无法验证开发者”通常可以在「系统设置 → 隐私与安全性」里点“仍要打开”放行；“已损坏”则需要通过终端执行 `xattr -cr` 清除隔离属性后打开。

### 3. 在 Mac 上应该用 Clash Verge Rev 还是直接买 Stash？
两者定位非常互补。如果你习惯免费开源软件、不介意从 GitHub 下载安装并偶尔手动执行一次 `xattr` 命令，**Clash Verge Rev** 功能极强且完全免费；如果你同时主力使用 iPhone 和 iPad，特别看重原生 Swift 颜值、Mac/iOS 通过 iCloud 自动同步配置以及 App Store 一键更新，那么买断制的 **Stash** 会省心很多。

### 4. 为什么我的 Safari 打不开某网页，但同一个时间点 Chrome 却可以正常打开？
首先核对 Chrome 里是否装了自带代理逻辑的扩展（如某些加速插件或 SwitchyOmega），其次检查 Safari 设置中是否启用了「隐私」里的“隐藏 IP 地址”或 iCloud 专用代理（Private Relay），这两种苹果自带的中继特性有时会与本地代理客户端的分流规则发生冲突。排查时可先在无痕窗口测试或临时关闭对应中继项。

### 5. 使用 `proxy_on` 之后，为什么 `brew install` 还是觉得很慢或者不走代理？
Homebrew 在部分版本和配置下会尊重 `http_proxy`、`https_proxy` 和 `all_proxy` 变量，但如果之前在系统里配置过 `HOMEBREW_BOTTLE_DOMAIN` 等镜像源环境变量，它就会优先访问镜像地址而非官方源；同时要确认你导出的端口号与客户端**当前实际运行的混合端口**完全一致（例如可以用 `curl -v https://www.google.com` 快速验证代理端口是否生效）。

### 6. 在 Mac 上开着代理客户端，会影响 Time Machine（时间机器）备份或本地 NAS 访问吗？
如果用的是系统代理模式，绝大多数本地局域网 SMB/AFP 文件共享和 Time Machine 备份根本不会受影响；如果开启了 TUN 模式，则要确认规则里已经把常见私有网段（`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`）以及 `.local` 域名设为 `DIRECT` 直连，以免局域网大文件备份流量误绕代理导致速度暴跌甚至断开。

### 7. 怎么彻底卸载 Mac 上的 Clash Verge Rev 并清理残留服务？
不要直接把图标拖进废纸篓就完事，推荐按顺序执行：第一步，打开客户端先关闭「系统代理」和「TUN 模式」；第二步，在设置页点击卸载「服务模式（Service Mode）」；第三步，完全退出客户端；第四步，把应用程序文件夹里的 `Clash Verge.app` 拖入废纸篓；第五步，如果你希望彻底清空本地历史配置，可在 Finder 按 `Cmd + Shift + G` 检查用户资源库里的相关配置目录并清理。

## 十二、相关延伸阅读

- 主力开源桌面客户端：[Clash Verge Rev 安装与使用指南](/clients/clash-verge-rev-guide)
- 苹果生态原生工具：[Stash 客户端入门教程](/clients/stash-client-guide)
- 手机端搭配指南：[iPhone 客户端使用指南](/clients/iphone-client-guide)
- 排查系统网络与冲突：[macOS 代理冲突修复](/troubleshooting/macos-proxy-conflict-fix) 与 [故障排查专题](/troubleshooting/)
- 跨设备与隐私安全：[多设备客户端配置与同步管理](/clients/multi-device-sync-management) 与 [安全隐私专题](/security/)
