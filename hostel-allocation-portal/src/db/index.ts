import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

declare global {
  // allow global `var` declarations
  // eslint-disable-next-line no-var
  var client: postgres.Sql | undefined;
}

const connectionString = process.env.DATABASE_URL!;
let client: postgres.Sql;

if (process.env.NODE_ENV === "production") {
  client = postgres(connectionString);
} else {
  if (!global.client) {
    global.client = postgres(connectionString);
  }
  client = global.client;
}

export const db = drizzle(client);
