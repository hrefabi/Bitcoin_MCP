export const logger = {
  info(message: string): void {
    console.error(message);
  },
  error(message: string, error?: unknown): void {
    const detail = error instanceof Error ? ` ${error.message}` : "";
    console.error(`${message}${detail}`);
  },
};
