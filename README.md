# GEMSNav · AAAI 2027

GEMSNav 官方项目主页，发布地址为 [gemsnav.github.io](https://gemsnav.github.io/)。

## 本地预览

在项目根目录执行以下命令，然后访问 [http://localhost:8000](http://localhost:8000/)。网站由静态文件组成，无需安装依赖或构建。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

`Paper/` 中仅补充材料随网站发布，论文正文 PDF 由 `.gitignore` 排除。`Video/` 包含三段演示原片。`assets/` 包含页面样式、脚本、论文插图、视频封面、第一视角短片和演示 ZIP。旧模板的 `static/` 由 `.gitignore` 排除。

## 发布到 GitHub Pages

1. 在 GitHub 的 `gemsnav` 用户或组织下创建或打开 `gemsnav.github.io` 仓库。
2. 将 `index.html`、`.nojekyll`、`.gitignore`、`README.md`、`assets/`、`Video/` 和 `Paper/AAAI2027_SUP_GEMSNav.pdf` 放到仓库的 `main` 分支，保留目录结构。
3. 在仓库的 **Settings → Pages → Build and deployment** 下选择 **Deploy from a branch**，设置为 **main** 和 **/(root)** 后保存。
4. Pages 部署完成后，从 **Settings → Pages** 访问网站。

[GitHub Pages 官方配置说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 素材更新

更新演示原片后，可在项目根目录执行 `zip -j assets/media/GEMSNav-Demos.zip Video/4o56_success.mp4 Video/5c11_success.mp4 Video/bx40_success.mp4`，同步打包下载内容。

页首的 `assets/media/bed-preview.mp4` 使用 `5c11_success.mp4` 从第 20 秒至结束的第一视角画面。视频区直接播放 `Video/` 中的完整原片。

研究代码发布后，可在 `index.html` 的 `id="code"` 条目中加入代码仓库和下载链接，并更新首屏的代码发布状态。
