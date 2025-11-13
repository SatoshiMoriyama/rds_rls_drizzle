import "dotenv/config";
import { db } from "./db/client.js";
import { orders } from "./db/schema.js";
import { sql } from "drizzle-orm";

// SET LOCALを使用
async function withTenantSession<T>(
  tenantId: number,
  operation: (tx: any) => Promise<T>
): Promise<T> {
  return await db.transaction(async (tx) => {
    await tx.execute(sql.raw(`SET LOCAL app.current_tenant = '${tenantId}'`));
    return await operation(tx);
  });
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
  const tenant1Orders = await withTenantSession(1, async (tx) => {
    return await tx.select().from(orders);
  });
  console.log(tenant1Orders);

  // Tenant 2のデータを取得(セッション変数設定もれ)
  console.log("\n--- Tenant 2 Orders (設定漏れ) ---");
  const noSessionOrders = await withoutTenantSession(async () => {
    return await db.select().from(orders);
  });
  console.log(noSessionOrders);

  process.exit(0);
}

main().catch((error) => {
  console.error("Error:", error);
  process.exit(1);
});
