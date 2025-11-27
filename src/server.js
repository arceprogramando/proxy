import express from "express";
import {
  environmentConfig,
  validateEnvironmentVariables,
} from "./config/environment.config.js";
import { createApiProxyMiddleware } from "./middleware/proxy.middleware.js";

function initializeProxyServer() {
  validateEnvironmentVariables();

  const app = express();

  const apiProxyMiddleware = createApiProxyMiddleware();
  app.use("/", apiProxyMiddleware);

  return app;
}

function startProxyServer() {
  const app = initializeProxyServer();
  const { proxyPort, apiTargetUrl } = environmentConfig;

  app.listen(proxyPort, () => {
    console.log(`Proxy local escuchando en http://localhost:${proxyPort}`);
    console.log(`Redirigiendo peticiones a: ${apiTargetUrl}`);
  });
}

startProxyServer();
