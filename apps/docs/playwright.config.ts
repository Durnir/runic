import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3472";
export default defineConfig({
  testDir: "tests",
  use: { baseURL },
  webServer: { command: "pnpm start --hostname 127.0.0.1 --port 3472", url: baseURL },
});
