const { put, list } = require("@vercel/blob");
const seed = require("../registry.json");

function send(res, status, payload) {
  res.status(status).setHeader("Content-Type", "application/json; charset=utf-8");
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
    return u.protocol === "https:" && !u.username && !u.password && !["localhost", "127.0.0.1", "::1"].includes(u.hostname);
  } catch (_) { return false; }
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") return res.status(204).end();

  if (req.method === "GET") {
    try {
      const { blobs } = await list({ prefix: "published/", limit: 100 });
      const published = [];
      for (const blob of blobs) {
        try {
          const response = await fetch(blob.url);
          if (!response.ok) continue;
          const item = await response.json();
          if (item && item.status === "published") published.push(item);
        } catch (_) {}
      }
      const entries = [...seed.entries, ...published];
      return send(res, 200, {
        protocol: seed.protocol,
        registryVersion: seed.