import "dotenv/config";
import { db } from "./db/client.js";
import { orders } from "./db/schema.js";
import { sql, eq } from "drizzle-orm";

// SETコマンドあり
async function withTenantSession<T>(
  tenantId: number,
  operation: () => Promise<T>
): Promise<T> {
  await db.execute(sql.raw(`SET app.current_tenant = '${tenantId}'`));
  return await operation();
}

// SETコマンドなし
async function withoutTenantSession<T>(
  operation: () => Promise<T>
): Promise<T> {
  return await operation();
}

async function main() {
  // Tenant 1のデータを取得
  console.log("\n--- Tenant 1 Orders ---");
  const tenant1Orders = await withTenantSession(1, async () => {
    return await db.select().from(orders).where(eq(orders.tenantId, 1));
  });
  console.log(tenant1Orders);

  // Tenant 2のデータを取得
  console.log("\n--- Tenant 2 Orders ---");
  const tenant2Orders = await withoutTenantSession(async () => {
    return await db.select().from(orders).where(eq(orders.tenantId, 2));
  });
  console.log(tenant2Orders);

  process.exit(0);
}

main().catch((error) => {
  console.error("Error:", error);
  process.exit(1);
});
