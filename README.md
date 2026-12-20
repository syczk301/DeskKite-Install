# DeskKite 3.0.15

[官方网站](https://syczk301.github.io/DeskKite-Install/) · [下载客户端](https://syczk301.github.io/DeskKite-Install/#download)

适用于 Mac、Windows 和 Android 的远程桌面客户端。可远程控制或观看另一台电脑，传输文件，使用文字剪贴板和远程终端。

| 系统 | 安装包 | 安装步骤 |
| --- | --- | --- |
| macOS 14 及以上 · Apple 芯片 | [下载 DMG](https://github.com/syczk301/DeskKite-Install/releases/download/v3.0.15/DeskKite-macOS-arm64.dmg) | 退出 DeskKite，打开磁盘映像，将 DeskKite 拖入「应用程序」。首次使用按需授予录屏与辅助功能权限。 |
| Windows · x64 | [下载安装程序](https://github.com/syczk301/DeskKite-Install/releases/download/v3.0.15/DeskKite-Windows-x64-setup.exe) | 运行安装向导并确认管理员授权。若已有连接，选择「保持连接升级」，结束会话后再从托盘退出客户端。安装程序会配置远控服务及本地子网直连规则。 |
| Android 9 及以上 · ARM64 | [下载 APK](https://github.com/syczk301/DeskKite-Install/releases/download/v3.0.15/DeskKite-Android-arm64.apk) | 在手机上打开 APK，按系统提示确认安装。 |

[版本说明](https://github.com/syczk301/DeskKite-Install/releases/tag/v3.0.15) · [文件校验值](SHA256SUMS.txt)

## 更新

3.0.15 将「全部设备」分成电脑和手机/平板两组，侧栏默认只列出其他电脑，本机在列表中标注。桌面端移除「连接与权限」页面和「远程访问」开关，原有解锁授权选择保留。Mac 每次打开主窗口后只在设备页提醒缺少的权限，授权完成后不再提示。

### 桌面端应用内更新

从 3.0.5 起，在「设置 → 关于与更新」或远控窗口的控制中心检查更新。选择「安装并保持连接」，客户端会在后台校验并写入新版，当前会话继续使用原进程，下一次启动时生效。应用内更新不打开安装向导，Windows 仍可能要求确认管理员权限。

单路同账号远控且双方支持时，被控端还可选择「安装并自动重连」。控制端同意后才会重启，切换时画面会短暂中断。

从 3.0.4 或更早版本首次升级时，旧客户端仍按原流程处理，可能显示安装界面。建议在空闲时完成这一次升级。

### Android

提供 Android 9 及以上 ARM64 安装包。支持连接桌面设备、远程终端和媒体声音，Android 10 及以上支持 H.264 和 H.265 硬件解码。应用内检查更新后会校验下载内容和签名，安装须经 Android 系统确认。

## 安装前核对

安装包可直接下载。Mac 使用本地签名，未经过 Apple 公证。Windows 安装程序没有 Authenticode 发布者证书。系统可能显示开发者或发布者验证提示。请核对下载来源，并将以下命令的结果与本次发布的 SHA-256 校验值比对。校验不符时请勿运行。

macOS 终端

    shasum -a 256 ~/Downloads/DeskKite-macOS-arm64.dmg

Windows PowerShell

    Get-FileHash "$HOME\Downloads\DeskKite-Windows-x64-setup.exe" -Algorithm SHA256

## 许可

本仓库发布官网静态页面、安装文件、更新清单、校验值和说明，不包含 DeskKite 应用源码。[MIT](LICENSE) 适用于本仓库原创文档。DeskKite 3.0.15 的自有应用代码保留所有权利。第三方组件沿用各自许可，桌面端详见安装包内的 NOTICES.txt。
