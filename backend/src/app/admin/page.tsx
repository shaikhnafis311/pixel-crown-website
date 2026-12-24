import { redirect } from "next/navigation";
import { getStaff } from "@/lib/auth";
import { signIn } from "./actions";

const errorMessages: Record<string, string> = {
  missing: "Enter your email and password.",
  invalid: "Email or password is incorrect.",
  staff: "This account does not have Pixel Crown staff access.",
  unavailable: "The staff account could not be checked. Please try again later.",
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const staff = await getStaff();
  if (staff) redirect("/admin/dashboard");

  const { error } = await searchParams;

  return (
    <main className="login-wrap">
      <section className="login-card">
        <p className="brand-mark">Pixel Crown Studios</p>
        <h1>Admin sign in</h1>
        <p className="muted">Sign in with an authorized staff account to access the dashboard.</p>
        <form action={signIn}>
          <label className="form-field">
            Email
            <input name="email" type="email" autoComplete="username" required />
          </label>
          <label className="form-field">
            Password
            <input name="password" type="password" autoComplete="current-password" required />
          </label>
          {error && errorMessages[error] && <p className="form-error" role="alert">{errorMessages[error]}</p>}
          <button className="primary-button" type="submit">Sign in</button>
        </form>
      </section>
    </main>
  );
}
