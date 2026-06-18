import { redirect } from "next/navigation";
import { cookies } from "next/headers";

async function login(formData: FormData) {
  "use server";
  const username = formData.get("username");
  const password = formData.get("password");

  if (username === "ibcswebsite" && password === "Welcome@2020") {
    (await cookies()).set("ibcs-auth", "true", { httpOnly: true, sameSite: "lax", path: "/" });
    redirect("/");
  }
  redirect("/login?error=1");
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  return (
    <section className="card form">
      <h1>IBDP CS Login</h1>
      <p>Enter the shared class credentials to access lessons and resources.</p>
      {params.error && <p className="error">Incorrect username or password.</p>}
      <form action={login}>
        <label>Username<input name="username" required /></label>
        <label>Password<input name="password" type="password" required /></label>
        <button type="submit">Log in</button>
      </form>
    </section>
  );
}
