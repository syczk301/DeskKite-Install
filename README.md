# DeskKite 3.2.2

[官方网站](https://syczk301.github.io/DeskKite-Install/) · [下载客户端](https://syczk301.github.io/DeskKite-Install/#download)

适用于 Mac、Windows 和 Android 的远程桌面客户端。可远程控制或观看另一台电脑，传输文件，使用文字剪贴板和远程终端。

| 系统 | 安装包 | 安装步骤 |
| --- | --- | --- |
| macOS 14 及以上 · Apple 芯片 | [下载 DMG](https://github.com/syczk301/DeskKite-Install/releases/download/v3.2.2/DeskKite-macOS-arm64.dmg) | 退出 DeskKite，打开磁盘映像，将 DeskKite 拖入「应用程序」。首次使用按需授予录屏与辅助功能权限。 |
| Windows · x64 | [下载安装程序](https://github.com/syczk301/DeskKite-Install/releases/download/v3.2.2/DeskKite-Windows-x64-setup.exe) | 运行安装向导并确认管理员授权。若已有连接，选择「保持连接升级」，结束会话后再从托盘退出客户端。安装程序会配置远控服务及本地子网直连规则。 |
| Android 9 及以上 · ARM64 | [下载 APK](https://github.com/syczk301/DeskKite-Install/releases/download/v3.2.2/DeskKite-Android-arm64.apk) | 在手机上打开 APK，按系统提示确认安装。 |

[版本说明](https://github.com/syczk301/DeskKite-Install/releases/tag/v3.2.2) · [文件校验值](SHA256SUMS.txt)

**[测试版 3.2.4](https://github.com/syczk301/DeskKite-Install/releases/tag/v3.2.4)**

[macOS · Apple 芯片](https://github.com/syczk301/DeskKite-Install/releases/download/v3.2.4/DeskKite-macOS-arm64.dmg) · [Windows · x64](https://github.com/syczk301/DeskKite-Install/releases/download/v3.2.4/DeskKite-Windows-x64-setup.exe) · [Android · ARM64](https://github.com/syczk301/DeskKite-Install/releases/download/v3.2.4/DeskKite-Android-arm64.apk) · [SHA-256 校验值](https://github.com/syczk301/DeskKite-Install/releases/download/v3.2.4/SHA256SUMS.txt)

修复 Windows 被控端对任务栏隐藏图标面板的识别。使用此修复请更新被控电脑。正式版 3.2.2 保持不变。

在「关于与更新」点「正式版」或「测试版」即可切换更新渠道。选择立即保存在本机，离线也能切换。同一版本转为正式版后无需重新下载安装。切换渠道不会自动降级，也不会中断正在进行的远控。

Mac 和 Windows 从「设置」进入，Android 从「我的」进入。要更换已安装的版本，请在切换渠道后点「检查更新」。核对目标版本，按需安装或回退。Android 回退至 3.2.2 时由应用选择配套包，需在系统窗口确认更新。

在 3.2.2 正式版或 3.2.3 测试版中，选择渠道会自动检查。按旧版界面提示完成首次升级后，即可使用新的渠道切换方式。

- Android 统一了设备、远程协助、个人设置和远控界面。控制电脑时点「输入」调出手机键盘，支持中文选字、编辑和发送。观看模式不会转发输入。

使用 3.1.9 正式版或 3.2.1 测试版时，请先在现有渠道检查更新，或下载本页对应平台的常规安装包。首次更新成功后，再使用新的渠道切换入口。

## 本次更新

桌面连接会同时尝试局域网、外网直连和中继，改善网络变化时的线路选择。多网卡直连探测默认关闭，可在「设置 → 通用」启用。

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

本仓库发布官网静态页面、安装文件、更新清单、校验值和说明，不包含 DeskKite 应用源码。[MIT](LICENSE) 适用于本仓库原创文档。DeskKite 的自有应用代码保留所有权利。第三方组件沿用各自许可，桌面端详见安装包内的 NOTICES.txt。
