const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");
const os = require("os");

const ROOT = __dirname;
const HOST = process.env.HOST || "0.0.0.0";
const PORT = Number(process.env.PORT || 8787);
const DEFAULT_BASE_URL = "https://qianfan.baidubce.com/v2/coding";
const DEFAULT_MODEL = "qianfan-code-latest";
const AI_EXPLANATIONS_FILE = path.join(ROOT, "ai-explanations.local.json");
const UPSTREAM_TIMEOUT_MS = 120000;
const MAX_UPSTREAM_ATTEMPTS = 2;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
};

function readLocalConfigValue(name) {
  const configPath = path.join(ROOT, "ai-local-config.js");
  if (!fs.existsSync(configPath)) return "";
  const content = fs.readFileSync(configPath, "utf8");
  const pattern = new RegExp(`window\\.${name}\\s*=\\s*["']([^"']+)["']`);
  const match = content.match(pattern);
  return match ? match[1].trim() : "";
}

function getConfig() {
  return {
    apiKey: process.env.BAIDU_CODEPLAN_API_KEY || readLocalConfigValue("AI_API_KEY"),
    baseURL: (process.env.BAIDU_CODEPLAN_BASE_URL || readLocalConfigValue("AI_BASE_URL") || DEFAULT_BASE_URL).replace(/\/+$/, ""),
    model: process.env.BAIDU_CODEPLAN_MODEL || readLocalConfigValue("AI_MODEL") || DEFAULT_MODEL,
  };
}

function redactSecret(value) {
  if (!value) return "";
  if (value.length <= 10) return "***";
  return `${value.slice(0, 6)}...${value.slice(-4)}`;
}

function buildCodePlanPayload(body, config) {
  const payload = {
    model: body.model || config.model,
    messages: Array.isArray(body.messages) ? body.messages : [],
  };

  if (typeof body.temperature === "number") payload.temperature = body.temperature;
  if (typeof body.max_tokens === "number") payload.max_tokens = body.max_tokens;
  if (typeof body.top_p === "number") payload.top_p = body.top_p;
  if (Array.isArray(body.stop) || typeof body.stop === "string") payload.stop = body.stop;

  return payload;
}

function sendJSON(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
  });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 2 * 1024 * 1024) {
        reject(new Error("Request body too large"));
        req.destroy();
      }
    });
    req.on("end", () => resolve(raw));
    req.on("error", reject);
  });
}

async function handleProxy(req, res) {
  const config = getConfig();
  if (!config.apiKey || /PASTE_YOUR/i.test(config.apiKey)) {
    sendJSON(res, 500, { error: "Missing BAIDU_CODEPLAN_API_KEY or window.AI_API_KEY in ai-local-config.js" });
    return;
  }

  let body;
  try {
    body = JSON.parse(await readBody(req));
  } catch (error) {
    sendJSON(res, 400, { error: `Invalid JSON: ${error.message}` });
    return;
  }

  if (!Array.isArray(body.messages) || !body.messages.length) {
    sendJSON(res, 400, { error: "Missing messages for CodePlan request" });
    return;
  }

  const payload = buildCodePlanPayload(body, config);
  try {
    const result = await requestCodePlan(config, payload);
    res.writeHead(result.statusCode, {
      "Content-Type": result.contentType,
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    });
    res.end(result.raw);
  } catch (error) {
    console.error("[codeplan] request failed", {
      message: error.message,
      model: payload.model,
      baseURL: config.baseURL,
      key: redactSecret(config.apiKey),
    });
    sendJSON(res, 502, { error: `CodePlan request failed: ${error.message}` });
  }
}

function requestCodePlan(config, payload, attempt = 1) {
  return new Promise((resolve, reject) => {
    const upstreamURL = new URL(`${config.baseURL}/chat/completions`);
    const upstreamBody = JSON.stringify(payload);
    const upstreamReq = https.request(
      upstreamURL,
      {
        method: "POST",
        agent: false,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${config.apiKey}`,
          "Content-Length": Buffer.byteLength(upstreamBody),
          Connection: "close",
        },
      },
      (upstreamRes) => {
        let raw = "";
        upstreamRes.setEncoding("utf8");
        upstreamRes.on("data", (chunk) => {
          raw += chunk;
        });
        upstreamRes.on("end", () => {
          const statusCode = upstreamRes.statusCode || 502;
          const retryable = statusCode === 408 || statusCode === 429 || statusCode >= 500;
          if (retryable && attempt < MAX_UPSTREAM_ATTEMPTS) {
            setTimeout(() => {
              requestCodePlan(config, payload, attempt + 1).then(resolve, reject);
            }, 1200);
            return;
          }
          resolve({
            statusCode,
            contentType: upstreamRes.headers["content-type"] || "application/json; charset=utf-8",
            raw,
          });
        });
      }
    );

    upstreamReq.setTimeout(UPSTREAM_TIMEOUT_MS, () => {
      upstreamReq.destroy(new Error(`upstream timeout after ${UPSTREAM_TIMEOUT_MS / 1000}s`));
    });

    upstreamReq.on("error", (error) => {
      if (attempt < MAX_UPSTREAM_ATTEMPTS) {
        setTimeout(() => {
          requestCodePlan(config, payload, attempt + 1).then(resolve, reject);
        }, 1200);
        return;
      }
      reject(error);
    });
    upstreamReq.write(upstreamBody);
    upstreamReq.end();
  });
}

function readAIExplanationsFile() {
  if (!fs.existsSync(AI_EXPLANATIONS_FILE)) return {};
  const content = fs.readFileSync(AI_EXPLANATIONS_FILE, "utf8").trim();
  if (!content) return {};
  const parsed = JSON.parse(content);
  return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
}

function writeAIExplanationsFile(explanations) {
  const tempPath = `${AI_EXPLANATIONS_FILE}.tmp`;
  fs.writeFileSync(tempPath, `${JSON.stringify(explanations, null, 2)}\n`, "utf8");
  fs.renameSync(tempPath, AI_EXPLANATIONS_FILE);
}

async function handleAIExplanations(req, res) {
  if (req.method === "GET") {
    try {
      sendJSON(res, 200, {
        ok: true,
        file: AI_EXPLANATIONS_FILE,
        explanations: readAIExplanationsFile(),
      });
    } catch (error) {
      sendJSON(res, 500, { error: `Failed to read AI explanations file: ${error.message}` });
    }
    return;
  }

  if (req.method === "POST") {
    try {
      const body = JSON.parse(await readBody(req));
      const explanations = body.explanations;
      if (!explanations || typeof explanations !== "object" || Array.isArray(explanations)) {
        sendJSON(res, 400, { error: "Expected JSON body: { explanations: {...} }" });
        return;
      }
      writeAIExplanationsFile(explanations);
      sendJSON(res, 200, {
        ok: true,
        file: AI_EXPLANATIONS_FILE,
        count: Object.keys(explanations).length,
      });
    } catch (error) {
      sendJSON(res, 500, { error: `Failed to write AI explanations file: ${error.message}` });
    }
    return;
  }

  sendJSON(res, 405, { error: "Method not allowed" });
}

function safeFilePath(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split("?")[0]);
  const requestedPath = cleanPath === "/" ? "/index.html" : cleanPath;
  const fullPath = path.normalize(path.join(ROOT, requestedPath));
  return fullPath.startsWith(ROOT) ? fullPath : "";
}

function handleStatic(req, res) {
  const filePath = safeFilePath(req.url);
  if (!filePath || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }

  const ext = path.extname(filePath);
  res.writeHead(200, {
    "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
    "Cache-Control": "no-store",
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  if (req.method === "OPTIONS") {
    sendJSON(res, 204, {});
    return;
  }

  const pathname = new URL(req.url, `http://${HOST}:${PORT}`).pathname;
  if (pathname === "/api/codeplan" && req.method === "POST") {
    handleProxy(req, res);
    return;
  }

  if (pathname === "/api/ai-explanations") {
    handleAIExplanations(req, res);
    return;
  }

  if (req.method === "GET") {
    handleStatic(req, res);
    return;
  }

  sendJSON(res, 405, { error: "Method not allowed" });
});

function getLocalURLs() {
  const urls = [`http://127.0.0.1:${PORT}/`];
  for (const addresses of Object.values(os.networkInterfaces())) {
    for (const address of addresses || []) {
      if (address.family === "IPv4" && !address.internal) {
        urls.push(`http://${address.address}:${PORT}/`);
      }
    }
  }
  return [...new Set(urls)];
}

server.listen(PORT, HOST, () => {
  console.log("AI trainer local server:");
  for (const url of getLocalURLs()) {
    console.log(`  ${url}`);
  }
  console.log("CodePlan proxy endpoint: /api/codeplan");
  console.log(`AI explanations file: ${AI_EXPLANATIONS_FILE}`);
});
