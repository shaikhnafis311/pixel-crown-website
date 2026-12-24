import "server-only";
import type { Staff } from "./auth";

// Dashboard counts. Uses the staff member's own session, so RLS decides what is visible.
export async function getDashboardStats({ sb }: Pick<Staff, "sb">) {
  const count = async (table: string, filter?: [string, string]) => {
    let q = sb.from(table).select("*", { count: "exact", head: true });
    if (filter) q = q.eq(filter[0], filter[1]);
    const { count: n, error } = await q;
    if (error) throw new Error(`Could not load ${table} dashboard count: ${error.message}`);
    return n ?? 0;
  };
  const [projects, published, enquiries, newEnquiries, applications] = await Promise.all([
    count("projects"), count("projects", ["is_published", "true"]),
    count("enquiries"), count("enquiries", ["status", "new"]), count("job_applications"),
  ]);
  const [orders, paidOrders, toShip, lowStock] = await Promise.all([
    count("orders"), count("orders", ["status", "paid"]), count("orders", ["status", "processing"]),
    sb.from("product_variants").select("*", { count: "exact", head: true }).eq("is_active", true).lte("stock", 3).then((r) => {
      if (r.error) throw new Error(`Could not load low-stock dashboard count: ${r.error.message}`);
      return r.count ?? 0;
    }),
  ]);
  return { projects, published, drafts: projects - published, enquiries, newEnquiries, applications, orders, paidOrders, toShip, lowStock };
}
