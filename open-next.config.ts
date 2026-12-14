import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No incremental cache: pages render on the Worker in a few tens of milliseconds, and nothing revalidates.
export default defineCloudflareConfig();
