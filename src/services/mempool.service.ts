import { config } from "../config/env.js";

export class MempoolService {
  async getJson(path: string): Promise<unknown> {
    const response = await this.request(config.mempoolApiUrl, path);
    return response.json();
  }

  async getText(path: string): Promise<string> {
    const response = await this.request(config.mempoolApiUrl, path);
    return response.text();
  }

  async getServicesJson(path: string): Promise<unknown> {
    const response = await this.request(config.servicesApiUrl, path);
    return response.json();
  }

  private async request(
    baseUrl: string,
    path: string,
    init: RequestInit = {},
  ): Promise<Response> {
    const normalizedPath = path.replace(/^\/+/, "");
    const url = new URL(normalizedPath, `${baseUrl}/`);
    const response = await fetch(url, {
      ...init,
      signal: AbortSignal.timeout(config.requestTimeoutMs),
    });

    if (!response.ok) {
      const details = (await response.text()).slice(0, 300);
      throw new Error(
        `Mempool API respondeu HTTP ${response.status}${details ? `: ${details}` : "."}`,
      );
    }

    return response;
  }
}

export const mempoolService = new MempoolService();
