function normalizeBaseUrl(value: string, name: string): string {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`${name} precisa ser uma URL válida.`);
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error(`${name} precisa usar HTTP ou HTTPS.`);
  }

  return url.toString().replace(/\/+$/, "");
}

export const config = {
  mempoolApiUrl: normalizeBaseUrl(
    process.env.MEMPOOL_API_URL ?? "https://mempool.space/api",
    "MEMPOOL_API_URL",
  ),
  servicesApiUrl: normalizeBaseUrl(
    process.env.MEMPOOL_SERVICES_API_URL ??
      "https://mempool.space/api/v1/services",
    "MEMPOOL_SERVICES_API_URL",
  ),
  requestTimeoutMs: 10_000,
};
