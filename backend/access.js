const ALLOWED_IPS = [
  "103.12.44.",
  "49.205.10.",
  "117.220.5.",
];

const LOCAL_IPS = new Set(["127.0.0.1", "::1", "::ffff:127.0.0.1"]);

function isPrivateNetworkIP(ip) {
  return (
    ip.startsWith("10.") ||
    ip.startsWith("192.168.") ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(ip)
  );
}

function normalizeIP(ip = "") {
  if (!ip) return "";

  const firstForwardedIP = ip.split(",")[0].trim();

  if (firstForwardedIP.startsWith("::ffff:")) {
    return firstForwardedIP.replace("::ffff:", "");
  }

  return firstForwardedIP;
}

function isCampusIP(ip) {
  const normalizedIP = normalizeIP(ip);
  const allowLocalDemo = process.env.ALLOW_LOCAL_DEMO !== "false";

  if (allowLocalDemo && (LOCAL_IPS.has(normalizedIP) || isPrivateNetworkIP(normalizedIP))) {
    return true;
  }

  return ALLOWED_IPS.some((prefix) => normalizedIP.startsWith(prefix));
}

function getClientIP(req) {
  return normalizeIP(req.headers["x-forwarded-for"] || req.socket.remoteAddress || req.ip);
}

module.exports = {
  ALLOWED_IPS,
  getClientIP,
  isCampusIP,
  normalizeIP,
};
