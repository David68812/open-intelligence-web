module.exports = function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({
    service: "open-intelligence-web",
    status: "ok",
    protocol: "oiw/0.1",
    registry: "/api/registry",
    manifest: "/protocol/manifest-v0.1.json"
  });
};
