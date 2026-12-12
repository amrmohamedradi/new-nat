import { execSync } from "node:child_process";

// Workers Builds and Vercel both invoke npm run build.
const command = process.env.WORKERS_CI === "1" ? "npm run build:cloudflare" : "npm run build:next";
execSync(command, { stdio: "inherit" });
