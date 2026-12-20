import { defineCliConfig } from "sanity/cli";

// Mismo proyecto y dataset que usa el sitio (src/lib/sanity.ts).
export default defineCliConfig({
  api: { projectId: "eewjzggh", dataset: "production" },
});
