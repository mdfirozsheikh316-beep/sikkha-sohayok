// Cloudflare Worker: Anthropic API key লুকিয়ে রাখে
const ALLOWED = "https://YOUR-USERNAME.github.io"; // আপনার GitHub Pages ডোমেইন
export default {
  async fetch(req, env) {
    const cors = {"Access-Control-Allow-Origin": ALLOWED, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type"};
    if (req.method === "OPTIONS") return new Response(null, {headers: cors});
    if (req.method !== "POST") return new Response("Not allowed", {status: 405, headers: cors});
    try {
      const {prompt} = await req.json();
      if (!prompt || prompt.length > 4000) throw new Error("প্রশ্ন ঠিক নেই");
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {"Content-Type": "application/json", "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01"},
        body: JSON.stringify({model: "claude-sonnet-5-5", max_tokens: 4000, messages: [{role: "user", content: prompt}]})
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error?.message || "API error");
      const text = d.content.filter(b => b.type === "text").map(b => b.text).join("\n");
      return new Response(JSON.stringify({text}), {headers: {...cors, "Content-Type": "application/json"}});
    } catch (e) {
      return new Response(JSON.stringify({error: String(e.message || e)}), {status: 500, headers: {...cors, "Content-Type": "application/json"}});
    }
  }
};
