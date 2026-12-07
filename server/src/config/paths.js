import path from "node:path";

const isNetlify = process.env.NETLIFY === "true";

export const SERVER_ROOT = isNetlify
  ? path.resolve(process.cwd(), "server")
  : process.cwd();

export const UPLOAD_DIR = process.env.UPLOAD_DIR
  ? path.resolve(process.env.UPLOAD_DIR)
  : isNetlify
    ? path.join("/tmp", "vareon-uploads")
    : path.join(SERVER_ROOT, "uploads");

export const CLIENT_DIST = isNetlify
  ? path.resolve(process.cwd(), "dist")
  : path.resolve(SERVER_ROOT, "../dist");
