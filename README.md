# DeskKite 3.0.3

[官方网站](https://syczk301.github.io/DeskKite-Install/) · [下载客户端](https://syczk301.github.io/DeskKite-Install/#download)

适用于 Mac 和 Windows 的远程桌面客户端。可远程控制或观看另一台电脑，传输文件，使用文字剪贴板和远程终端。

| 系统 | 安装包 | 安装步骤 |
| --- | --- | --- |
| macOS 14 及以上 · Apple 芯片 | [下载 DMG](https://github.com/syczk301/DeskKite-Install/releases/download/v3.0.3/DeskKite-macOS-arm64.dmg) | 退出 DeskKite，打开磁盘映像，将 DeskKite 拖入「应用程序」。首次使用按需授予录屏与辅助功能权限。 |
| Windows · x64 | [下载安装程序](https://github.com/syczk301/DeskKite-Install/releases/download/v3.0.3/DeskKite-Windows-x64-setup.exe) | 运行安装向导并确认管理员授权。若已有连接，选择「保持连接升级」，结束会话后再从托盘退出客户端。安装程序会配置远控服务及本地子网直连规则。 |

[版本说明](https://github.com/syczk301/DeskKite-Install/releases/tag/v3.0.3) · [文件校验值](SHA256SUMS.txt)

## 本次改进

远控窗口切到后台后，在首页选中正在连接的设备，点击蓝色的「返回会话」即可回到原窗口。

- 按钮新增白色显示器图标，常规窗口下位于设备信息右侧，和「结束控制」分开。
- 窗口较窄时，按钮在设备信息下方单独居中显示。

## 更新

3.0.0 及以上版本可在「设置 → 关于与更新 → 检查更新」获取新版。macOS 使用 Sparkle 2.10.1，Windows 使用 WinSparkle，均会校验更新签名。从 2.x 或预览版升级时，请先结束会话，再手动安装。

选择更新后，当前会话继续运行。请在工作结束后正常断开远控，完成文件传输并退出远程终端，让客户端切换版本。Windows 系统级安装需要在本机确认管理员授权。3.0.0 的更新弹窗可能仍为英文，Mac 从 3.0.1 起支持中文更新提示。

本次发布仅包含桌面端。Android 仍为旧版，未随本次更新。

## 安装前核对

安装包可直接下载。Mac 使用本地签名，未经过 Apple 公证。Windows 安装程序没有 Authenticode 发布者证书。系统可能显示开发者或发布者验证提示。请核对下载来源，并将以下命令的结果与本次发布的 SHA-256 校验值比对。校验不符时请勿运行。

macOS 终端

    shasum -a 256 ~/Downloads/DeskKite-macOS-arm64.dmg

Windows PowerShell

    Get-FileHash "$HOME\Downloads\DeskKite-Windows-x64-setup.exe" -Algorithm SHA256

## 许可

本仓库发布官网静态页面、安装文件、更新清单、校验值和说明，不包含 DeskKite 应用源码。[MIT](LICENSE) 适用于本仓库原创文档。DeskKite 3.0.3 的自有应用代码保留所有权利。第三方组件沿用各自许可，详见安装包内的 NOTICES.txt。
