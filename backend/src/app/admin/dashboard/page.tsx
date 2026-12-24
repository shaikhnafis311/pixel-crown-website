import { signOut } from "@/app/admin/actions";
import { requireStaff } from "@/lib/auth";
import { getDashboardStats } from "@/lib/stats";

export const dynamic = "force-dynamic";

const cards = [
  ["Projects", "projects"],
  ["Published projects", "published"],
  ["Draft projects", "drafts"],
  ["New enquiries", "newEnquiries"],
  ["Job applications", "applications"],
  ["Orders", "orders"],
  ["Paid orders", "paidOrders"],
  ["Orders to ship", "toShip"],
  ["Low-stock variants", "lowStock"],
] as const;

export default async function DashboardPage() {
  const staff = await requireStaff();
  const stats = await getDashboardStats(staff);

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="brand-mark">Pixel Crown Studios</p>
          <h1>Admin dashboard</h1>
          <p className="muted">Signed in as {staff.role}.</p>
        </div>
        <form action={signOut}>
          <button className="primary-button" type="submit">Sign out</button>
        </form>
      </header>
      <section className="stats-grid" aria-label="Business overview">
        {cards.map(([label, key]) => (
          <article className="stat-card" key={key}>
            <p>{label}</p>
            <strong>{stats[key]}</strong>
          </article>
        ))}
      </section>
      <p className="dashboard-note">
        This overview is read-only. Staff-only tools for managing content, enquiries, applications, and orders are not available yet.
      </p>
    </main>
  );
}
