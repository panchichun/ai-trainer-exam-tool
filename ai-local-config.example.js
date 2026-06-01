// Copy this file to ai-local-config.js for local-only use.
// Do not commit ai-local-config.js.
//
// Baidu CodePlan OpenAI-compatible endpoint from Qianfan console:
window.AI_PROVIDER = "baidu-codeplan";
window.AI_BASE_URL = "https://qianfan.baidubce.com/v2/coding";
window.AI_API_KEY = "PASTE_YOUR_BAIDU_CODEPLAN_API_KEY_HERE";
window.AI_MODEL = "qianfan-code-latest";

// Local-only usage: run `node local-codeplan-proxy.js`, then use:
// window.AI_PROXY_URL = "http://127.0.0.1:8787/api/codeplan";

// If you deploy online and direct requests fail with "Failed to fetch",
// deploy workers/codeplan-proxy-worker.js and set this URL instead.
// With an online proxy, do not put AI_API_KEY in browser code.
// window.AI_PROXY_URL = "https://your-worker.your-subdomain.workers.dev";
