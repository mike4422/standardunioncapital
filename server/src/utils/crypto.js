import crypto from "crypto";
import { env } from "../config/env.js";


// AES-256-GCM encrypt/decrypt for sensitive fields (e.g., accountNumber)
const key = Buffer.from((env.FIELD_SECRET_KEY || "").padEnd(32, "0").slice(0, 32));


export function encrypt(plain) {
const iv = crypto.randomBytes(12);
const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
const enc = Buffer.concat([cipher.update(String(plain), "utf8"), cipher.final()]);
const tag = cipher.getAuthTag();
return Buffer.concat([iv, tag, enc]).toString("base64");
}


export function decrypt(blob) {
try {
const raw = Buffer.from(blob, "base64");
const iv = raw.subarray(0, 12);
const tag = raw.subarray(12, 28);
const data = raw.subarray(28);
const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
decipher.setAuthTag(tag);
const dec = Buffer.concat([decipher.update(data), decipher.final()]);
return dec.toString("utf8");
} catch {
return "";
}
}