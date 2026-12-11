const { put, list } = require("@vercel/blob");
const seed = require("../registry.json");
const crypto = require("crypto");

const ALLOWED_KINDS = new Set(["model", "agent", "tool", "app"]);

function send(res, status, payload) {
  res.status(status);
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  return res.json(payload);
}

function cleanText(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function safeHttps(value) {
  try {
    const u = new URL(value);
    if (u.protocol !== "https:" || u.username || u.password) return false;
    const host = u.hostname.toLowerCase().replace(/^\[|\]$/g, "");
    if (host === "localhost" || host.endsWith(".localhost") || host === "::1" || host === "127.0.0.1") return false;
    if (/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.)/.test(host)) return false;
    return true;
  } catch (_) {
    return false;
  }
}

function normalizeSubmission(body) {
  const name = cleanText(body && body.name, 100);
  const kind = cleanText(body && body.kind, 20).toLowerCase();
  const description = cleanText(body && body.description, 800);
  const publisherName = cleanText(body && body.publisher, 100);
  const endpoint = cleanText(body && body.endpoint, 2048);
  const documentation = cleanText(body && body.documentation, 2048);
  const rawCapabilities = body && body.capabilities;
  const capabilities = Array.isArray(rawCapabilities)
    ? rawCapabilities.map(x => cleanText(x, 64).toLowerCase()).filter(Boolean).slice(0, 30)
    : [];

  const errors = [];
  if (name.length < 2) errors.push("name must contain at least 2 characters");
  if (!ALLOWED_KINDS.has(kind)) errors.push("kind must be model, agent, tool, or app");
  if (description.length < 10) errors.push("description must contain at least 10 characters");
  if (publisherName.length < 2) errors.push("publisher must contain at least 2 characters");
  if (!safeHttps(endpoint)) errors.push("endpoint must be a valid public HTTPS URL");
  if (documentation && !safeHttps(documentation)) errors.push("documentation must be a valid public HTTPS URL");
  if (!capabilities.length) errors.push("at least one capability is required");
  if (capabilities.some(x => !/^[a-z0-9][a-z0-9._-]{0,63}$/.test(x))) errors.push("capabilities may contain lowercase letters, numbers, dots, underscores, and hyphens");

  if (errors.length) return { errors };
  return {
    value: {
      protocol: "oiw/0.1",
      id: "oiw.sub." + crypto.randomUUID(),
      kind,
      name,
      description,
      publisher: { name: publisherName },
      endpoint,
      ...(documentation ? { documentation } : {}),
      capabilities,
      status: "pending",
      submittedAt: new Date().toISOString()
    }
  };
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") return send(res, 204, { ok: true });

  if (req.method === "GET") {
    try {
      const { blobs } = await list({ prefix: "published/", limit: 100 });
      const published = [];
      for (const blob of blobs) {
        try {
          const response = await fetch(blob.url);
          if (!response.ok) continue;
          const item = await response.json();
          if (item && item.status === "published" && typeof item.id === "string") published.push(item);
        } catch (_) {
          // Ignore an individual malformed or unavailable published record.
        }
      }
      const entries = [...seed.entries, ...published];
      return send(res, 200, {
        protocol: seed.protocol,
        registryVersion: seed.registryVersion,
        count: entries.length,
        entries,
        policy: seed.policy
      });
    } catch (error) {
      return send(res, 503, { error: "Registry storage is temporarily unavailable." });
    }
  }

  if (req.method === "POST") {
    let body = req.body;
    if (typeof body === "string") {
      try { body = JSON.parse(body); } catch (_) { return send(res, 400, { error: "Request body must be valid JSON." }); }
    }
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return send(res, 400, { error: "Request body must be a JSON object." });
    }
    const normalized = normalizeSubmission(body);
    if (normalized.errors) return send(res, 400, { error: "Submission validation failed.", details: normalized.errors });

    try {
      const item = normalized.value;
      await put("pending/" + item.id + ".json", JSON.stringify(item), {
        access: "public",
        addRandomSuffix: false,
        contentType: "application/json",
        cacheControlMaxAge: 0
      });
      return send(res, 202, {
        id: item.id,
        status: "pending",
        message: "Submission received and held for independent review. It is not publicly listed."
      });
    } catch (error) {
      return send(res, 503, { error: "Submission storage is temporarily unavailable." });
    }
  }

  res.setHeader("Allow", "GET, POST, OPTIONS");
  return send(res, 405, { error: "Method not allowed." });
};
