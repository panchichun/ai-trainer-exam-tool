const DEFAULT_BASE_URL = "https://qianfan.baidubce.com/v2/coding";

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin || "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "*";

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { "Content-Type": "application/json", ...corsHeaders(origin) },
      });
    }

    try {
      const body = await request.json();
      const baseURL = (env.BAIDU_CODEPLAN_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, "");
      const apiKey = env.BAIDU_CODEPLAN_API_KEY;

      if (!apiKey) {
        return new Response(JSON.stringify({ error: "Missing BAIDU_CODEPLAN_API_KEY" }), {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders(origin) },
        });
      }

      const upstreamBody = {
        model: body.model || env.BAIDU_CODEPLAN_MODEL || "qianfan-code-latest",
        messages: body.messages,
        temperature: body.temperature ?? 0.2,
        max_tokens: body.max_tokens ?? 2200,
      };

      const upstream = await fetch(`${baseURL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(upstreamBody),
      });

      const text = await upstream.text();
      return new Response(text, {
        status: upstream.status,
        headers: {
          "Content-Type": upstream.headers.get("Content-Type") || "application/json",
          ...corsHeaders(origin),
        },
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message || "Proxy error" }), {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders(origin) },
      });
    }
  },
};
