import "dotenv/config";

export const environmentConfig = {
  apiTargetUrl: process.env.API_TARGET_URL || "http://localhost:3000",
  proxyPort: parseInt(process.env.PROXY_PORT, 10) || 4000,
};

export function validateEnvironmentVariables() {
  const requiredVariables = ["API_TARGET_URL"];
  const missingVariables = requiredVariables.filter(
    (variable) => !process.env[variable]
  );

  if (missingVariables.length > 0) {
    console.warn(
      `Advertencia: Variables de entorno faltantes: ${missingVariables.join(", ")}`
    );
  }
}
