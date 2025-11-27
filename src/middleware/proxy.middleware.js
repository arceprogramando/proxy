import { createProxyMiddleware } from "http-proxy-middleware";
import { environmentConfig } from "../config/environment.config.js";

export function createApiProxyMiddleware() {
  return createProxyMiddleware({
    target: environmentConfig.apiTargetUrl,
    changeOrigin: true,
    onProxyReq: (proxyReq, req) => {
      console.log(`[Proxy] ${req.method} ${req.url} -> ${environmentConfig.apiTargetUrl}`);
    },
    onError: (err, req, res) => {
      console.error(`[Proxy Error] ${err.message}`);
      res.status(500).json({ error: "Error en el proxy" });
    },
  });
}
