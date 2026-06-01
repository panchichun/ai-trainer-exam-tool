# 百度 CodePlan 代理 Worker

浏览器直接调用 `https://qianfan.baidubce.com/v2/coding` 很可能被 CORS 拦截，表现为页面里 `Failed to fetch`。  
部署这个 Worker 后，前端调用 Worker，Worker 再调用百度 CodePlan。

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
