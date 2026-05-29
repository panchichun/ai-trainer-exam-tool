# 部署到手机可访问的公网

这个工具是纯静态网页，不需要服务器程序。把本文件夹里的静态文件上传到任意静态网站托管平台即可。

## 推荐方式：Cloudflare Pages

1. 登录 Cloudflare，进入 `Workers & Pages`。
2. 选择 `Pages`，创建项目。
3. 如果使用拖拽上传，上传打包好的 `ai-trainer-exam-tool.zip`。
4. 部署完成后，Cloudflare 会给一个 `https://xxx.pages.dev` 地址。
5. 用手机浏览器打开这个地址即可。

## 也可以用 GitHub Pages

1. 新建 GitHub 仓库。
2. 把 `exam-tool` 文件夹里的文件放到仓库根目录。
3. 打开仓库 `Settings > Pages`。
4. Source 选择 `Deploy from a branch`，分支选择 `main`，目录选择 `/root`。
5. 等待部署完成后，用手机访问 GitHub Pages 地址。

## 手机使用建议

- 第一次打开需要联网加载题库。
- 如果浏览器支持 PWA，可以在手机浏览器菜单中选择“添加到主屏幕”。
- 部署在 HTTPS 地址后，题库文件会被缓存，后续访问会更快。

## 文件清单

必须上传这些文件：

- `index.html`
- `styles.css`
- `app.js`
- `questions.js`
- `refined-explanations.js`
- `manifest.webmanifest`
- `sw.js`
- `icon.svg`
- `.nojekyll`
