import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
export const visitorTTL = 86400;
const mac = (text: string, key: string) => createHmac("sha256", key).update(text).digest("hex");
export function issueVisitor(key: string, now = Math.floor(Date.now() / 1000)) {
  const payload = `v1.${now}.${randomBytes(32).toString("hex")}`;
  return `${payload}.${mac(payload, key)}`;
}
export function validVisitor(token: string, key: string, now = Math.floor(Date.now() / 1000)) {
  const match = /^v1\.([0-9]{10})\.([0-9a-f]{64})\.([0-9a-f]{64})$/.exec(token);
  if (!match || !key || now < Number(match[1]) || now - Number(match[1]) >= visitorTTL) return false;
  return timingSafeEqual(Buffer.from(match[3], "hex"), Buffer.from(mac(token.slice(0, token.lastIndexOf(".")), key), "hex"));
}
