# MusicFree Lite

一个面向 Windows 的轻量本地音乐播放器，提供后台播放和独立桌面歌词窗口。

## 功能

- 本地音频导入和拖拽添加
- 播放、暂停、进度和音量控制
- 后台继续播放
- 独立置顶桌面歌词窗口
- GitHub Actions 自动构建 Windows 免安装便携版

## 本地开发

需要 Node.js 22 或更高版本。

```powershell
npm install
npm start
```

## 构建免安装 EXE

```powershell
npm run dist
```

输出文件位于 `release/MusicFree-Lite-0.1.0-portable.exe`。

推送形如 `v0.1.0` 的 tag 后，GitHub Actions 会自动构建并创建 Release，附件就是免安装 EXE。

## 说明

当前版本使用 Chromium 原生音频解码。要覆盖更多冷门格式，可以在后续版本接入 FFmpeg 或 libVLC。
