// Copy this file to ai-local-config.js for local-only use.
// Do not commit ai-local-config.js.
//
// Baidu CodePlan OpenAI-compatible endpoint from Qianfan console:
window.AI_PROVIDER = "baidu-codeplan";
window.AI_BASE_URL = "https://qianfan.baidubce.com/v2/coding";
window.AI_API_KEY = "PASTE_YOUR_BAIDU_CODEPLAN_API_KEY_HERE";
window.AI_MODEL = "qianfan-code-latest";

// If browser direct request fails with "Failed to fetch", deploy workers/codeplan-proxy-worker.js
// and set this URL instead. With a proxy, do not put AI_API_KEY in browser code.
// window.AI_PROXY_URL = "https://your-worker.your-subdomain.workers.dev";
