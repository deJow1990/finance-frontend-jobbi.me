import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Home() {
  const cookieStore = await cookies();
  const hasAuth = !!cookieStore.get("Authorization")?.value;

  if (hasAuth) {
    redirect("/dashboard");
  } else {
    redirect("/login");
  }
}