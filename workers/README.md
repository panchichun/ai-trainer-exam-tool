# 百度 CodePlan 代理 Worker

浏览器直接调用 `https://qianfan.baidubce.com/v2/coding` 很可能被 CORS 拦截，表现为页面里 `Failed to fetch`。  
部署这个 Worker 后，前端调用 Worker，Worker 再调用百度 CodePlan。

如果只是本地使用，不需要部署 Worker，直接运行项目根目录的本地代理：

```powershell
node local-codeplan-proxy.js
```

然后访问：

```text
http://127.0.0.1:8787/
```

手机和电脑在同一个 Wi-Fi 时，可以访问电脑的局域网 IP，例如：

```text
http://192.168.1.102:8787/
```

并在 `ai-local-config.js` 里配置：

```js
window.AI_PROXY_URL = "/api/codeplan";
```

AI 深度解析会保存到项目根目录的本地文件：

```text
ai-explanations.local.json
```

这个文件已经加入 `.gitignore`，不会提交到仓库。

## 环境变量

在 Cloudflare Worker 里配置：

```text
BAIDU_CODEPLAN_API_KEY=你的百度 CodePlan Key
BAIDU_CODEPLAN_BASE_URL=https://qianfan.baidubce.com/v2/coding
BAIDU_CODEPLAN_MODEL=qianfan-code-latest
```

## 前端配置

本地 `ai-local-config.js` 设置：

```js
window.AI_PROVIDER = "baidu-codeplan";
window.AI_BASE_URL = "https://qianfan.baidubce.com/v2/coding";
window.AI_MODEL = "qianfan-code-latest";
window.AI_PROXY_URL = "https://你的-worker地址.workers.dev";
```

使用 Worker 后，不要在浏览器配置里放 `window.AI_API_KEY`。
