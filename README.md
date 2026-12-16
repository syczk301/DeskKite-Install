# DeskKite 安装指南

**2.2.7** · [查看版本详情](https://github.com/syczk301/DeskKite/releases/tag/v2.2.7) · [核对 SHA-256](SHA256SUMS.txt)

请先在浏览器中登录有下载权限的 GitHub 账号。未登录或未获授权时，GitHub 可能显示 404。此版本需手动下载安装。

| 平台 | 安装包 | 安装方法 |
| --- | --- | --- |
| macOS · Apple 芯片 | [下载 DMG](https://github.com/syczk301/DeskKite/releases/download/v2.2.7/DeskKite-macOS-arm64.dmg) | 打开磁盘映像，将应用拖到“应用程序”。 |
| Windows · x64 | [下载安装版](https://github.com/syczk301/DeskKite/releases/download/v2.2.7/DeskKite-Windows-x64-setup.exe) | 退出正在运行的客户端，再运行安装程序。 |
| Windows · x64 便携版 | [下载 ZIP](https://github.com/syczk301/DeskKite/releases/download/v2.2.7/DeskKite-Windows-x64.zip) | 完整解压目录后运行 DeskKite.exe。 |
| Android 9 及以上 · ARM64 | [下载 APK](https://github.com/syczk301/DeskKite/releases/download/v2.2.7/DeskKite-Android-arm64.apk) | 打开 APK，按系统提示完成安装。 |

## 文件校验

在下载目录中执行相应命令，核对输出与[校验文件](SHA256SUMS.txt)中的同名条目。若不一致，请勿安装。

**macOS**

    shasum -a 256 DeskKite-macOS-arm64.dmg

**Windows PowerShell**

    Get-FileHash .\DeskKite-Windows-x64-setup.exe -Algorithm SHA256

## 许可范围

[MIT](LICENSE) 适用于本仓库原创的安装文档。链接指向的应用、引擎及第三方组件各自保留原有许可。2.2.7 的授权下载者可通过同一 GitHub 账号访问[对应版本源码](https://github.com/syczk301/DeskKite/tree/v2.2.7)和[许可文本](https://github.com/syczk301/DeskKite/blob/v2.2.7/LICENSE)。
