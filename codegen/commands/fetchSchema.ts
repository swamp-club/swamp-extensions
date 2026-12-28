// fetch-schema command — delegates to the appropriate provider pipeline

import { fetchAwsSchema } from "../aws/pipeline.ts";
import { fetchAzureSchema } from "../azure/pipeline.ts";
import { fetchCloudflareSchema } from "../cloudflare/pipeline.ts";
import { fetchDigitalOceanSchema } from "../digitalocean/pipeline.ts";
import { fetchDaytonaSchema } from "../daytona/pipeline.ts";
import { fetchE2bSchema } from "../e2b/pipeline.ts";
import { fetchExeDevSchema } from "../exe-dev/pipeline.ts";
import { fetchGcpSchema } from "../gcp/pipeline.ts";
import { fetchHetznerSchema } from "../hetzner/pipeline.ts";
import { fetchTailscaleSchema } from "../tailscale/pipeline.ts";
import { fetchVercelSchema } from "../vercel/pipeline.ts";

/**
 * Fetches the latest schemas for the given provider.
 * Each provider pipeline implements its own fetch logic.
 */
export async function fetchSchema(options: {
  provider: string;
  outputPath?: string;
}): Promise<void> {
  switch (options.provider) {
    case "aws":
      await fetchAwsSchema({ outputPath: options.outputPath });
      break;
    case "azure":
      await fetchAzureSchema({ outputPath: options.outputPath });
      break;
    case "cloudflare":
      await fetchCloudflareSchema({ outputPath: options.outputPath });
      break;
    case "hetzner":
      await fetchHetznerSchema({ outputPath: options.outputPath });
      break;
    case "digitalocean":
      await fetchDigitalOceanSchema({ outputPath: options.outputPath });
      break;
    case "gcp":
      await fetchGcpSchema({ outputPath: options.outputPath });
      break;
    case "vercel":
      await fetchVercelSchema({ outputPath: options.outputPath });
      break;
    case "tailscale":
      await fetchTailscaleSchema({ outputPath: options.outputPath });
      break;
    case "exe-dev":
      await fetchExeDevSchema({ outputPath: options.outputPath });
      break;
    case "daytona":
      await fetchDaytonaSchema({ outputPath: options.outputPath });
      break;
    case "e2b":
      await fetchE2bSchema({ outputPath: options.outputPath });
      break;
    default:
      throw new Error(
        `Unsupported provider: ${options.provider}. Supported: "aws", "azure", "cloudflare", "gcp", "hetzner", "digitalocean", "vercel", "tailscale", "exe-dev", "e2b", "daytona".`,
      );
  }
}
