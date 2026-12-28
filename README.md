# DeskKite 3.1.9

[官方网站](https://syczk301.github.io/DeskKite-Install/) · [下载客户端](https://syczk301.github.io/DeskKite-Install/#download)

适用于 Mac、Windows 和 Android 的远程桌面客户端。可远程控制或观看另一台电脑，传输文件，使用文字剪贴板和远程终端。

| 系统 | 安装包 | 安装步骤 |
| --- | --- | --- |
| macOS 14 及以上 · Apple 芯片 | [下载 DMG](https://github.com/syczk301/DeskKite-Install/releases/download/v3.1.9/DeskKite-macOS-arm64.dmg) | 退出 DeskKite，打开磁盘映像，将 DeskKite 拖入「应用程序」。首次使用按需授予录屏与辅助功能权限。 |
| Windows · x64 | [下载安装程序](https://github.com/syczk301/DeskKite-Install/releases/download/v3.1.9/DeskKite-Windows-x64-setup.exe) | 运行安装向导并确认管理员授权。若已有连接，选择「保持连接升级」，结束会话后再从托盘退出客户端。安装程序会配置远控服务及本地子网直连规则。 |
| Android 9 及以上 · ARM64 | [下载 APK](https://github.com/syczk301/DeskKite-Install/releases/download/v3.1.9/DeskKite-Android-arm64.apk) | 在手机上打开 APK，按系统提示确认安装。 |

[版本说明](https://github.com/syczk301/DeskKite-Install/releases/tag/v3.1.9) · [文件校验值](SHA256SUMS.txt)

## [3.2.1 测试版](https://github.com/syczk301/DeskKite-Install/releases/tag/v3.2.1)

本次提供 macOS、Windows 和 Android 测试版。正式版仍为 3.1.9。首次体验请从本页下载对应安装包。3.1.9 的常规更新不会推送测试版。

- Mac 和 Windows 在「设置 → 关于与更新」中选择「正式版」或「测试版」。Android 在「我的」中选择更新渠道。安装 3.2.1 后默认订阅测试版，切换后记住本机选择。切回正式版只接收后续更高版本，当前安装不会降级。
- 局域网直连、外网打洞和中继可并行准备。支持双节点观测、IPv6 直连及有限的端口预测，其中双节点和公网 IPv6 需要网关支持。
- 同账号自动连接可在中继和直连之间切换。两端均支持时，换线保留会话、观看限制和输入权限。网络完全中断时仍可能短暂停顿。
- 桌面端可在「设置 → 通用」开启多网卡直连探测。默认关闭，开启后可能使用与代理或 VPN 不同的网络出口。

[macOS · Apple 芯片](https://github.com/syczk301/DeskKite-Install/releases/download/v3.2.1/DeskKite-macOS-arm64.dmg) · [Windows · x64](https://github.com/syczk301/DeskKite-Install/releases/download/v3.2.1/DeskKite-Windows-x64-setup.exe) · [Android · ARM64](https://github.com/syczk301/DeskKite-Install/releases/download/v3.2.1/DeskKite-Android-arm64.apk) · [SHA-256 校验值](https://github.com/syczk301/DeskKite-Install/releases/download/v3.2.1/SHA256SUMS.txt)

## 3.1.9 正式版更新

- 改进 Mac 锁屏界面的密码输入节奏。首个字符后留出时间让输入框就绪，最后一个字符后稍等再提交，减少漏字导致的解锁失败。
- 连接断开并重连后，旧会话的解锁请求会停止，不再向新会话输入或回传结果。保留逐键权限检查，不自动重试，锁屏画面采集频率不变。
- 已通过模拟慢速输入框、1 至 128 个字符及断线重连测试。真实锁屏解锁效果仍待验证。使用此修复请更新被控 Mac。
- Windows 与 Android 同步更新至 3.1.9，Android ARM64 版本代码为 30109。

### 桌面端应用内更新

在「设置 → 关于与更新」检查更新。选择「安装并保持连接」，客户端在后台校验并写入新版，当前会话继续运行。Windows 可能要求确认管理员权限。可稍后重启客户端让新版生效。

单路同账号远控支持自动重连。被控端发起时，控制端同意后才会重启。切换期间画面会短暂中断。临时协助和多路会话不支持自动重连。

**隐私屏开启时，重启期间实体屏幕可能暂时显示桌面。** 控制端会先看到提醒。重连后会重新申请隐私屏，请等到确认开启后再显示敏感内容。此操作保留原来的默认偏好。

首次从旧版升级时，按钮和提示仍由旧版控制。要在隐私屏开启时协商更新重连，请将两端都升级到 3.0.26 或更高版本。

### Android

提供 Android 9 及以上 ARM64 安装包。支持连接桌面设备、远程终端和媒体声音，Android 10 及以上支持 H.264 和 H.265 硬件解码。应用内检查更新后会校验下载内容和签名，安装须经 Android 系统确认。

## 安装前核对

安装包可直接下载。Mac 使用本地签名，未经过 Apple 公证。Windows 安装程序没有 Authenticode 发布者证书。系统可能显示开发者或发布者验证提示。请核对下载来源，并将以下命令的结果与本次发布的 SHA-256 校验值比对。校验不符时请勿运行。

macOS 终端

    shasum -a 256 ~/Downloads/DeskKite-macOS-arm64.dmg

Windows PowerShell

    Get-FileHash "$HOME\Downloads\DeskKite-Windows-x64-setup.exe" -Algorithm SHA256

## 许可

本仓库发布官网静态页面、安装文件、更新清单、校验值和说明，不包含 DeskKite 应用源码。[MIT](LICENSE) 适用于本仓库原创文档。DeskKite 3.1.9 的自有应用代码保留所有权利。第三方组件沿用各自许可，桌面端详见安装包内的 NOTICES.txt。
