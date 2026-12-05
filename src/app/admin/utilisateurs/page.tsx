import { redirect } from "next/navigation";
import { getAdminContext } from "@/lib/admin-context";
import { UsersAdmin } from "./users-admin";

export const dynamic = "force-dynamic";

export default async function UtilisateursPage() {
  const ctx = await getAdminContext();
  if (!ctx) return redirect("/admin/login");
  if (!ctx.isSuper) return redirect("/admin/dashboard");
  return <UsersAdmin isSuper={ctx.isSuper} />;
}