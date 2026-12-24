import { requireStaff } from "@/lib/auth";

// Server-side gate for every dashboard page.
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requireStaff();
  return <>{children}</>;
}
