import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

interface HyperdriveBinding {
  connectionString: string;
}

interface DatabaseAccessorOptions {
  getDatabaseUrl: () => string | undefined;
  getHyperdriveBinding: () => Promise<HyperdriveBinding | null>;
  isCloudflareRuntime: () => boolean;
}

export function createDatabaseAccessor(options: DatabaseAccessorOptions) {
  let localDb: Db | undefined;

  return async function getDb() {
    if (options.isCloudflareRuntime()) {
      const hyperdrive = await options.getHyperdriveBinding();

      if (!hyperdrive) {
        throw new Error("HYPERDRIVE binding is required for Cloudflare Worker database access");
      }

      return createDrizzleClient(hyperdrive.connectionString);
    }

    const databaseUrl = options.getDatabaseUrl();

    if (!databaseUrl) {
      throw new Error("DATABASE_URL is required for local database access");
    }

    localDb ??= createDrizzleClient(databaseUrl);
    return localDb;
  };
}

function createDrizzleClient(connectionString: string) {
  const pool = new Pool({ connectionString, max: 1 });
  pool.on("connect", (client) => {
    client.on("error", (error) => console.error("Database connection failed", error));
  });
  pool.on("error", () => undefined);
  return drizzle({ client: pool, schema });
}

export type Db = ReturnType<typeof createDrizzleClient>;
