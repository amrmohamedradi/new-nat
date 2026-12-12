import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default {
  ...defineCloudflareConfig(),
  // Run Next directly so OpenNext does not call the platform selector again.
  buildCommand: "npm run build:next",
};
